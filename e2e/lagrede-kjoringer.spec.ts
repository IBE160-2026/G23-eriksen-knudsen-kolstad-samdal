// Lagrede kjøringer (Story 4.4, FR-19, FR-21, NFR-10, UX-DR30), gjennom den ekte appen.

import { join } from 'node:path'
import type { Page } from '@playwright/test'
import { expect, test } from './csp-vakt.ts'

const fil = (navn: string) => join(import.meta.dirname, '..', 'testdata', navn)

async function beregn(page: Page, navn: string) {
  await page.goto('/#/ny-kjoring')
  const dialog = page.waitForEvent('filechooser')
  await page.getByRole('button', { name: 'Velg fil' }).click()
  await (await dialog).setFiles(fil(navn))
  await page.getByRole('button', { name: 'Beregn' }).click()
  await expect(page).toHaveURL(/#\/resultat$/, { timeout: 20_000 })
  await page.locator('table.resultattabell-tabell tbody.del').first().waitFor()
}

const tilLagrede = (page: Page) => page.getByRole('navigation', { name: 'Appmeny' }).getByRole('link', { name: 'Lagrede kjøringer' }).click()
const linjer = (page: Page) => page.locator('.lagret-kjoring')
const statusregion = (page: Page) => page.locator('[role="status"]').first()
const SLETTET = 'Lagret kjøring er slettet. Neste opplasting vises uten sammenligning.'
const KUNNE_IKKE = 'Den lagrede kjøringen kunne ikke slettes, fordi nettleseren ikke tillater det. Prøv igjen.'
const kjoringsnokler = (page: Page) =>
  page.evaluate(() => Object.keys(localStorage).filter((n) => n.startsWith('cosi-mrp:kjoring:')).sort())

test.beforeEach(({ page }) => {
  // Bekreftelsen står i siden, aldri i en nettleserdialog (UX-DR30).
  page.on('dialog', () => {
    throw new Error('Siden viste en nettleserdialog')
  })
})

test('uten lagrede kjøringer: «Ingen lagrede kjøringer ennå.»', async ({ page }) => {
  await page.goto('/#/lagrede-kjoringer')
  await expect(page.getByText('Ingen lagrede kjøringer ennå.')).toBeVisible()
})

test('blokkert lagring: siden sier at nettleseren ikke tillater lagring (L4)', async ({ page }) => {
  await page.addInitScript(() => {
    const blokkert = () => {
      throw new DOMException('Lagringen er blokkert', 'SecurityError')
    }
    Storage.prototype.getItem = blokkert
    Storage.prototype.setItem = blokkert
  })
  await page.goto('/#/lagrede-kjoringer')
  await expect(page.getByText('Nettleseren tillater ikke lagring. Lagrede kjøringer er derfor ikke tilgjengelige.')).toBeVisible()
  await expect(page.getByText('Ingen lagrede kjøringer ennå.')).toHaveCount(0)
})

test('én linje per ferdigprodukt, sletting med bekreftelse i linjen, og neste opplasting er uten sammenligning (FR-21)', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  await beregn(page, 'testeksempel-02.xlsx')
  await tilLagrede(page)
  await expect(linjer(page)).toHaveCount(2)
  // Nyeste øverst (L1): 02 (100-001) ble kjørt sist.
  await expect(linjer(page).nth(0).locator('code')).toHaveText('100-001')
  await expect(linjer(page).nth(1).locator('code')).toHaveText('100-002')
  const basic = linjer(page).filter({ hasText: '100-002' })
  await expect(basic).toContainText('Kontorstol Basic')
  await expect(basic.locator('code')).toHaveText('100-002')
  await expect(basic).toContainText(/Kjørt \d\d\.\d\d\.\d{4} kl\. \d\d:\d\d/)

  // «Slett» spør i linjen, og fokus starter på «Avbryt».
  const slett = page.getByRole('button', { name: 'Slett lagret kjøring for Kontorstol Basic (100-002)' })
  await slett.click()
  // Spørsmålet er navnet på gruppen, så skjermleseren leser det sammen med «Avbryt».
  await expect(basic.getByRole('group', { name: 'Slette lagret kjøring for Kontorstol Basic (100-002)? Neste opplasting vises uten sammenligning.' })).toBeVisible()
  // «Slett» i bekreftelsen er en sekundærknapp (DESIGN.md › Sekundærknapp) med eget navn.
  await expect(basic.getByRole('button', { name: 'Slett lagret kjøring for Kontorstol Basic (100-002)' })).not.toHaveClass(/knapp-primaer/)
  await expect(basic.getByRole('button', { name: 'Avbryt' })).toBeFocused()

  // «Avbryt» lukker spørsmålet og setter fokus tilbake på «Slett». Esc gjør det samme.
  await basic.getByRole('button', { name: 'Avbryt' }).click()
  await expect(slett).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(basic.getByRole('button', { name: 'Avbryt' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(slett).toBeFocused()
  expect(await kjoringsnokler(page)).toEqual(['cosi-mrp:kjoring:100-001', 'cosi-mrp:kjoring:100-002'])

  // «Slett» i bekreftelsen fjerner bare kjøringen for 100-002.
  await slett.click()
  await slett.click()
  await expect(page.locator('.lagrede-melding')).toHaveText(SLETTET)
  // Kunngjøres én gang, gjennom statusregionen (L2). Fokus går til «Slett» i linjen som nå står øverst.
  await expect(statusregion(page)).toHaveText(SLETTET)
  await expect(page.locator('.lagrede-melding')).not.toHaveAttribute('tabindex')
  await expect(page.getByRole('button', { name: /^Slett lagret kjøring for .* \(100-001\)$/ })).toBeFocused()
  await expect(linjer(page)).toHaveCount(1)
  await expect(linjer(page)).toContainText('100-001')
  expect(await kjoringsnokler(page)).toEqual(['cosi-mrp:kjoring:100-001'])
  // Ingen data om ferdigproduktet igjen i nettleseren (NFR-10).
  expect(await page.evaluate(() => Object.values(localStorage).some((v) => v.includes('100-002')))).toBe(false)

  // Samme fil på nytt vises uten sammenligning.
  await beregn(page, 'testeksempel-01.xlsx')
  await expect(page.getByText(/^Første kjøring for Kontorstol Basic/)).toBeVisible()
  await expect(page.locator('section[aria-labelledby="seksjon-endringer"]')).toHaveCount(0)
})

test('den siste slettingen gir fokus til overskriften, og en ny sletting blir også kunngjort', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  await beregn(page, 'testeksempel-02.xlsx')
  await tilLagrede(page)
  for (const varenummer of ['100-001', '100-002']) {
    const navn = new RegExp(`^Slett lagret kjøring for .* \\(${varenummer}\\)$`)
    await page.getByRole('button', { name: navn }).click()
    await page.getByRole('button', { name: navn }).click()
    await expect(statusregion(page)).toHaveText(SLETTET)
  }
  await expect(page.getByRole('heading', { level: 1, name: 'Lagrede kjøringer' })).toBeFocused()
  await expect(page.getByText('Ingen lagrede kjøringer ennå.')).toBeVisible()
  expect(await kjoringsnokler(page)).toEqual([])
})

test('sletter Kari kjøringen som vises på Resultat, fjernes den derfra også (D2)', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  await tilLagrede(page)
  const slett = page.getByRole('button', { name: 'Slett lagret kjøring for Kontorstol Basic (100-002)' })
  await slett.click()
  await slett.click()
  await expect(statusregion(page)).toHaveText(SLETTET)
  await page.getByRole('navigation', { name: 'Appmeny' }).getByRole('link', { name: 'Resultat' }).click()
  await expect(page.getByText('Det er ingen kjøring å vise.', { exact: false })).toBeVisible()
  await expect(page.getByText('Lagret i nettleseren')).toHaveCount(0)
})

test('en sletting som feiler, sier det, og listen og «Slett» står der fortsatt (L5)', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  await tilLagrede(page)
  await page.evaluate(() => {
    Storage.prototype.removeItem = () => {
      throw new DOMException('blokkert', 'SecurityError')
    }
  })
  const slett = page.getByRole('button', { name: 'Slett lagret kjøring for Kontorstol Basic (100-002)' })
  await slett.click()
  await slett.click()
  await expect(page.locator('.lagrede-melding')).toHaveText(KUNNE_IKKE)
  await expect(statusregion(page)).toHaveText(KUNNE_IKKE)
  await expect(linjer(page)).toHaveCount(1)
  await expect(page.getByText('Ingen lagrede kjøringer ennå.')).toHaveCount(0)
  await expect(slett).toBeFocused()
  expect(await kjoringsnokler(page)).toEqual(['cosi-mrp:kjoring:100-002'])
})
