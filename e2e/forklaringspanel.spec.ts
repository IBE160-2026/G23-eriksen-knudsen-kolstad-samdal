// Forklaringspanelet gjennom hele appen (Story 3.2, FR-18, UX-DR26, UX-DR34, EXPERIENCE.md › Forklaringspanel).
//
// Testene kjører med testeksempel 01 og 04 og med ytelse-1000.xlsx, i Chromium og Firefox. De dekker akseptkriteriene og
// matrisen i spec-3-2-forklaringspanelet.md: åpning med klikk og tastatur, eksepsjonen øverst, de fire lagene, radnavn og
// delens felt, at målet følger fokus, henvisninger, filteret, Esc og «Lukk», kunngjøringen, ark på smal skjerm og
// redusert bevegelse. Selve forklaringstekstene er testet i tests/tekster/forklaring.test.ts (Story 3.1).

import { join } from 'node:path'
import type { Locator, Page } from '@playwright/test'
import { expect, test } from './csp-vakt.ts'

const fil = (navn: string) => join(import.meta.dirname, '..', 'testdata', navn)

async function beregn(page: Page, navn: string) {
  await page.goto('/#/ny-kjoring')
  const dialog = page.waitForEvent('filechooser')
  await page.getByRole('button', { name: 'Velg fil' }).click()
  await (await dialog).setFiles(fil(navn))
  await page.getByRole('button', { name: 'Beregn' }).click()
  await expect(page).toHaveURL(/#\/resultat$/)
  await page.locator('table.resultattabell-tabell tbody.del').first().waitFor()
}

const del = (page: Page, varenummer: string): Locator => page.locator(`tbody[data-del="${varenummer}"]`)
const celle = (page: Page, varenummer: string, rad: string, uke: number): Locator =>
  del(page, varenummer).locator(`td[data-rad="${rad}"][data-uke="${uke}"]`)
const radnavn = (page: Page, varenummer: string, rad: string): Locator =>
  del(page, varenummer).getByRole('rowheader', { name: rad, exact: true })
const panel = (page: Page): Locator => page.getByRole('complementary', { name: 'Forklaring' })
const overskrift = (page: Page): Locator => panel(page).getByRole('heading', { level: 3 })
const kunngjoring = (page: Page): Locator => panel(page).locator('[aria-live="polite"]')

/** Cellen med fokus i rutenettet: del, rad og kolonne. */
const fokus = (page: Page) =>
  page.evaluate(() => {
    const celle = document.activeElement?.closest<HTMLElement>('[data-k]')
    if (!celle) return null
    return { del: celle.closest<HTMLElement>('tbody')?.dataset.del, r: Number(celle.dataset.r), k: Number(celle.dataset.k) }
  })

/** Er elementet helt synlig inne i tabellområdet, under ukeoverskriften og til høyre for de faste kolonnene? */
const synligITabellen = (element: Locator) =>
  element.evaluate((celle) => {
    const omraade = celle.closest('.tabellomrade')!
    const o = omraade.getBoundingClientRect()
    const c = celle.getBoundingClientRect()
    const hode = omraade.querySelector('thead th')!.getBoundingClientRect().bottom
    // Delens felt og radnavnet er selv faste til venstre. Bare ukecellene skal stå til høyre for dem (som i rull.ts).
    const venstre =
      Number((celle as HTMLElement).dataset.k) >= 2 ? omraade.querySelector('.tabellhjorne')!.getBoundingClientRect().right : o.left
    const hoyre = o.left + omraade.clientLeft + omraade.clientWidth
    const bunn = o.top + omraade.clientTop + omraade.clientHeight
    const ark = document.querySelector('.forklaringspanel')
    const arkTopp = ark && getComputedStyle(ark).bottom === '0px' ? ark.getBoundingClientRect().top : Infinity
    return c.top >= hode - 1 && c.bottom <= Math.min(bunn, arkTopp, innerHeight) + 1 && c.left >= venstre - 1 && c.right <= hoyre + 1
  })

/** Står ukeoverskriften under kjøringslinjen (ikke bak den)? */
const ukeoverskriftSynlig = (page: Page) =>
  page.evaluate(() => {
    const th = document.querySelector('.tabellomrade thead th')!.getBoundingClientRect()
    return th.top >= document.querySelector('.kjoringslinje')!.getBoundingClientRect().bottom - 1
  })

/** Står hele kortet innenfor panelets innhold (inni polstringen), uten at panelet er rullet? */
const kortetSynlig = (page: Page) =>
  panel(page)
    .locator('.eksepsjonskort')
    .first()
    .evaluate((k) => {
      const p = k.closest<HTMLElement>('.forklaringspanel')!
      const pr = p.getBoundingClientRect()
      const stil = getComputedStyle(p)
      const kr = k.getBoundingClientRect()
      const topp = pr.top + parseFloat(stil.paddingTop)
      const bunn = pr.bottom - parseFloat(stil.paddingBottom)
      return { rullet: p.scrollTop, inni: kr.top >= topp - 1 && kr.bottom <= bunn + 1, iVinduet: kr.bottom <= innerHeight }
    })

// DESIGN.md › Layout & Spacing: 1366 × 768 gir et vindu på cirka 1366 × 630 px, og alle krav om «uten rulling» gjelder det
// vinduet. Funn 1 i forhåndsprøven (#87): kortet for Hjul fikk ikke plass der.
test.describe('Forklaringspanelet i 1366 × 630 (#87)', () => {
  test.use({ viewport: { width: 1366, height: 630 } })

  test('Hjul fra kritiske deler: hele eksepsjonskortet synes uten rulling i panelet', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await page.getByRole('button', { name: /^300-003 Hjul, Bestilling forsinket, uke 1\./ }).click()
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov, uke 1')
    await expect(panel(page).locator('.eksepsjonskort')).toHaveCount(1)
    await expect.poll(() => kortetSynlig(page)).toEqual({ rullet: 0, inni: true, iVinduet: true })
  })

  test('Hjul, Nettobehov uke 1 fra tabellen: hele eksepsjonskortet synes uten rulling, og verdien står ved overskriften', async ({
    page,
  }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'nettobehov', 1).click()
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov, uke 1')
    await expect.poll(() => kortetSynlig(page)).toEqual({ rullet: 0, inni: true, iVinduet: true })
    // Verdien står under overskriften og til venstre for «Lukk», ikke på en egen rad under dem.
    const verdi = (await panel(page).locator('.forklaringspanel-verdi').boundingBox())!
    const lukk = (await panel(page).getByRole('button', { name: 'Lukk' }).boundingBox())!
    const h3 = (await overskrift(page).boundingBox())!
    await expect(panel(page).locator('.forklaringspanel-verdi')).toHaveText('50')
    expect(verdi.y).toBeGreaterThanOrEqual(h3.y + h3.height - 1)
    expect(verdi.x + verdi.width).toBeLessThanOrEqual(lukk.x)
    expect(verdi.y).toBeLessThan(lukk.y + lukk.height)
  })

  test('panelet står under kjøringslinjen også når siden rulles helt til toppen', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'nettobehov', 1).click()
    await expect(panel(page)).toBeVisible()
    const avstand = () =>
      page.evaluate(() =>
        Math.round(
          document.querySelector('.forklaringspanel')!.getBoundingClientRect().top -
            document.querySelector('.kjoringslinje')!.getBoundingClientRect().bottom,
        ),
      )
    // Klikket ruller siden, så kjøringslinjen står fast øverst. Så rulles siden til toppen, der linjen står 24 px lavere.
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
    await expect.poll(avstand).toBe(16)
    await page.evaluate(() => window.scrollTo(0, 0))
    await expect.poll(avstand).toBe(16)
    // Også der, der panelet er lavest, får hele kortet for Hjul plass.
    await expect.poll(() => kortetSynlig(page)).toEqual({ rullet: 0, inni: true, iVinduet: true })
  })

  // Panelet er 40 px bredere enn før (#87), så tabellen er smalere. Cellen med fokus skal fortsatt aldri skjules (WCAG 2.4.11),
  // også ned mot 1200 px, der panelet blir et ark.
  for (const bredde of [1366, 1200]) {
    test(`${bredde} × 630 med panelet til høyre: piltaster, Ctrl+End, PgDn og delens felt holder cellen med fokus synlig`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: bredde, height: 630 })
      await beregn(page, 'testeksempel-01.xlsx')
      await celle(page, '300-003', 'nettobehov', 1).click()
      await expect(panel(page)).not.toHaveCSS('bottom', '0px')
      const sjekk = async (steg: string) => {
        await expect.poll(() => synligITabellen(page.locator(':focus')), { message: `${steg}: cellen` }).toBe(true)
        await expect.poll(() => ukeoverskriftSynlig(page), { message: `${steg}: ukeoverskriften` }).toBe(true)
      }
      await sjekk('åpnet')
      for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight')
      await sjekk('piltaster')
      await page.keyboard.press('PageDown')
      await sjekk('PgDn')
      await page.keyboard.press('Control+End')
      expect(await fokus(page)).toMatchObject({ r: 5, k: 11 })
      await sjekk('Ctrl+End')
      await page.keyboard.press('Home')
      await page.keyboard.press('ArrowLeft')
      await page.keyboard.press('ArrowLeft')
      expect((await fokus(page))?.k).toBe(0)
      await sjekk('delens felt')
      await page.keyboard.press('Control+Home')
      await sjekk('Ctrl+Home')
    })
  }
})

test.describe('Forklaringspanelet med testeksempel 01 på 1366 × 768', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('Hjul, Nettobehov uke 1: overskrift, Bestilling forsinket øverst og hele meldingen synlig uten rulling', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'nettobehov', 1).click()
    await expect(panel(page)).toBeVisible()
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov, uke 1')
    const kort = panel(page).locator('.eksepsjonskort')
    await expect(kort).toHaveCount(1)
    await expect(kort.first()).toContainText('Bestilling forsinket · uke 1')
    await expect(kort.first()).toContainText('Melding:')
    await expect(kort.first()).toContainText('Hvorfor:')
    // Hele meldingen står innenfor panelet uten at panelet er rullet.
    const synlig = await kort.first().evaluate((k) => {
      const p = k.closest('.forklaringspanel')!
      const pr = p.getBoundingClientRect()
      const kr = k.getBoundingClientRect()
      return { rullet: p.scrollTop, inni: kr.top >= pr.top && kr.bottom <= pr.bottom, iVinduet: kr.bottom <= innerHeight }
    })
    expect(synlig).toEqual({ rullet: 0, inni: true, iVinduet: true })
    // Så de fire lagene fra Story 3.1.
    await expect(panel(page)).toContainText('I uke 1 mangler det 50 hjul for å holde sikkerhetslageret på 30.')
    await expect(panel(page).getByRole('heading', { level: 4 })).toHaveText(['Utregning', 'Tallene', 'Regelen'])
    await expect(panel(page).locator('.forklaring-resultat')).toContainText('50')
  })

  test('panelet legger seg ikke over tabellen, og cellen i siste uke rulles inn i bildet når det åpnes', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    const siste = celle(page, '300-003', 'nettobehov', 10)
    await siste.click()
    await expect(panel(page)).toBeVisible()
    const p = await panel(page).boundingBox()
    const o = await page.locator('.tabellomrade').boundingBox()
    expect(o!.x + o!.width).toBeLessThanOrEqual(p!.x)
    await expect.poll(() => synligITabellen(siste)).toBe(true)
  })

  test('peking åpner ingen forklaring', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'nettobehov', 1).hover()
    await radnavn(page, '300-003', 'Nettobehov').hover()
    await del(page, '300-003').locator('.delfelt').hover()
    await expect(page.locator('aside')).toHaveCount(0)
  })

  test('bare tastaturet: Enter åpner, piltasten flytter målet, Esc lukker og fokus går tilbake til cellen', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await page.getByRole('checkbox', { name: 'Vis bare kritiske deler' }).focus()
    await page.keyboard.press('Tab')
    // Til 300-003 Hjul, Nettobehov uke 1: PgDn til delen, så ned til raden.
    for (let i = 0; i < 20 && (await fokus(page))?.del !== '300-003'; i++) await page.keyboard.press('PageDown')
    for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowDown')
    expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 2 })
    await page.keyboard.press('Enter')
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov, uke 1')
    // Som i Story 2.9 blir cellen valgt, og nå åpnes også panelet.
    await expect(celle(page, '300-003', 'nettobehov', 1)).toHaveClass(/celle-valgt/)
    // Fokus blir i tabellen, og målet og valgt celle følger piltasten med en gang.
    expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 2 })
    await page.keyboard.press('ArrowRight')
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov, uke 2')
    await expect(celle(page, '300-003', 'nettobehov', 2)).toHaveClass(/celle-valgt/)
    await page.keyboard.press('Escape')
    await expect(panel(page)).toHaveCount(0)
    expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 3 })
    // Valgt celle står igjen når panelet er lukket.
    await expect(celle(page, '300-003', 'nettobehov', 2)).toHaveClass(/celle-valgt/)
  })

  test('Tab fra tabellen går inn i panelet, og Esc eller «Lukk» der setter fokus tilbake på cellen', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-004', 'bruttobehov', 2).click()
    // Neste stopp etter tabellen er «Gå til forklaringen» (Story 3.3), og så kommer panelet.
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Gå til forklaringen' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(panel(page).getByRole('button', { name: 'Lukk' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(panel(page)).toHaveCount(0)
    expect(await fokus(page)).toEqual({ del: '300-004', r: 0, k: 3 })

    await page.keyboard.press('Enter')
    await expect(panel(page)).toBeVisible()
    await panel(page).getByRole('button', { name: 'Lukk' }).click()
    await expect(panel(page)).toHaveCount(0)
    expect(await fokus(page)).toEqual({ del: '300-004', r: 0, k: 3 })
  })

  test('radnavn: Enter gir radforklaringen, og valgt celle endres ikke', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-004', 'bruttobehov', 2).click()
    await page.keyboard.press('Escape')
    // Til radnavnet «Nettobehov» for 300-003 (delen før 300-004) med tastaturet, med panelet lukket, og Enter.
    for (let i = 0; i < 20 && (await fokus(page))?.del !== '300-003'; i++) await page.keyboard.press('PageUp')
    for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Home')
    await page.keyboard.press('ArrowLeft')
    expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 1 })
    await expect(panel(page)).toHaveCount(0)
    await page.keyboard.press('Enter')
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov')
    await expect(panel(page)).toContainText('Nettobehov er det som mangler for å holde sikkerhetslageret.')
    await expect(panel(page).locator('.eksepsjonskort')).toHaveCount(0)
    await expect(celle(page, '300-004', 'bruttobehov', 2)).toHaveClass(/celle-valgt/)
    // Mellomrom på radnavnet ruller ikke siden.
    const for_ = await page.evaluate(() => scrollY)
    await page.keyboard.press(' ')
    expect(await page.evaluate(() => scrollY)).toBe(for_)
    // Venstre til radnavnet mens panelet er åpent gir målet RAD, og valgt celle står.
    await celle(page, '300-003', 'nettobehov', 1).click()
    await page.keyboard.press('ArrowLeft')
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov')
    await expect(celle(page, '300-003', 'nettobehov', 1)).toHaveClass(/celle-valgt/)
  })

  test('delens felt: med eksepsjon står den øverst, uten eksepsjon står «Ingen eksepsjoner» og delens fakta', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await del(page, '300-006').locator('.delfelt').click()
    await expect(overskrift(page)).toHaveText(/^300-006 /)
    await expect(panel(page).locator('.eksepsjonskort').first()).toContainText('Ledetid overskrider horisont · hele delen')
    await del(page, '300-001').locator('.delfelt').click()
    await expect(overskrift(page)).toHaveText('300-001 Sete')
    await expect(panel(page)).toContainText('Ingen eksepsjoner')
    await expect(panel(page).locator('.forklaring-delfakta')).toContainText('Komponent')
  })

  test('henvisning: «Kontorstol Basic: 20 × 5 = 100» flytter målet, valgt celle og fokus til frigivelsen for 100-002', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'bruttobehov', 1).click()
    await panel(page).getByRole('button', { name: 'Kontorstol Basic: 20 × 5 = 100' }).click()
    await expect(overskrift(page)).toHaveText('100-002 Kontorstol Basic – Planlagte ordrefrigivelser, uke 1')
    const mal = celle(page, '100-002', 'planlagteOrdrefrigivelser', 1)
    await expect(mal).toHaveClass(/celle-valgt/)
    await expect(mal).toBeFocused()
    await expect.poll(() => synligITabellen(mal)).toBe(true)
  })

  test('en henvisning uten celle (lagerbeholdningen fra malen) er ren tekst', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'forventetLagerbeholdning', 1).click()
    const linje = panel(page).locator('.forklaring-tall li', { hasText: 'Lagerbeholdningen fra malen' })
    await expect(linje).toHaveCount(1)
    await expect(linje.getByRole('button')).toHaveCount(0)
  })

  test('filteret: en henvisning til en skjult del er ren tekst (G1), og filteret endres ikke', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    const filter = page.getByRole('checkbox', { name: 'Vis bare kritiske deler' })
    await filter.check()
    await celle(page, '300-003', 'bruttobehov', 1).click()
    const linje = panel(page).locator('.forklaring-tall li', { hasText: 'Kontorstol Basic: 20 × 5 = 100' })
    await expect(linje).toContainText('(skjult av filteret)')
    await expect(linje.getByRole('button')).toHaveCount(0)
    await expect(filter).toBeChecked()
  })

  test('filteret som skjuler delen med målet, lukker panelet og nullstiller valgt celle', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-001', 'bruttobehov', 2).click()
    await expect(panel(page)).toBeVisible()
    await page.getByRole('checkbox', { name: 'Vis bare kritiske deler' }).check()
    await expect(panel(page)).toHaveCount(0)
    await expect(page.locator('.celle-valgt')).toHaveCount(0)
  })

  test('et hopp fra kritiske deler mens panelet er åpent: målet følger cellen hoppet lander i', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-001', 'bruttobehov', 2).click()
    await page.locator('.kritisk-linje', { hasText: '300-005' }).click()
    await expect(overskrift(page)).toHaveText('300-005 Gassfjær – Nettobehov, uke 3')
    await expect(celle(page, '300-005', 'nettobehov', 3)).toHaveClass(/celle-valgt/)
  })

  test('et hopp fra kritiske deler med panelet lukket åpner det på cellen hoppet lander i, og fokus blir i tabellen (Story 3.3)', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await page.locator('.kritisk-linje', { hasText: '300-005' }).click()
    expect(await fokus(page)).toEqual({ del: '300-005', r: 3, k: 4 })
    await expect(panel(page)).toBeVisible()
    await expect(overskrift(page)).toHaveText('300-005 Gassfjær – Nettobehov, uke 3')
    await expect(celle(page, '300-005', 'nettobehov', 3)).toHaveClass(/celle-valgt/)
  })

  test('kunngjøringen står tom når panelet åpnes og kommer cirka 300 ms etter at målet har stoppet', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'nettobehov', 1).click()
    await expect(kunngjoring(page)).toHaveText('')
    await expect(kunngjoring(page)).toHaveText(
      '300-003 Hjul – Nettobehov, uke 1. Bestilling forsinket · uke 1. Bestillingen skulle vært sendt før uke 1.',
    )
    // Gjentatte trykk med under 300 ms mellom: ingen kunngjøring før målet stopper.
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('ArrowRight')
      await page.waitForTimeout(50)
      await expect(kunngjoring(page)).toHaveText('')
    }
    await expect(kunngjoring(page)).toHaveText(/^300-003 Hjul – Nettobehov, uke 5\. /)
    // Hele panelet er ikke en live-region.
    await expect(panel(page)).not.toHaveAttribute('aria-live')
  })

  test('med redusert bevegelse glir panelet ikke inn, og det blir ikke et ark', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'nettobehov', 1).click()
    await expect(panel(page)).toHaveCSS('animation-name', 'none')
    await expect(panel(page)).not.toHaveCSS('bottom', '0px')
  })
})

test.describe('En celle med to eksepsjoner (testeksempel 04)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('alle eksepsjonene i cellen står øverst, i den sorterte rekkefølgen', async ({ page }) => {
    await beregn(page, 'testeksempel-04.xlsx')
    const toMarkorer = page.locator('td.celle').filter({ has: page.locator('.markor:nth-child(2)') }).first()
    await expect(toMarkorer).toHaveCount(1)
    const navn = await toMarkorer.locator('.markor').evaluateAll((m) => m.map((x) => x.getAttribute('aria-label')))
    await toMarkorer.click()
    const merker = await panel(page).locator('.eksepsjonskort-merke').allTextContents()
    expect(merker.map((m) => m.slice(1).trim().replace(' · ', ', '))).toEqual(navn)
  })
})

test.describe('Smal skjerm: panelet er et ark nederst', () => {
  for (const bredde of [800, 1024]) {
    test(`${bredde} px: arket er høyst 60 % av høyden, og cellen med fokus er ikke skjult bak det`, async ({ page }) => {
      await page.setViewportSize({ width: bredde, height: 700 })
      await beregn(page, 'testeksempel-01.xlsx')
      const mal = celle(page, '300-003', 'nettobehov', 1)
      await mal.click()
      await expect(panel(page)).toHaveCSS('bottom', '0px')
      const p = (await panel(page).boundingBox())!
      expect(p.height).toBeLessThanOrEqual(700 * 0.6 + 1)
      await expect.poll(() => synligITabellen(mal)).toBe(true)
      // Ukeoverskriften står ikke bak kjøringslinjen.
      const linje = (await page.locator('.kjoringslinje').boundingBox())!
      const omraade = (await page.locator('.tabellomrade').boundingBox())!
      expect(omraade.y).toBeGreaterThanOrEqual(linje.y + linje.height - 1)
      // Piltastene flytter fokus, og cellen holdes fri av arket.
      for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowDown')
      await expect.poll(() => synligITabellen(page.locator(':focus'))).toBe(true)
    })
  }

  // Regresjon (kvalitetssikringen 30.11): med arket åpent kunne ikke tabellområdet rulle de siste radene fri av arket,
  // så siden ble rullet, og ukeoverskriften havnet bak kjøringslinjen etter Ctrl+End. Også delens felt (seks rader)
  // skal stå helt fri med ukeoverskriften synlig ved 100 % zoom (UX-DR22, WCAG 2.4.11).
  for (const [bredde, hoyde] of [[1024, 768], [800, 700]] as const) {
    test(`${bredde} × ${hoyde}: Ctrl+End, delens felt og tilbake holder både cellen og ukeoverskriften synlige`, async ({ page }) => {
      await page.setViewportSize({ width: bredde, height: hoyde })
      await beregn(page, 'testeksempel-01.xlsx')
      await celle(page, '300-003', 'nettobehov', 1).click()
      await expect(panel(page)).toHaveCSS('bottom', '0px')
      const sjekk = async (steg: string) => {
        await expect.poll(() => synligITabellen(page.locator(':focus')), { message: `${steg}: cellen` }).toBe(true)
        await expect.poll(() => ukeoverskriftSynlig(page), { message: `${steg}: ukeoverskriften` }).toBe(true)
      }
      await page.keyboard.press('Control+End')
      expect(await fokus(page)).toMatchObject({ r: 5, k: 11 })
      await sjekk('Ctrl+End')
      await page.keyboard.press('Home')
      await page.keyboard.press('ArrowLeft')
      await page.keyboard.press('ArrowLeft')
      expect((await fokus(page))?.k).toBe(0)
      await sjekk('delens felt')
      for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowUp')
      await sjekk('opp fra delens felt')
      await page.keyboard.press('Control+Home')
      await sjekk('Ctrl+Home')
    })
  }

  test('1366 × 768 ved 150 % zoom: ukeoverskriften står synlig etter Ctrl+End og på delens felt', async ({ browser }) => {
    const kontekst = await browser.newContext({ viewport: { width: 911, height: 512 }, deviceScaleFactor: 1.5 })
    const page = await kontekst.newPage()
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'nettobehov', 1).click()
    await expect(panel(page)).toHaveCSS('bottom', '0px')
    await page.keyboard.press('Control+End')
    await expect.poll(() => synligITabellen(page.locator(':focus'))).toBe(true)
    await expect.poll(() => ukeoverskriftSynlig(page)).toBe(true)
    // Delens felt er høyere enn plassen over arket ved høy zoom: toppen av feltet og ukeoverskriften står synlige.
    await page.keyboard.press('Home')
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')
    await expect.poll(() => ukeoverskriftSynlig(page)).toBe(true)
    const felt = await page.locator(':focus').evaluate((f) => {
      const th = f.closest('.tabellomrade')!.querySelector('thead th')!.getBoundingClientRect()
      return f.getBoundingClientRect().top >= th.bottom - 1
    })
    expect(felt).toBe(true)
    await kontekst.close()
  })
})

test.describe('Store datamengder: ytelse-1000.xlsx', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('panelet følger pil ned uten at fokus går tapt, kunngjøringen venter, og en henvisning når en del langt unna', async ({ page }) => {
    await beregn(page, 'ytelse-1000.xlsx')
    const tabell = page.locator('table.resultattabell-tabell')
    const forste = tabell.locator('tbody.del').first()
    const varenummer = await forste.getAttribute('data-del')
    const start = Date.now()
    await forste.locator('td[data-r="0"][data-k="2"]').click()
    await expect(panel(page)).toBeVisible()
    const apning = Date.now() - start
    test.info().annotations.push({ type: 'åpning med 651 deler (ms)', description: String(apning) })
    // Uten virtualisering (PR #54) legges alle 651 delene ut på nytt når tabellen smalner. Ingen krav setter en grense
    // for åpningen. Grensen her fanger en tydelig forverring.
    expect(apning).toBeLessThan(2000)

    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('ArrowDown')
      await page.waitForTimeout(50)
    }
    await expect(kunngjoring(page)).toHaveText('')
    const f = await fokus(page)
    expect(f).not.toBeNull()
    expect(f?.del).not.toBe(varenummer)
    await expect(overskrift(page)).toHaveText(new RegExp(`^${f?.del} `))
    await expect(kunngjoring(page)).not.toHaveText('')

    // Bruttobehovet til den siste delen henviser til frigivelsen i en overordnet del.
    await page.keyboard.press('Control+End')
    await page.keyboard.press('Home')
    for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowUp')
    await expect(overskrift(page)).toHaveText(/Bruttobehov, uke 1$/)
    const henvisning = panel(page).locator('.forklaring-tall button').first()
    await expect(henvisning).toBeVisible()
    await henvisning.click()
    await expect(overskrift(page)).toHaveText(/Planlagte ordrefrigivelser, uke 1$/)
    await expect(page.locator(':focus')).toHaveClass(/celle-valgt/)
    await expect.poll(() => synligITabellen(page.locator(':focus'))).toBe(true)
    await page.keyboard.press('Escape')
    await expect(panel(page)).toHaveCount(0)
    expect(await fokus(page)).not.toBeNull()
  })
})
