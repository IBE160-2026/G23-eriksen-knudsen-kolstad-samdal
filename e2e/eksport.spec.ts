// Eksport til Excel (Story 4.5, FR-22, UX-DR28, UX-DR29), gjennom den ekte appen. Innholdet i fila sjekkes av fasittesten
// (tests/fasit/eksport.test.ts), siden bare tests/hjelpere kan lese Excel (AD-15). Her sjekkes nedlastingen og meldingene.

import { readFileSync } from 'node:fs'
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

const knapp = (page: Page) => page.locator('.kjoringslinje').getByRole('button', { name: 'Eksporter til Excel' })
const melding = (page: Page) => page.locator('.kjoringslinje-eksport')
const statusregion = (page: Page) => page.locator('[role="status"]').first()

test('«Eksporter til Excel» laster ned en .xlsx med riktig filnavn, og meldingen står til neste handling', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  // Filteret og ukefilteret påvirker ikke eksporten (FR-16, FR-17). Innholdet sjekkes i fasittesten.
  await page.getByRole('checkbox', { name: 'Vis bare kritiske deler' }).check()
  const nedlasting = page.waitForEvent('download')
  await knapp(page).click()
  const fila = await nedlasting
  expect(fila.suggestedFilename()).toMatch(/^COSI-MRP Kontorstol Basic \d{4}-\d{2}-\d{2}\.xlsx$/)
  const innhold = readFileSync((await fila.path())!)
  // En .xlsx er en zip-fil og starter med «PK».
  expect(innhold.subarray(0, 2).toString()).toBe('PK')
  expect(innhold.length).toBeGreaterThan(5000)

  await expect(melding(page)).toHaveText('Excel-filen er lastet ned.')
  await expect(page.locator('[role="status"]').first()).toHaveText('Excel-filen er lastet ned.')
  // «Eksporter til Excel» er primærknapp (DESIGN.md › Primærknapp).
  await expect(knapp(page)).toHaveClass(/knapp-primaer/)
  // Neste handling fjerner meldingen, og statusregionen tømmes.
  await page.locator('.tallbokser').click()
  await expect(melding(page)).toHaveCount(0)
  await expect(statusregion(page)).toHaveText('')
})

test('et tastetrykk fjerner «lastet ned», og en eksport nummer to blir kunngjort på nytt (X5)', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  for (let gang = 0; gang < 2; gang++) {
    const nedlasting = page.waitForEvent('download')
    await knapp(page).click()
    await nedlasting
    await expect(melding(page)).toHaveText('Excel-filen er lastet ned.')
    await expect(statusregion(page)).toHaveText('Excel-filen er lastet ned.')
    await page.keyboard.press('Shift')
    await expect(melding(page)).toHaveCount(0)
    await expect(statusregion(page)).toHaveText('')
  }
})

test('en eksport som feiler, gir meldingen, endrer ikke resultatet, og meldingen står til neste eksport lykkes (NFR-9)', async ({ page }) => {
  await page.addInitScript(() => {
    const ekte = URL.createObjectURL.bind(URL)
    ;(window as unknown as { feilNesteEksport: boolean }).feilNesteEksport = true
    URL.createObjectURL = (objekt: Blob | MediaSource) => {
      const vindu = window as unknown as { feilNesteEksport: boolean }
      if (vindu.feilNesteEksport) {
        vindu.feilNesteEksport = false
        throw new Error('Kunne ikke lage adressen')
      }
      return ekte(objekt)
    }
  })
  await beregn(page, 'testeksempel-01.xlsx')
  const lagret = await page.evaluate(() => localStorage.getItem('cosi-mrp:kjoring:100-002'))
  await knapp(page).click()
  await expect(melding(page)).toHaveText('Excel-filen kunne ikke lages. Prøv Eksporter til Excel en gang til.')
  await expect(statusregion(page)).toHaveText('Excel-filen kunne ikke lages. Prøv Eksporter til Excel en gang til.')
  // Meldingen står til neste eksport lykkes, også etter andre handlinger.
  await page.locator('.tallbokser').click()
  await expect(melding(page)).toHaveText('Excel-filen kunne ikke lages. Prøv Eksporter til Excel en gang til.')
  await expect(page.locator('.tallboks').first()).toContainText('4')
  expect(await page.evaluate(() => localStorage.getItem('cosi-mrp:kjoring:100-002'))).toBe(lagret)

  const nedlasting = page.waitForEvent('download')
  await knapp(page).click()
  await nedlasting
  await expect(melding(page)).toHaveText('Excel-filen er lastet ned.')
})
