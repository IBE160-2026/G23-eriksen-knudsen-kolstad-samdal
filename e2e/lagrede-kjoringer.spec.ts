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

test('én linje per ferdigprodukt, sletting med bekreftelse i linjen, og neste opplasting er uten sammenligning (FR-21)', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  await beregn(page, 'testeksempel-02.xlsx')
  await tilLagrede(page)
  await expect(linjer(page)).toHaveCount(2)
  const basic = linjer(page).filter({ hasText: '100-002' })
  await expect(basic).toContainText('Kontorstol Basic')
  await expect(basic.locator('code')).toHaveText('100-002')
  await expect(basic).toContainText(/Kjørt \d\d\.\d\d\.\d{4} kl\. \d\d:\d\d/)

  // «Slett» spør i linjen, og fokus starter på «Avbryt».
  const slett = page.getByRole('button', { name: 'Slett lagret kjøring for Kontorstol Basic (100-002)' })
  await slett.click()
  await expect(basic).toContainText('Slette lagret kjøring for Kontorstol Basic (100-002)? Neste opplasting vises uten sammenligning.')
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
  await basic.getByRole('button', { name: 'Slett', exact: true }).click()
  const melding = page.getByText('Lagret kjøring er slettet. Neste opplasting vises uten sammenligning.', { exact: true }).first()
  await expect(melding).toBeVisible()
  await expect(page.locator('.lagrede-melding')).toBeFocused()
  await expect(page.locator('[role="status"]').first()).toHaveText('Lagret kjøring er slettet. Neste opplasting vises uten sammenligning.')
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
