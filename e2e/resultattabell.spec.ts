// Resultattabellen gjennom hele appen (Story 2.7, FR-14–FR-16, UX-DR21–UX-DR24).
//
// Testene kjører gjennom hele appen med testeksempel 01 (beregnet i worker-en, Story 2.5). Tabellen er godkjent mot
// testeksempel 01 (arkitektur kap. 8).
//
// Oppbyggingen, markørenes plassering og filterets modell er dekket av tests/ui/resultattabell.test.ts. Her testes
// klikk, filter og rulling i nettleseren. Tastaturstyringen kommer i Story 2.9.

import { join } from 'node:path'
import type { Locator, Page } from '@playwright/test'
import { expect, test } from './csp-vakt.ts'

const TESTEKSEMPEL_01 = join(import.meta.dirname, '..', 'testdata', 'testeksempel-01.xlsx')

async function beregnTesteksempel01(page: Page) {
  await page.goto('/#/ny-kjoring')
  const dialog = page.waitForEvent('filechooser')
  await page.getByRole('button', { name: 'Velg fil' }).click()
  await (await dialog).setFiles(TESTEKSEMPEL_01)
  await page.getByRole('button', { name: 'Beregn' }).click()
  await expect(page).toHaveURL(/#\/resultat$/)
}

const del = (page: Page, varenummer: string): Locator => page.locator(`tbody[data-del="${varenummer}"]`)
const celle = (page: Page, varenummer: string, rad: string, uke: number): Locator =>
  del(page, varenummer).locator(`td[data-rad="${rad}"][data-uke="${uke}"]`)

test.describe('Resultattabellen med testeksempel 01', () => {

  test('300-003 Hjul i uke 1 har bruttobehov 100, forventet lagerbeholdning 30, nettobehov 50 og frigivelse 175', async ({ page }) => {
    await beregnTesteksempel01(page)
    await expect(celle(page, '300-003', 'bruttobehov', 1)).toHaveText('100')
    await expect(celle(page, '300-003', 'forventetLagerbeholdning', 1)).toHaveText('30')
    await expect(celle(page, '300-003', 'nettobehov', 1)).toContainText('50')
    await expect(celle(page, '300-003', 'planlagteOrdrefrigivelser', 1)).toHaveText('175')
  })

  test('alle eksepsjonene i fasiten står på riktig del og uke', async ({ page }) => {
    await beregnTesteksempel01(page)
    await expect(celle(page, '300-003', 'nettobehov', 1).getByRole('img', { name: 'Bestilling forsinket, uke 1' })).toBeVisible()
    await expect(celle(page, '300-004', 'nettobehov', 1).getByRole('img', { name: 'Bruk av sikkerhetslager, uke 1' })).toBeVisible()
    await expect(celle(page, '300-005', 'nettobehov', 3).getByRole('img', { name: 'Mottak forsinket, uke 3' })).toBeVisible()
    await expect(del(page, '300-006').getByRole('img', { name: 'Ledetid overskrider horisont, hele delen' })).toBeVisible()
    await expect(page.locator('.resultattabell-tabell').getByRole('img', { name: /, (uke \d+|hele delen)$/ })).toHaveCount(4)
  })

  test('klikk på en celle velger den, og radnavn og ukeoverskrift blir fete', async ({ page }) => {
    await beregnTesteksempel01(page)
    const valgt = celle(page, '300-003', 'nettobehov', 1)
    await valgt.click()
    await expect(valgt).toHaveClass(/celle-valgt/)
    await expect(del(page, '300-003').getByRole('rowheader', { name: 'Nettobehov' })).toHaveCSS('font-weight', '700')
    await expect(page.getByRole('columnheader', { name: 'Uke 1', exact: true })).toHaveCSS('font-weight', '700')
    // Valget beholdes til en annen celle velges.
    await celle(page, '300-004', 'bruttobehov', 2).click()
    await expect(page.locator('.celle-valgt')).toHaveCount(1)
    await expect(valgt).not.toHaveClass(/celle-valgt/)
  })

  test('peking gjør ingenting annet enn en liten endring i rammen', async ({ page }) => {
    await beregnTesteksempel01(page)
    await celle(page, '300-003', 'bruttobehov', 2).hover()
    await expect(page.locator('.celle-valgt')).toHaveCount(0)
    await expect(page.locator('aside')).toHaveCount(0)
  })

  test('«Vis bare kritiske deler» viser 4 av 9 deler, nullstiller valgt celle i skjulte deler og endrer ikke tallboksene', async ({ page }) => {
    await beregnTesteksempel01(page)
    const filter = page.getByRole('checkbox', { name: 'Vis bare kritiske deler' })
    await expect(filter).not.toBeChecked()
    await expect(page.locator('tbody.del')).toHaveCount(9)
    await celle(page, '300-001', 'nettobehov', 2).click()

    await filter.check()
    await expect(page.getByText('Viser 4 av 9 deler')).toBeVisible()
    // Hjelpeteksten og «Uke» i hjørnet står uansett filter (SM-3).
    await expect(page.locator('.tabell-hjelp')).toBeVisible()
    await expect(page.locator('.tabellhjorne')).toHaveText('Uke')
    await expect(page.locator('tbody.del')).toHaveCount(4)
    await expect(page.locator('.celle-valgt')).toHaveCount(0)
    await expect(page.locator('.tallboks', { hasText: 'Kritiske deler' })).toContainText('4')

    await page.getByRole('button', { name: 'Vis alle deler' }).click()
    await expect(filter).not.toBeChecked()
    // Knappen fjernes sammen med linjen. Fokus står da på avkrysningsboksen og ikke på <body>.
    await expect(filter).toBeFocused()
    await expect(page.locator('tbody.del')).toHaveCount(9)
    await expect(page.locator('.celle-valgt')).toHaveCount(0)
  })

  test('peking på en valgt celle med eksepsjon beholder eksepsjonens bakgrunn', async ({ page }) => {
    await beregnTesteksempel01(page)
    const valgt = celle(page, '300-003', 'nettobehov', 1)
    await valgt.click()
    await page.mouse.move(0, 0)
    const forPeking = await valgt.evaluate((e) => getComputedStyle(e).backgroundColor)
    await valgt.hover()
    await expect(valgt).toHaveCSS('background-color', forPeking)
  })

  test('ukeoverskriften og venstrekolonnene står fast og er ugjennomsiktige ved rulling i området', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 630 })
    await beregnTesteksempel01(page)
    const omraade = page.locator('.tabellomrade')
    await expect(omraade).toHaveAttribute('role', 'region')
    await omraade.evaluate((e) => {
      e.scrollLeft = 300
      e.scrollTop = 200
    })
    const hode = page.getByRole('columnheader', { name: 'Uke 10' })
    const ramme = (await omraade.boundingBox())!
    const topp = (await hode.boundingBox())!
    expect(topp.y).toBeLessThan(ramme.y + 40)
    await expect(del(page, '300-003').locator('th.delfelt')).toHaveCSS('position', 'sticky')
    await expect(del(page, '300-003').locator('th.radnavn').first()).toHaveCSS('position', 'sticky')
    for (const velger of ['th.delfelt', 'th.radnavn']) {
      const bakgrunn = await del(page, '300-003').locator(velger).first().evaluate((e) => getComputedStyle(e).backgroundColor)
      expect(bakgrunn).not.toMatch(/rgba\(.*, 0\)|transparent/)
    }
  })

  // SM-3 (sprint-change-proposal-2026-12-11.md, forslag 1 og 2, og kriteriet for bestått visuell kontroll i del 5).
  for (const hoyde of [630, 768]) {
    test(`1366 × ${hoyde}: hjelpeteksten står over verktøylinja, og en hel del er synlig etter hopp fra seksjonsmenyen`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height: hoyde })
      await beregnTesteksempel01(page)
      await page.getByRole('navigation', { name: 'Seksjoner i resultatet' }).getByRole('button', { name: /^Resultattabell/ }).click()
      await expect(async () => {
        const mal = await page.evaluate(() => {
          const r = (velger: string) => document.querySelector(velger)!.getBoundingClientRect()
          const forste = document.querySelector('tbody.del')!.getBoundingClientRect()
          return {
            hjelp: r('.tabell-hjelp'),
            verktoy: r('.tabellverktoy'),
            beholder: r('.resultattabell'),
            hode: r('.tabellomrade thead'),
            linje: r('.kjoringslinje'),
            omraade: r('.tabellomrade'),
            forste,
            vindu: window.innerHeight,
          }
        })
        // Egen linje i full bredde, over verktøylinja og uten å dekke den.
        expect(Math.abs(mal.hjelp.width - mal.beholder.width)).toBeLessThan(1)
        expect(mal.hjelp.bottom).toBeLessThanOrEqual(mal.verktoy.top)
        // Ukeoverskriften står under kjøringslinjen, og bunnen av tabellområdet er i vinduet.
        expect(mal.hode.top).toBeGreaterThanOrEqual(mal.linje.bottom - 1)
        expect(mal.omraade.bottom).toBeLessThanOrEqual(mal.vindu + 1)
        // Alle seks radene i første del står under ukeoverskriften og innenfor området og vinduet.
        expect(mal.forste.top).toBeGreaterThanOrEqual(mal.hode.bottom - 1)
        expect(mal.forste.bottom).toBeLessThanOrEqual(Math.min(mal.omraade.bottom, mal.vindu) + 1)
      }).toPass()
      // Skjermleseren får «Uke 3» fra ukeoverskriften. «Uke» i hjørnet er skjult og kommer ikke med.
      await expect(page.getByRole('columnheader', { name: 'Uke 3', exact: true })).toHaveCount(1)
      await expect(page.locator('.tabellhjorne span')).toHaveAttribute('aria-hidden', 'true')
      await expect(page.getByRole('grid')).toHaveAttribute('aria-describedby', 'resultattabell-hjelp')
    })
  }
})
