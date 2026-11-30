// Bestillingsforslag gjennom hele appen (Story 2.11, FR-17, UX-DR18, UX-DR19).
//
// Testene kjører gjennom hele appen med testeksempel 01 (beregnet i worker-en, Story 2.5) og sjekker listen mot fasit 01.
// Den samme oppførselen er også prøvd i Chromium mot en syntetisk Resultat (5 og 40 forslag). Modellen og HTML-en er dekket av
// tests/ui/bestillingsforslag.test.ts.

import { join } from 'node:path'
import type { Page } from '@playwright/test'
import { expect, test } from './csp-vakt.ts'

const TESTEKSEMPEL_01 = join(import.meta.dirname, '..', 'testdata', 'testeksempel-01.xlsx')
const YTELSESFIL = join(import.meta.dirname, '..', 'testdata', 'ytelse-1000.xlsx')
const TESTEKSEMPEL_05 = join(import.meta.dirname, '..', 'testdata', 'testeksempel-05.xlsx')

async function beregn(page: Page, fil: string) {
  await page.goto('/#/ny-kjoring')
  const dialog = page.waitForEvent('filechooser')
  await page.getByRole('button', { name: 'Velg fil' }).click()
  await (await dialog).setFiles(fil)
  await page.getByRole('button', { name: 'Beregn' }).click()
  await expect(page).toHaveURL(/#\/resultat$/, { timeout: 20_000 })
}

const beregnTesteksempel01 = (page: Page) => beregn(page, TESTEKSEMPEL_01)

const rader = (page: Page) => page.locator('.forslagtabell tbody tr:not(.forslag-avstand)')

test.describe('Bestillingsforslag med testeksempel 01', () => {

  test.use({ viewport: { width: 1366, height: 768 } })

  test('listen har én linje per planlagt ordrefrigivelse over 0, og forslagene for delene på nivå .1 er innkjøp', async ({ page }) => {
    await beregnTesteksempel01(page)
    // Fasit 01, arket Bestillingsforslag, har 59 frigivelser over 0. Tallet er skrevet inn her, ikke hentet fra appen.
    await expect(rader(page)).toHaveCount(59)
    await expect(page.locator('.tallboks', { hasText: 'Bestillingsforslag i alt' })).toContainText('59')
    let delerMedForslag = 0
    const nivaa1 = ['300-001', '300-002', '300-003', '300-004', '300-005', '300-006', '300-007', '300-008']
    for (const varenummer of nivaa1) {
      const forslag = rader(page).filter({ has: page.locator('.forslag-varenummer', { hasText: varenummer }) })
      if ((await forslag.count()) > 0) delerMedForslag++
      for (const rad of await forslag.all()) await expect(rad.locator('.art-merke')).toHaveText('Innkjøp')
    }
    // Løkken skal ha prøvd noe: flere av delene på nivå .1 har forslag (300-006 har ingen).
    expect(delerMedForslag).toBeGreaterThanOrEqual(4)
  })

  test('listen er sortert på frigivelsesuke, og innen en uke følger delene stykklisten', async ({ page }) => {
    await beregnTesteksempel01(page)
    const stykkliste = await page.locator('tbody.del').evaluateAll((deler) => deler.map((d) => (d as HTMLElement).dataset.del))
    const linjer = await rader(page).evaluateAll((trs) =>
      trs.map((tr) => [Number(tr.children[0]!.textContent), tr.children[1]!.textContent ?? ''] as const),
    )
    expect(linjer).toHaveLength(59)
    const nokkel = ([uke, varenummer]: readonly [number, string]) => uke * 1000 + stykkliste.indexOf(varenummer)
    for (let i = 1; i < linjer.length; i++) expect(nokkel(linjer[i]!)).toBeGreaterThanOrEqual(nokkel(linjer[i - 1]!))
  })

  test('det første forslaget for 300-002 Rygg er 25 i frigivelsesuke 2 (brukertestens oppgave 3)', async ({ page }) => {
    await beregnTesteksempel01(page)
    const rygg = rader(page).filter({ has: page.locator('.forslag-varenummer', { hasText: '300-002' }) }).first()
    await expect(rygg.locator('td').nth(0)).toHaveText('2')
    await expect(rygg.locator('.forslag-mengde')).toHaveText('25')
  })

  test('filter på uke 1 viser bare uke 1, også 175 hjul med «! 50 forfalt», og «Vis alle uker» viser alle igjen', async ({ page }) => {
    await beregnTesteksempel01(page)
    const alle = await rader(page).count()
    await expect(page.getByRole('button', { name: /^Alle uker/ })).toHaveAttribute('aria-pressed', 'true')
    await page.getByRole('button', { name: /^Uke 1,/ }).click()
    for (const uke of await page.locator('.forslagtabell tbody tr:not(.forslag-avstand) td:first-child').allInnerTexts()) expect(uke).toBe('1')
    const hjul = rader(page).filter({ has: page.locator('.forslag-varenummer', { hasText: '300-003' }) })
    await expect(hjul.locator('.forslag-mengde')).toHaveText('175')
    await expect(hjul.getByRole('button', { name: '50 forfalt: se eksepsjonen for 300-003 Hjul' })).toBeVisible()
    await expect(page.locator('.filterstatus')).toContainText('Viser')
    // Én statusregion på appnivå (Accessibility Floor), ikke en til i listen.
    await expect(page.getByRole('status')).toHaveCount(1)
    await expect(page.getByRole('status')).toHaveText('Uke 1: viser 5 av 59 forslag')
    await page.getByRole('button', { name: 'Vis alle uker' }).click()
    // Knappen fjernes sammen med linjen. Fokus står da på «Alle uker» og ikke på <body>.
    await expect(page.getByRole('button', { name: /^Alle uker/ })).toBeFocused()
    await expect(page.getByRole('status')).toHaveText('Alle uker: viser alle 59 forslag')
    await expect(rader(page)).toHaveCount(alle)
    // Filteret endrer ikke tallboksene.
    await expect(page.locator('.tallboks', { hasText: 'Bestillingsforslag i alt' })).toContainText(String(alle))
  })

  test('en uke uten forslag viser meldingen og «Vis alle uker», og listen har samme høyde etterpå', async ({ page }) => {
    // Testeksempel 05 har 8 uker og ingen forslag i uke 8.
    await beregn(page, TESTEKSEMPEL_05)
    const hoyde = async () => (await page.locator('.forslagomrade').boundingBox())!.height
    const forst = await hoyde()
    const tom = page.getByRole('button', { name: /^Uke \d+, 0 forslag$/ }).first()
    const navn = (await tom.getAttribute('aria-label'))!
    const uke = /Uke (\d+)/.exec(navn)![1]
    await tom.click()
    await expect(page.locator('.filterstatus')).toContainText(`Ingen bestillingsforslag skal frigis i uke ${uke}.`)
    await expect(page.getByRole('status')).toHaveText(`Uke ${uke}: ingen bestillingsforslag`)
    await page.getByRole('button', { name: 'Vis alle uker' }).click()
    await expect(rader(page).first()).toBeVisible()
    expect(await hoyde()).toBe(forst)
  })

  test('«! 50 forfalt» ruller tabellen til delen og flytter fokus til cellen med eksepsjonen, og et klikk andre steder på raden gjør ingenting', async ({ page }) => {
    await beregnTesteksempel01(page)
    const hjul = rader(page).filter({ has: page.locator('.forslag-varenummer', { hasText: '300-003' }) }).first()
    await hjul.locator('td').nth(2).click()
    await expect(page.locator('.del-markert')).toHaveCount(0)
    await hjul.getByRole('button', { name: /forfalt/ }).click()
    const fokus = await page.evaluate(() => {
      const celle = document.activeElement?.closest<HTMLElement>('[data-k]')
      return { del: celle?.closest<HTMLElement>('tbody')?.dataset.del, r: Number(celle?.dataset.r), k: Number(celle?.dataset.k) }
    })
    expect(fokus).toEqual({ del: '300-003', r: 3, k: 2 })
    await expect(page.locator('tbody.del-markert[data-del="300-003"]')).toHaveCount(1)
  })
})

test.describe('Bestillingsforslag med ytelse-1000.xlsx (NFR-5)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('bare radene i området og en buffer er i DOM-en, og rulling viser resten', async ({ page }) => {
    await beregn(page, YTELSESFIL)
    const tabell = page.locator('.forslagtabell')
    const totalt = Number(await tabell.getAttribute('aria-rowcount'))
    expect(totalt).toBeGreaterThan(1000)
    expect(await rader(page).count()).toBeLessThan(100)
    const omraade = page.locator('.forslagomrade')
    await omraade.evaluate((e) => (e.scrollTop = e.scrollHeight))
    // Siste rad er tegnet og har sin plass i listen, og det er fortsatt bare et utvalg i DOM-en.
    await expect(page.locator(`.forslagtabell tbody tr[aria-rowindex="${totalt}"]`)).toBeVisible({ timeout: 15_000 })
    expect(await rader(page).count()).toBeLessThan(100)
  })

  test('et ukebytte starter øverst i listen, og filteret viser bare den uken', async ({ page }) => {
    await beregn(page, YTELSESFIL)
    const omraade = page.locator('.forslagomrade')
    await omraade.evaluate((e) => (e.scrollTop = 3000))
    await page.getByRole('button', { name: /^Uke 1,/ }).click()
    await expect(omraade).toHaveJSProperty('scrollTop', 0)
    for (const uke of await page.locator('.forslagtabell tbody tr:not(.forslag-avstand) td:first-child').allInnerTexts()) expect(uke).toBe('1')
  })
})
