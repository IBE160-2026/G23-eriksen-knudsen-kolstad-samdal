// Husk siste kjøring per ferdigprodukt (Story 4.1, FR-19, NFR-10, AD-10, AD-12, UX-DR13, UX-DR29), gjennom den ekte appen.

import { join } from 'node:path'
import type { Page } from '@playwright/test'
import { expect, test } from './csp-vakt.ts'

const fil = (navn: string) => join(import.meta.dirname, '..', 'testdata', navn)

async function lastOpp(page: Page, navn: string) {
  await page.goto('/#/ny-kjoring')
  const dialog = page.waitForEvent('filechooser')
  await page.getByRole('button', { name: 'Velg fil' }).click()
  await (await dialog).setFiles(fil(navn))
  await page.getByRole('button', { name: 'Beregn' }).click()
}

async function beregn(page: Page, navn: string) {
  await lastOpp(page, navn)
  await expect(page).toHaveURL(/#\/resultat$/, { timeout: 20_000 })
  await page.locator('table.resultattabell-tabell tbody.del').first().waitFor()
}

/** Nøklene og verdiene for lagrede kjøringer i nettleseren. */
const lagredeKjoringer = (page: Page) =>
  page.evaluate(() =>
    Object.fromEntries(
      Object.keys(localStorage)
        .filter((n) => n.startsWith('cosi-mrp:kjoring:'))
        .map((n) => [n, localStorage.getItem(n)]),
    ),
  )

const kjoringslinje = (page: Page) => page.locator('.kjoringslinje')
const IKKE_LAGRET = 'Kjøringen blir ikke lagret, fordi nettleseren ikke tillater lagring.'

test('testeksempel 01 to ganger og en omlasting: bare siste kjøring for 100-002 er lagret, uten filen (FR-19, NFR-10)', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  await expect(kjoringslinje(page).locator('.kjoringslinje-lagring')).toHaveText('Lagret i nettleseren')
  await expect(kjoringslinje(page).locator('.kjoringslinje-statusmelding')).toHaveCount(0)
  const forste = await lagredeKjoringer(page)

  await beregn(page, 'testeksempel-01.xlsx')
  await page.reload()
  const lagret = await lagredeKjoringer(page)
  expect(Object.keys(lagret)).toEqual(['cosi-mrp:kjoring:100-002'])
  // Ingen andre nøkler med produktdata: bare introduksjonen og visningen kan stå der i tillegg (AD-10, NFR-10).
  const alle = await page.evaluate(() => Object.keys(localStorage).sort())
  expect(alle.filter((n) => n !== 'cosi-mrp:intro-sett' && n !== 'cosi-mrp:visning')).toEqual(['cosi-mrp:kjoring:100-002'])
  const tekst = lagret['cosi-mrp:kjoring:100-002']!
  const utdrag = JSON.parse(tekst) as { schemaVersjon: number; tidspunkt: string; bestillingsforslag: unknown[] }
  expect(Object.keys(utdrag).sort()).toEqual(['bestillingsforslag', 'deler', 'eksepsjoner', 'ferdigprodukt', 'schemaVersjon', 'tidspunkt'])
  expect(utdrag.schemaVersjon).toBe(1)
  expect(utdrag.bestillingsforslag).toHaveLength(59)
  // Den andre kjøringen har erstattet den første.
  expect(utdrag.tidspunkt).not.toBe((JSON.parse(forste['cosi-mrp:kjoring:100-002']!) as { tidspunkt: string }).tidspunkt)
  // Ingen fil, filnavn, meldinger eller tall fra resultattabellen (NFR-10).
  expect(tekst).not.toContain('xlsx')
  expect(tekst).not.toContain('melding')
  expect(tekst).not.toContain('bruttobehov')
})

test('en valideringsfeil etter en vellykket kjøring endrer ikke den lagrede kjøringen (FR-4)', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  const for_ = await lagredeKjoringer(page)
  await lastOpp(page, 'validering/V-F05.xlsx')
  await page.locator('.feiloppsummering').waitFor()
  expect(await lagredeKjoringer(page)).toEqual(for_)
})

test.describe('blokkert lagring (NFR-10, UX-DR29)', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      const blokkert = () => {
        throw new DOMException('Lagringen er blokkert', 'SecurityError')
      }
      Storage.prototype.getItem = blokkert
      Storage.prototype.setItem = blokkert
    })
  })

  test('testeksempel 01 gir riktig resultat, «Ikke lagret» og statusmeldingen, som kunngjøres sammen med ferdig-meldingen', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await expect(page.locator('.tallboks').first().locator('.tallboks-tall')).toHaveText('●4')
    await expect(kjoringslinje(page).locator('.kjoringslinje-lagring')).toHaveText('Ikke lagret')
    await expect(kjoringslinje(page).locator('.kjoringslinje-statusmelding')).toContainText(IKKE_LAGRET)
    await expect(page.locator('[role="status"]').first()).toHaveText(
      `Kjøringen er ferdig: 59 bestillingsforslag, 4 kritiske deler. ${IKKE_LAGRET} Neste opplasting kan ikke sammenlignes. Eksporter til Excel for å ta vare på den.`,
    )
  })
})

test.describe('full lagring', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      const setItem = Storage.prototype.setItem
      Storage.prototype.setItem = function (nokkel: string, verdi: string) {
        if (nokkel.startsWith('cosi-mrp:kjoring:')) throw new DOMException('Lagringen er full', 'QuotaExceededError')
        setItem.call(this, nokkel, verdi)
      }
    })
  })

  test('samme melding som blokkert lagring (V2), kunngjort med ferdig-meldingen, og ingen kjøring er lagret', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await expect(kjoringslinje(page).locator('.kjoringslinje-statusmelding')).toContainText(IKKE_LAGRET)
    await expect(page.locator('[role="status"]').first()).toHaveText(
      `Kjøringen er ferdig: 59 bestillingsforslag, 4 kritiske deler. ${IKKE_LAGRET} Neste opplasting kan ikke sammenlignes. Eksporter til Excel for å ta vare på den.`,
    )
    expect(await lagredeKjoringer(page)).toEqual({})
  })
})
