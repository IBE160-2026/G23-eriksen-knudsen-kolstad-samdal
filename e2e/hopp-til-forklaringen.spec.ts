// Hopp rett til forklaringen (Story 3.3, FR-18, UX-DR17, UX-DR18, UX-DR26, UX-DR33).
//
// Hoppene fra kritiske deler og «! forfalt» åpner forklaringspanelet (Story 3.2) på cellen de lander i. Panelet har linjen
// «Hjul har 1 eksepsjon: … → Vis» for en celle uten eksepsjon i en del som har eksepsjoner, og «Gå til forklaringen» er
// neste tabulatorstopp etter tabellen. Testene kjører med testeksempel 01 og 04 og med ytelse-1000.xlsx, i Chromium og
// Firefox. Spec: spec-3-3-hopp-rett-til-forklaringen.md.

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
  await expect(page).toHaveURL(/#\/resultat$/, { timeout: 20_000 })
  await page.locator('table.resultattabell-tabell tbody.del').first().waitFor()
}

const del = (page: Page, varenummer: string): Locator => page.locator(`tbody[data-del="${varenummer}"]`)
const celle = (page: Page, varenummer: string, rad: string, uke: number): Locator =>
  del(page, varenummer).locator(`td[data-rad="${rad}"][data-uke="${uke}"]`)
const radnavn = (page: Page, varenummer: string, rad: string): Locator =>
  del(page, varenummer).getByRole('rowheader', { name: rad, exact: true })
const panel = (page: Page): Locator => page.getByRole('complementary', { name: 'Forklaring' })
const overskrift = (page: Page): Locator => panel(page).getByRole('heading', { level: 3 })
const hopplenke = (page: Page): Locator => page.getByRole('button', { name: 'Gå til forklaringen' })
const andre = (page: Page): Locator => panel(page).locator('.andre-eksepsjoner')

/** Cellen med fokus i rutenettet: del, rad og kolonne. */
const fokus = (page: Page) =>
  page.evaluate(() => {
    const celle = document.activeElement?.closest<HTMLElement>('[data-k]')
    if (!celle) return null
    return { del: celle.closest<HTMLElement>('tbody')?.dataset.del, r: Number(celle.dataset.r), k: Number(celle.dataset.k) }
  })

/** Er elementet helt synlig inne i tabellområdet, under ukeoverskriften, og ikke bak arket nederst? */
const synligITabellen = (element: Locator) =>
  element.evaluate((c) => {
    const omraade = c.closest('.tabellomrade')!
    const o = omraade.getBoundingClientRect()
    const r = c.getBoundingClientRect()
    const hode = omraade.querySelector('thead th')!.getBoundingClientRect().bottom
    const venstre =
      Number((c as HTMLElement).dataset.k) >= 2 ? omraade.querySelector('.tabellhjorne')!.getBoundingClientRect().right : o.left
    const hoyre = o.left + omraade.clientLeft + omraade.clientWidth
    const bunn = o.top + omraade.clientTop + omraade.clientHeight
    const ark = document.querySelector('.forklaringspanel')
    const arkTopp = ark && getComputedStyle(ark).bottom === '0px' ? ark.getBoundingClientRect().top : Infinity
    return r.top >= hode - 1 && r.bottom <= Math.min(bunn, arkTopp, innerHeight) + 1 && r.left >= venstre - 1 && r.right <= hoyre + 1
  })

test.describe('Hopp fra kritiske deler og «! forfalt» åpner panelet (testeksempel 01)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('300-003 Hjul i kritiske deler: panelet åpnes med Bestilling forsinket øverst, og Esc setter fokus på cellen', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await expect(panel(page)).toHaveCount(0)
    await page.locator('.kritisk-linje', { hasText: '300-003' }).click()
    await expect(panel(page)).toBeVisible()
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov, uke 1')
    await expect(panel(page).locator('.eksepsjonskort').first()).toContainText('Bestilling forsinket · uke 1')
    // Fokus står i tabellen (ikke i panelet), og delen er markert som etter et hopp i 2.10.
    expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 2 })
    await expect(page.locator('tbody.del-markert[data-del="300-003"]')).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(panel(page)).toHaveCount(0)
    expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 2 })
    await expect.poll(() => synligITabellen(page.locator(':focus'))).toBe(true)
  })

  test('«! 50 forfalt» for Hjul åpner panelet på samme måte', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await page.getByRole('button', { name: '50 forfalt: se eksepsjonen for 300-003 Hjul' }).first().click()
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov, uke 1')
    await expect(panel(page).locator('.eksepsjonskort').first()).toContainText('Bestilling forsinket · uke 1')
    expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 2 })
  })

  test('er panelet allerede åpent, bytter et hopp målet, og panelet blir stående', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-001', 'bruttobehov', 2).click()
    await expect(overskrift(page)).toHaveText('300-001 Sete – Bruttobehov, uke 2')
    await page.locator('.kritisk-linje', { hasText: '300-005' }).click()
    await expect(panel(page)).toHaveCount(1)
    await expect(overskrift(page)).toHaveText('300-005 Gassfjær – Nettobehov, uke 3')
    await expect(celle(page, '300-005', 'nettobehov', 3)).toHaveClass(/celle-valgt/)
  })

  test('et hopp åpner ikke panelet ved peking, og lukket panel står lukket før et hopp', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await page.locator('.kritisk-linje', { hasText: '300-003' }).hover()
    await expect(panel(page)).toHaveCount(0)
    await expect(hopplenke(page)).toHaveCount(0)
  })
})

test.describe('Hopp og valgt celle (O1)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('hopp til en celle oppdaterer valgt celle, og hopp til delens felt beholder det forrige valget', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-001', 'bruttobehov', 2).click()
    await expect(celle(page, '300-001', 'bruttobehov', 2)).toHaveClass(/celle-valgt/)
    // 300-005 Gassfjær: hoppet lander i Nettobehov uke 3 (en celle), som blir valgt.
    await page.locator('.kritisk-linje', { hasText: '300-005' }).click()
    await expect(celle(page, '300-005', 'nettobehov', 3)).toHaveClass(/celle-valgt/)
    await expect(page.locator('.celle-valgt')).toHaveCount(1)
    // 300-006 Stolfot (Ledetid): hoppet lander i delens felt, så valgt celle står uendret.
    await page.locator('.kritisk-linje', { hasText: '300-006' }).click()
    expect(await fokus(page)).toEqual({ del: '300-006', r: 0, k: 0 })
    await expect(overskrift(page)).toHaveText('300-006 Stolfot')
    await expect(celle(page, '300-005', 'nettobehov', 3)).toHaveClass(/celle-valgt/)
    await expect(page.locator('.celle-valgt')).toHaveCount(1)
  })
})

test.describe('Esc fra hele resultatsiden (V7)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('står fokus på en kontroll utenfor panelet, lukker Esc panelet og fokus blir der det var', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await page.locator('.kritisk-linje', { hasText: '300-003' }).click()
    await expect(panel(page)).toBeVisible()
    const filter = page.getByRole('checkbox', { name: 'Vis bare kritiske deler' })
    await filter.focus()
    await page.keyboard.press('Escape')
    await expect(panel(page)).toHaveCount(0)
    await expect(filter).toBeFocused()
    // Fra en linje i kritiske deler: panelet åpnes av hoppet, og Esc lukker det uten å flytte fokus dit tilbake.
    const linje = page.locator('.kritisk-linje', { hasText: '300-004' })
    await linje.click()
    await expect(panel(page)).toBeVisible()
    await linje.focus()
    await page.keyboard.press('Escape')
    await expect(panel(page)).toHaveCount(0)
    await expect(linje).toBeFocused()
  })

  test('fra tabellen, panelet og «Gå til forklaringen» går fokus tilbake til cellen som før', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await page.locator('.kritisk-linje', { hasText: '300-003' }).click()
    await page.getByRole('button', { name: 'Lukk' }).focus()
    await page.keyboard.press('Escape')
    await expect(panel(page)).toHaveCount(0)
    expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 2 })
  })

  test('Esc uten åpent panel gjør ingenting', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    const filter = page.getByRole('checkbox', { name: 'Vis bare kritiske deler' })
    await filter.focus()
    await page.keyboard.press('Escape')
    await expect(filter).toBeFocused()
    await expect(panel(page)).toHaveCount(0)
  })
})

test.describe('Linjen «Hjul har N eksepsjoner … → Vis»', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('en celle uten eksepsjon i en kritisk del: linjen står øverst, og «Vis» flytter målet, valgt celle og fokus', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'bruttobehov', 3).click()
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Bruttobehov, uke 3')
    await expect(panel(page).locator('.eksepsjonskort')).toHaveCount(0)
    await expect(andre(page)).toBeVisible()
    await expect(andre(page)).toContainText(/Hjul har 1 eksepsjon:\s*Bestilling forsinket, uke 1\s*→\s*Vis/)
    // Linjen står over lagene.
    const rekkefolge = await panel(page).evaluate((p) => {
      const linje = p.querySelector('.andre-eksepsjoner')!
      const svar = p.querySelector('.forklaring-svar')!
      return !!(linje.compareDocumentPosition(svar) & Node.DOCUMENT_POSITION_FOLLOWING)
    })
    expect(rekkefolge).toBe(true)

    await andre(page).getByRole('button', { name: /^Vis Bestilling forsinket, uke 1\. / }).click()
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Nettobehov, uke 1')
    await expect(celle(page, '300-003', 'nettobehov', 1)).toHaveClass(/celle-valgt/)
    expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 2 })
    // Cellen har nå selv eksepsjonen, så linjen er borte og kortet står der.
    await expect(andre(page)).toHaveCount(0)
    await expect(panel(page).locator('.eksepsjonskort')).toHaveCount(1)
  })

  test('bare celler får linjen (V3): radnavnet, delens felt og en del uten eksepsjon får den ikke', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await radnavn(page, '300-003', 'Bruttobehov').click()
    await expect(overskrift(page)).toHaveText('300-003 Hjul – Bruttobehov')
    await expect(andre(page)).toHaveCount(0)
    await del(page, '300-003').locator('.delfelt').click()
    await expect(overskrift(page)).toHaveText('300-003 Hjul')
    await expect(andre(page)).toHaveCount(0)
    // En del uten eksepsjon (300-001 Sete).
    await celle(page, '300-001', 'bruttobehov', 2).click()
    await expect(overskrift(page)).toHaveText('300-001 Sete – Bruttobehov, uke 2')
    await expect(andre(page)).toHaveCount(0)
  })

  test('Ledetid overskrider horisont står som «hele delen», og «Vis» flytter målet til delens felt', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-006', 'bruttobehov', 1).click()
    await expect(andre(page)).toContainText(/Stolfot har 1 eksepsjon:\s*Ledetid overskrider horisont, hele delen\s*→\s*Vis/)
    await andre(page).getByRole('button', { name: /^Vis Ledetid overskrider horisont, hele delen\. / }).click()
    await expect(overskrift(page)).toHaveText('300-006 Stolfot')
    expect(await fokus(page)).toEqual({ del: '300-006', r: 0, k: 0 })
    await expect(panel(page).locator('.eksepsjonskort')).toHaveCount(1)
  })
})

test.describe('Flere eksepsjoner i samme del (testeksempel 04)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('én «Vis» per eksepsjon, og hver flytter til sin celle', async ({ page }) => {
    await beregn(page, 'testeksempel-04.xlsx')
    // 300-028 Hodestøtte har flere eksepsjoner. Bruttobehovet i uke 1 har ingen selv, så linjen står der.
    await celle(page, '300-028', 'bruttobehov', 1).click()
    const innledning = await andre(page).locator('p').first().innerText()
    const antall = Number(/har (\d+) eksepsjoner:/.exec(innledning)?.[1])
    expect(antall).toBeGreaterThanOrEqual(2)
    const knapper = andre(page).getByRole('button', { name: /^Vis / })
    await expect(knapper).toHaveCount(antall)
    // Hver «Vis» har et eget tilgjengelig navn (V4), også de to Mottak forsinket i uke 2.
    const navn = await knapper.evaluateAll((e) => e.map((k) => k.getAttribute('aria-label')))
    expect(new Set(navn).size).toBe(antall)
    expect(navn.filter((n) => n?.startsWith('Vis Mottak forsinket, uke 2')).length).toBeGreaterThanOrEqual(2)
    // Er to navn like, står setningen synlig, så Kari kan skille dem.
    await expect(andre(page).locator('.andre-setning').first()).toBeVisible()
    await knapper.first().click()
    // Målet er en celle (eller delens felt), og panelet viser eksepsjonen først.
    await expect(panel(page).locator('.eksepsjonskort').first()).toContainText(navn[0]!.replace('Vis ', '').split(',')[0]!)
    expect((await fokus(page))?.del).toBe('300-028')
  })
})

test.describe('«Gå til forklaringen»', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('neste tabulatorstopp etter tabellen, synlig ved fokus, og Enter flytter fokus til overskriften', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await expect(hopplenke(page)).toHaveCount(0)
    await celle(page, '300-004', 'bruttobehov', 2).click()
    await page.keyboard.press('Tab')
    await expect(hopplenke(page)).toBeFocused()
    // Synlig, inne i vinduet og ikke bak kjøringslinjen eller det faste laget.
    const synlig = await hopplenke(page).evaluate((e) => {
      const r = e.getBoundingClientRect()
      const linje = document.querySelector('.kjoringslinje')!.getBoundingClientRect().bottom
      const midt = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
      return { storreEnNull: r.width > 2 && r.height > 2, iVinduet: r.top >= linje && r.bottom <= innerHeight, ikkeDekket: midt === e }
    })
    expect(synlig).toEqual({ storreEnNull: true, iVinduet: true, ikkeDekket: true })
    await page.keyboard.press('Enter')
    await expect(overskrift(page)).toBeFocused()
    // Esc fra overskriften lukker panelet.
    await page.keyboard.press('Escape')
    await expect(panel(page)).toHaveCount(0)
  })

  test('Esc på lenken lukker panelet og setter fokus på cellen, og lenken finnes ikke når panelet er lukket', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-004', 'bruttobehov', 2).click()
    await page.keyboard.press('Tab')
    await expect(hopplenke(page)).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(panel(page)).toHaveCount(0)
    await expect(hopplenke(page)).toHaveCount(0)
    expect(await fokus(page)).toEqual({ del: '300-004', r: 0, k: 3 })
  })

  test('tabulatorrekkefølgen følger EXPERIENCE.md: appmeny, kjøringslinje, seksjonsmeny, tallbokser, kritiske deler, bestillingsforslag, tabell, «Gå til forklaringen», panel', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await page.locator('.kritisk-linje', { hasText: '300-003' }).click()
    await expect(panel(page)).toBeVisible()
    // Starter i appmenyen, så nettleserens startpunkt for Tab ikke står igjen i tabellen etter hoppet.
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.getByRole('navigation', { name: 'Appmeny' }).getByRole('link').first().focus()
    const grupper: string[] = ['appmeny']
    for (let i = 0; i < 200; i++) {
      await page.keyboard.press('Tab')
      const gruppe = await page.evaluate(() => {
        const e = document.activeElement
        if (!e) return 'ingen'
        const finn = (velger: string) => e.closest(velger) !== null
        if (finn('.forklaringspanel')) return 'panel'
        if (e.matches('.forklaring-hopplenke')) return 'hopplenke'
        if (finn('.seksjonsmeny')) return 'seksjonsmeny'
        if (finn('.kjoringslinje')) return 'kjoringslinje'
        if (finn('.tallbokser')) return 'tallbokser'
        if (e.matches('summary')) return 'slik-leser-du'
        if (finn('.kritiske-deler')) return 'kritiske-deler'
        if (finn('.bestillingsforslag')) return 'bestillingsforslag'
        if (finn('.resultattabell')) return 'tabell'
        if (finn('nav[aria-label="Appmeny"]') || e.matches('.appmeny-visning')) return 'appmeny'
        return `annet:${e.tagName.toLowerCase()}.${e.className}`
      })
      if (grupper.at(-1) !== gruppe) grupper.push(gruppe)
      if (gruppe === 'panel') break
    }
    // Tab-rekkefølgen står i EXPERIENCE.md. «Slik leser du resultatet» (en `<details>`) står mellom tallboksene og kritiske deler.
    expect(grupper).toEqual([
      'appmeny',
      'kjoringslinje',
      'seksjonsmeny',
      'tallbokser',
      'slik-leser-du',
      'kritiske-deler',
      'bestillingsforslag',
      'tabell',
      'hopplenke',
      'panel',
    ])
  })
})

test.describe('«Gå til forklaringen» står øverst til venstre over tabellen ved fokus (V6, DESIGN.md)', () => {
  for (const [bredde, hoyde] of [
    [1366, 768],
    [1024, 768],
    [800, 700],
  ] as const) {
    test(`${bredde} px: lenken er synlig, over tabellen og ikke dekket, også med arket nederst`, async ({ page }) => {
      await page.setViewportSize({ width: bredde, height: hoyde })
      await beregn(page, 'testeksempel-01.xlsx')
      await celle(page, '300-004', 'bruttobehov', 2).click()
      await expect(panel(page)).toBeVisible()
      await page.keyboard.press('Tab')
      await expect(hopplenke(page)).toBeFocused()
      const mal = await hopplenke(page).evaluate((e) => {
        const r = e.getBoundingClientRect()
        const tabell = document.querySelector('.tabellomrade')!.getBoundingClientRect()
        const linje = document.querySelector('.kjoringslinje')!.getBoundingClientRect().bottom
        const ark = document.querySelector('.forklaringspanel')
        const arkTopp = ark && getComputedStyle(ark).bottom === '0px' ? ark.getBoundingClientRect().top : Infinity
        const midt = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
        return {
          storre: r.width > 2 && r.height > 2,
          overTabellen: r.bottom <= tabell.top + 1,
          tilVenstre: Math.abs(r.left - tabell.left) < 40,
          ikkeBakKjoringslinjen: r.top >= linje - 1,
          ikkeBakArket: r.bottom <= Math.min(innerHeight, arkTopp),
          ikkeDekket: midt === e,
        }
      })
      expect(mal).toEqual({
        storre: true,
        overTabellen: true,
        tilVenstre: true,
        ikkeBakKjoringslinjen: true,
        ikkeBakArket: true,
        ikkeDekket: true,
      })
      await page.keyboard.press('Enter')
      await expect(overskrift(page)).toBeFocused()
    })
  }
})

test.describe('Smale skjermer: hoppet åpner arket', () => {
  for (const bredde of [800, 1024]) {
    test(`${bredde} px: arket åpnes, og cellen med fokus og ukeoverskriften er synlige`, async ({ page }) => {
      await page.setViewportSize({ width: bredde, height: 768 })
      await beregn(page, 'testeksempel-01.xlsx')
      await page.locator('.kritisk-linje', { hasText: '300-005' }).click()
      await expect(panel(page)).toBeVisible()
      await expect(overskrift(page)).toHaveText('300-005 Gassfjær – Nettobehov, uke 3')
      await expect.poll(() => synligITabellen(page.locator(':focus'))).toBe(true)
      const hodeSynlig = await page.evaluate(() => {
        const th = document.querySelector('.tabellomrade thead th')!.getBoundingClientRect()
        return th.top >= document.querySelector('.kjoringslinje')!.getBoundingClientRect().bottom - 1
      })
      expect(hodeSynlig).toBe(true)
    })
  }
})

test.describe('Redusert bevegelse', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('et hopp åpner panelet uten å gli inn, og det blir ikke et ark (D1 i 3.2)', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await beregn(page, 'testeksempel-01.xlsx')
    await page.locator('.kritisk-linje', { hasText: '300-003' }).click()
    await expect(panel(page)).toHaveCSS('animation-name', 'none')
    await expect(panel(page)).not.toHaveCSS('bottom', '0px')
  })
})

test.describe('Store datamengder: ytelse-1000.xlsx (virtualisert tabell)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('hopp til siste kritiske del åpner panelet med fokus og markering, og «Vis» når en celle i samme del', async ({ page }) => {
    await beregn(page, 'ytelse-1000.xlsx')
    const linjer = page.locator('.kritisk-linje')
    const antall = await linjer.count()
    expect(antall).toBeGreaterThan(100)
    const siste = linjer.nth(antall - 1)
    await siste.scrollIntoViewIfNeeded()
    await siste.click()
    await expect(panel(page)).toBeVisible()
    const f = await fokus(page)
    expect(f).not.toBeNull()
    await expect(page.locator(`tbody.del-markert[data-del="${f!.del}"]`)).toHaveCount(1)
    await expect(overskrift(page)).toHaveText(new RegExp(`^${f!.del} `))
    await expect.poll(() => synligITabellen(page.locator(':focus'))).toBe(true)

    // En celle uten eksepsjon i samme (kritiske) del: linjen med «Vis», og «Vis» virker i den virtualiserte tabellen.
    await celle(page, f!.del!, 'bruttobehov', 1).click()
    await expect(andre(page)).toBeVisible()
    await andre(page).getByRole('button', { name: /^Vis / }).first().click()
    expect((await fokus(page))?.del).toBe(f!.del)
    await expect(panel(page).locator('.eksepsjonskort').first()).toBeVisible()
  })
})

test.describe('Alle kritiske deler og alle forfalte bestillinger i testeksempel 01–05 (O3)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  for (const nr of ['01', '02', '03', '04', '05']) {
    test(`testeksempel ${nr}: hver linje i kritiske deler og hver «! forfalt» åpner panelet på delen`, async ({ page }) => {
      test.setTimeout(120_000)
      await beregn(page, `testeksempel-${nr}.xlsx`)
      const linjer = page.locator('.kritisk-linje')
      const antall = await linjer.count()
      for (let i = 0; i < antall; i++) {
        const linje = linjer.nth(i)
        const varenummer = (await linje.locator('.kritisk-linje-varenummer').innerText()).trim()
        await linje.scrollIntoViewIfNeeded()
        await linje.click()
        await expect(panel(page), `${nr} ${varenummer}`).toBeVisible()
        await expect(overskrift(page), `${nr} ${varenummer}`).toHaveText(new RegExp(`^${varenummer} `))
        // Eksepsjonene står øverst (celle med eksepsjon eller delens felt), og fokus står i delen.
        await expect(panel(page).locator('.eksepsjonskort').first(), `${nr} ${varenummer}`).toBeVisible()
        expect((await fokus(page))?.del, `${nr} ${varenummer}`).toBe(varenummer)
        await page.keyboard.press('Escape')
        await expect(panel(page)).toHaveCount(0)
      }
      // Bare knappene i listen, ikke de usynlige i målerade (tfoot, aria-hidden), som bare er der for kolonnebreddene (#62).
      const forfalt = page.locator('.forslagtabell tbody .forfalt-knapp')
      const antallForfalt = await forfalt.count()
      for (let i = 0; i < antallForfalt; i++) {
        const knapp = forfalt.nth(i)
        const navn = (await knapp.getAttribute('aria-label')) ?? ''
        const varenummer = /for (\d{3}-\d{3}) /.exec(navn)?.[1]
        expect(varenummer, navn).toBeTruthy()
        await knapp.scrollIntoViewIfNeeded()
        await knapp.click()
        await expect(panel(page), navn).toBeVisible()
        await expect(overskrift(page), navn).toHaveText(new RegExp(`^${varenummer} `))
        await expect(panel(page).locator('.eksepsjonskort').first(), navn).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(panel(page)).toHaveCount(0)
      }
      test.info().annotations.push({ type: 'kritiske deler og forfalte bestillinger', description: `${antall} og ${antallForfalt}` })
      expect(antall).toBeGreaterThan(0)
    })
  }
})

test.describe('Hopp lander på cellen, ikke delens felt, og hele delen lyses opp (K2/V1, V2, Odas observasjon)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  // Delene har Ledetid overskrider horisont (hele delen, står først i listen) og en eksepsjon med celle.
  for (const [nr, varenummer] of [
    ['04', '300-022'],
    ['02', '300-005'],
  ] as const) {
    test(`${varenummer} i testeksempel ${nr}: hopp fra kritiske deler lander på cellen med eksepsjonen, med en valgt celle i delen fra før`, async ({ page }) => {
      await beregn(page, `testeksempel-${nr}.xlsx`)
      const cellen = del(page, varenummer).locator('td[data-rad]:has(.markor)').first()
      const rad = (await cellen.getAttribute('data-rad'))!
      const uke = Number(await cellen.getAttribute('data-uke'))
      // En valgt celle i samme del fra før (ikke cellen hoppet lander i).
      const gammel = celle(page, varenummer, rad === 'bruttobehov' ? 'planlagteMottak' : 'bruttobehov', 1)
      await gammel.click()
      await expect(gammel).toHaveClass(/celle-valgt/)
      const linje = page.locator('.kritisk-linje', { hasText: varenummer })
      // Kantfargen følger samme regel som hoppet: ikke lilla (Ledetid), men fargen til eksepsjonen hoppet lander på.
      await expect(linje).not.toHaveClass(/kant-eks-horisont/)
      await linje.click()
      // Fokus og valgt celle er cellen med eksepsjonen, og ikke delens felt. Det står bare én markering.
      await expect(panel(page)).toBeVisible()
      const f = await fokus(page)
      expect(f?.del).toBe(varenummer)
      expect(f?.k, 'ikke delens felt').toBeGreaterThanOrEqual(2)
      await expect(celle(page, varenummer, rad, uke)).toHaveClass(/celle-valgt/)
      await expect(page.locator('.celle-valgt')).toHaveCount(1)
      // Panelet viser cellens egen eksepsjon først, og Ledetid som «har også».
      await expect(panel(page).locator('.eksepsjonskort').first()).toBeVisible()
      await expect(andre(page)).toContainText(/har også \d+ (annen eksepsjon|andre eksepsjoner):/)
      await expect(andre(page)).toContainText('Ledetid overskrider horisont, hele delen')
      // «har også» står under cellens egne eksepsjonskort (eksepsjonen først, Carmen).
      const under = await panel(page).evaluate((p) => {
        const kort = p.querySelector('.eksepsjonskort-liste')
        const annet = p.querySelector('.andre-eksepsjoner')
        return !!kort && !!annet && !!(kort.compareDocumentPosition(annet) & Node.DOCUMENT_POSITION_FOLLOWING)
      })
      expect(under).toBe(true)
      // Hele delen lyses opp, ikke bare delens felt: en vanlig celle i delen har animasjonen.
      await expect(del(page, varenummer)).toHaveClass(/del-markert/)
      await expect(celle(page, varenummer, 'bruttobehov', 3)).toHaveCSS('animation-name', 'del-markert')
      await expect(del(page, varenummer).locator('.delfelt')).toHaveCSS('animation-name', 'del-markert')
    })

    test(`${varenummer} i testeksempel ${nr}: «! forfalt» lander på samme sted som kritiske deler, uten dobbel markering`, async ({ page }) => {
      await beregn(page, `testeksempel-${nr}.xlsx`)
      const forfalt = page.getByRole('button', { name: new RegExp(`forfalt: se eksepsjonen for ${varenummer} `) }).first()
      if ((await forfalt.count()) === 0) {
        // Delen har ikke noe forfalt bestillingsforslag i dette testeksempelet. Da er det ingen knapp å teste.
        test.info().annotations.push({ type: 'ingen forfalt-knapp', description: `${varenummer} i ${nr}` })
        return
      }
      await celle(page, varenummer, 'bruttobehov', 1).click()
      await forfalt.scrollIntoViewIfNeeded()
      await forfalt.click()
      await expect(panel(page)).toBeVisible()
      const f = await fokus(page)
      expect(f?.del).toBe(varenummer)
      expect(f?.k).toBeGreaterThanOrEqual(2)
      await expect(page.locator('.celle-valgt')).toHaveCount(1)
      await expect(del(page, varenummer)).toHaveClass(/del-markert/)
    })
  }

  test('en del som bare har Ledetid (300-006 Stolfot): hoppet lander i delens felt, og en gammel valgt celle i delen fjernes', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-006', 'bruttobehov', 1).click()
    await expect(page.locator('.celle-valgt')).toHaveCount(1)
    await page.locator('.kritisk-linje', { hasText: '300-006' }).click()
    expect(await fokus(page)).toEqual({ del: '300-006', r: 0, k: 0 })
    // Bare delens felt står markert, ikke en gammel celle (to markeringer samtidig forvirret Oda).
    await expect(page.locator('.celle-valgt')).toHaveCount(0)
    await expect(del(page, '300-006')).toHaveClass(/del-markert/)
  })
})

test.describe('«Vis» i «har også» og fokus på overskriften (Carmen, #57)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('«Vis» for Ledetid (hele delen) fjerner en gammel valgt celle i samme del, så det ikke står to markeringer', async ({ page }) => {
    await beregn(page, 'testeksempel-04.xlsx')
    await page.locator('.kritisk-linje', { hasText: '300-022' }).click()
    await expect(page.locator('.celle-valgt')).toHaveCount(1)
    await andre(page).getByRole('button', { name: /Ledetid/ }).click()
    expect(await fokus(page)).toEqual(expect.objectContaining({ del: '300-022', k: 0 }))
    await expect(page.locator('.celle-valgt')).toHaveCount(0)
  })

  test('«Gå til forklaringen» setter fokus på panelets overskrift, og fokusringen synes', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-004', 'bruttobehov', 2).click()
    await page.keyboard.press('Tab')
    await expect(hopplenke(page)).toBeFocused()
    await page.keyboard.press('Enter')
    const overskrift = panel(page).locator('h3').first()
    await expect(overskrift).toBeFocused()
    await expect(overskrift).not.toHaveCSS('outline-style', 'none')
  })
})

test.describe('Funnene fra NVDA-testen (Story 3.4)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('funn 1: delens felt har lager, sikkerhetslager og ledetid i navnet', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    await celle(page, '300-003', 'bruttobehov', 1).click()
    // Uke 1 → radnavnet → delens felt.
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')
    const felt = del(page, '300-003').locator('[data-k="0"]')
    await expect(felt).toBeFocused()
    await expect(felt).toHaveAttribute(
      'aria-label',
      '300-003 Hjul, Komponent (Kjøpes inn), lagerbeholdning 80, sikkerhetslager 30, ledetid 1 uke, Kritisk del',
    )
  })

  test('funn 2: Esc i tabellen lukker panelet og kunngjør «Forklaringen er lukket.», også andre gang', async ({ page }) => {
    await beregn(page, 'testeksempel-01.xlsx')
    const status = page.locator('[role="status"]').first()
    for (let gang = 0; gang < 2; gang++) {
      await celle(page, '300-003', 'nettobehov', 1).click()
      await expect(panel(page)).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(panel(page)).toHaveCount(0)
      expect(await fokus(page)).toEqual({ del: '300-003', r: 3, k: 2 })
      await expect(status).toHaveText('Forklaringen er lukket.')
    }
  })
})
