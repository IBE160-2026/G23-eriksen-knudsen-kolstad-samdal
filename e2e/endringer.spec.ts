// Endringer på Resultat (Story 4.3, FR-20, UJ-3, UX-DR14–UX-DR16, UX-DR20, UX-DR27), gjennom den ekte appen.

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

const meny = (page: Page) => page.getByRole('navigation', { name: 'Seksjoner i resultatet' })
const endringer = (page: Page) => page.locator('section[aria-labelledby="seksjon-endringer"]')
const panel = (page: Page) => page.getByRole('complementary', { name: 'Forklaring' })

test('første kjøring: informasjonsboksen, og ingen seksjon, knapp eller tallboks for Endringer (UX-DR27)', async ({ page }) => {
  await beregn(page, 'testeksempel-02.xlsx')
  await expect(page.getByText('Første kjøring for Kontorstol Pro. Det finnes ingen tidligere kjøring å sammenligne med.')).toBeVisible()
  await expect(endringer(page)).toHaveCount(0)
  await expect(meny(page).getByRole('button', { name: /^Endringer/ })).toHaveCount(0)
  await expect(page.locator('.tallboks')).toHaveCount(4)
})

test.describe('testeksempel 02 og så 03 (UJ-3)', () => {
  test.beforeEach(async ({ page }) => {
    await beregn(page, 'testeksempel-02.xlsx')
    await beregn(page, 'testeksempel-03.xlsx')
  })

  test('Endringer viser linjene fra arket Sammenligning i fasit 03, med knapp, tallboks og ingen informasjonsboks', async ({ page }) => {
    await expect(endringer(page)).toBeVisible()
    await expect(page.getByText(/^Første kjøring for/)).toHaveCount(0)
    await expect(meny(page).getByRole('button', { name: /^Endringer\s*11$/ })).toBeVisible()
    await expect(page.locator('.tallboks')).toHaveCount(5)
    const liste = endringer(page)
    await expect(liste).toContainText('Bestillingsforslag (8)')
    await expect(liste).toContainText('Eksepsjoner (3)')
    await expect(liste).toContainText('Deler (0)')
    await expect(liste.getByRole('button', { name: /^Endret mengde: 300-004 .*, uke 1, 130 → 205 \(\+75\)\. Se forklaring$/ })).toBeVisible()
    await expect(liste.getByRole('button', { name: /^Nytt: 300-002 .*, uke 1, 30\. Se forklaring$/ })).toBeVisible()
    await expect(liste.getByRole('button', { name: /^Ny: 300-004 .* – Bruk av sikkerhetslager · uke 1\. Se forklaring$/ })).toBeVisible()
    await expect(liste.getByRole('button', { name: /^Ny: 200-002 .* – Mottak forsinket · uke 2\. Se forklaring$/ })).toBeVisible()
    // Borte er bare tekst, gjennomstreket.
    const borte = liste.locator('.endringslinje-borte', { hasText: /^200-002 .*Mottak forsinket · uke 3$/ })
    await expect(borte).toBeVisible()
    await expect(borte).toHaveCSS('text-decoration-line', 'line-through')
    // Også eksepsjonsmerket (inline-flex), som ikke arver streken fra elementet rundt (Sebastians funn i #68).
    await expect(borte.locator('.endringslinje-eksepsjonsmerke')).toHaveCSS('text-decoration-line', 'line-through')
    await expect(liste.getByRole('button', { name: /Borte/ })).toHaveCount(0)
  })

  test('Endret mengde går til planlagte ordrefrigivelser i frigivelsesuka og åpner panelet', async ({ page }) => {
    await endringer(page).getByRole('button', { name: /^Endret mengde: 300-004 / }).click()
    await expect(panel(page)).toBeVisible()
    await expect(panel(page).getByRole('heading', { level: 3 })).toHaveText(/^300-004 .* – Planlagte ordrefrigivelser, uke 1$/)
    await expect(page.locator('tbody[data-del="300-004"] td[data-rad="planlagteOrdrefrigivelser"][data-uke="1"]')).toBeFocused()
  })

  test('en ny eksepsjon går til cellen sin, som en linje i kritiske deler', async ({ page }) => {
    await endringer(page).getByRole('button', { name: /^Ny: 300-004 .* – Bruk av sikkerhetslager/ }).click()
    await expect(panel(page)).toBeVisible()
    await expect(panel(page)).toContainText('Bruk av sikkerhetslager')
    await expect(page.locator('tbody[data-del="300-004"]')).toHaveClass(/del-markert/)
  })

  test('med «Vis bare kritiske deler» på slås filteret av når linjen gjelder en del som filteret skjuler', async ({ page }) => {
    const filter = page.getByRole('checkbox', { name: 'Vis bare kritiske deler' })
    await filter.check()
    // 300-001 har ingen eksepsjon i testeksempel 03, så filteret skjuler den.
    await expect(page.locator('tbody[data-del="300-001"]')).toHaveCount(0)
    await endringer(page).getByRole('button', { name: /^Endret mengde: 300-001 / }).click()
    await expect(filter).not.toBeChecked()
    // Statusregionen sier at filteret er slått av (E5, Carmens kontroll).
    await expect(page.locator('[role="status"]').first()).toHaveText('Vis bare kritiske deler er slått av, så delen kan vises.')
    await expect(panel(page)).toBeVisible()
    await expect(panel(page).getByRole('heading', { level: 3 })).toHaveText(/^300-001 .* – Planlagte ordrefrigivelser, uke 1$/)
  })

  test('knappen i seksjonsmenyen og tallboksen går til Endringer', async ({ page }) => {
    await meny(page).getByRole('button', { name: /^Endringer/ }).click()
    await expect(page.locator('#seksjon-endringer')).toBeFocused()
    // Den femte tallboksen går også dit.
    await page.locator('h1').focus()
    await page.locator('.tallboks', { hasText: 'Endringer' }).click()
    await expect(page.locator('#seksjon-endringer')).toBeFocused()
  })

  test('de fem tallboksene står på én rad (DESIGN.md › Tallbokser)', async ({ page }) => {
    const topper = await page.locator('.tallboks').evaluateAll((bokser) => bokser.map((b) => Math.round(b.getBoundingClientRect().top)))
    expect(topper).toHaveLength(5)
    expect(new Set(topper).size).toBe(1)
  })
})

test('samme fil to ganger: «Ingen endringer …» med tidspunktet for forrige kjøring', async ({ page }) => {
  await beregn(page, 'testeksempel-01.xlsx')
  await beregn(page, 'testeksempel-01.xlsx')
  await expect(endringer(page)).toContainText(
    /Ingen endringer i bestillingsforslag, eksepsjoner eller deler siden forrige kjøring \(\d\d\.\d\d kl\. \d\d:\d\d\)\. Andre tall kan ha endret seg\./,
  )
  await expect(meny(page).getByRole('button', { name: /^Endringer\s*0$/ })).toBeVisible()
})

test('X, så Y, så X: den tredje kjøringen sammenlignes med den første, og Y vises uten sammenligning (FR-20)', async ({ page }) => {
  await beregn(page, 'testeksempel-02.xlsx')
  await beregn(page, 'testeksempel-01.xlsx')
  await expect(endringer(page)).toHaveCount(0)
  await expect(page.getByText(/^Første kjøring for Kontorstol Basic/)).toBeVisible()
  await beregn(page, 'testeksempel-02.xlsx')
  await expect(endringer(page)).toContainText('Ingen endringer i bestillingsforslag, eksepsjoner eller deler')
})

test('en ny eksepsjon lander i akkurat den eksepsjonens celle, også når den ikke er delens første', async ({ page }) => {
  // Første kjøring av 04 lagres. Så fjernes én eksepsjon fra det lagrede utdraget, i en del med flere eksepsjoner i celler, og
  // den er ikke delens første. Neste kjøring av 04 viser den som «Ny», og et hopp må lande i akkurat dens celle.
  await beregn(page, 'testeksempel-04.xlsx')
  const valgt = await page.evaluate(() => {
    const nokkel = Object.keys(localStorage).find((n) => n.startsWith('cosi-mrp:kjoring:'))!
    const utdrag = JSON.parse(localStorage.getItem(nokkel)!) as { eksepsjoner: { varenummer: string; uke: number | null; kode: string }[] }
    const medUke = utdrag.eksepsjoner.filter((e) => e.uke !== null)
    // Helst en del med eksepsjoner i flere uker, ellers en med flere eksepsjoner i samme uke.
    const deler = [...new Set(medUke.map((e) => e.varenummer))]
    const antallUker = (v: string) => new Set(medUke.filter((e) => e.varenummer === v).map((e) => e.uke)).size
    const delen = deler.find((v) => antallUker(v) > 1) ?? deler.find((v) => medUke.filter((e) => e.varenummer === v).length > 1)!
    const egne = medUke.filter((e) => e.varenummer === delen)
    const fjernet = egne[egne.length - 1]!
    utdrag.eksepsjoner = utdrag.eksepsjoner.filter((e) => e !== utdrag.eksepsjoner.find((x) => x.varenummer === fjernet.varenummer && x.uke === fjernet.uke && x.kode === fjernet.kode))
    localStorage.setItem(nokkel, JSON.stringify(utdrag))
    return fjernet
  })
  await beregn(page, 'testeksempel-04.xlsx')
  const knapp = endringer(page).getByRole('button', { name: new RegExp(`^Ny: ${valgt.varenummer} .* · uke ${valgt.uke}\\. Se forklaring$`) })
  await expect(knapp).toHaveCount(1)
  await knapp.click()
  await expect(panel(page)).toBeVisible()
  // Fokus står i cellen i eksepsjonens uke, og cellen har markøren for akkurat den eksepsjonen.
  const fokus = page.locator(`tbody[data-del="${valgt.varenummer}"] td[data-uke="${valgt.uke}"]:focus`)
  await expect(fokus).toHaveCount(1)
  await expect(fokus.locator('.markor')).not.toHaveCount(0)
  await expect(panel(page).getByRole('heading', { level: 3 })).toHaveText(new RegExp(`^${valgt.varenummer} .*, uke ${valgt.uke}$`))
})

// 300-022 i testeksempel 04 har to eksepsjoner med ulike mål: Ledetid overskrider horisont i delens felt, og Bestilling
// forsinket i nettobehov i uke 7. Hver av dem fjernes fra den lagrede kjøringen etter tur, og hoppet fra «Ny» må lande i
// akkurat den eksepsjonens mål, ikke i den andres (Carmens kontroll av #68).
for (const { kode, navn, mal } of [
  { kode: 'LEDETID_OVERSKRIDER_HORISONT', navn: 'Ledetid overskrider horisont · hele delen', mal: 'th.delfelt' },
  { kode: 'BESTILLING_FORSINKET', navn: 'Bestilling forsinket · uke 7', mal: 'td[data-rad="nettobehov"][data-uke="7"]' },
]) {
  test(`300-022: «Ny» for ${navn} går til eksepsjonens eget mål`, async ({ page }) => {
    await beregn(page, 'testeksempel-04.xlsx')
    await page.evaluate((kode) => {
      const nokkel = Object.keys(localStorage).find((n) => n.startsWith('cosi-mrp:kjoring:'))!
      const utdrag = JSON.parse(localStorage.getItem(nokkel)!) as { eksepsjoner: { varenummer: string; kode: string }[] }
      const for_ = utdrag.eksepsjoner.length
      utdrag.eksepsjoner = utdrag.eksepsjoner.filter((e) => !(e.varenummer === '300-022' && e.kode === kode))
      if (utdrag.eksepsjoner.length !== for_ - 1) throw new Error('fant ikke eksepsjonen')
      localStorage.setItem(nokkel, JSON.stringify(utdrag))
    }, kode)
    await beregn(page, 'testeksempel-04.xlsx')
    const knapp = endringer(page).getByRole('button', { name: new RegExp(`^Ny: 300-022 .* – ${navn}\\. Se forklaring$`) })
    await expect(knapp).toHaveCount(1)
    await knapp.click()
    await expect(page.locator(`tbody[data-del="300-022"] ${mal}`)).toBeFocused()
    await expect(panel(page)).toBeVisible()
  })
}
