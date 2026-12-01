// Ytelse med 1000 stykklisterader (Story 2.8, NFR-5, AD-14): under 3 sekunder fra Beregn til synlig resultattabell.
//
// Filen `testdata/ytelse-1000.xlsx` lages med `uv run --with openpyxl python lag_testdata.py testdata --ytelse`:
// 1000 rader, tre nivåer, felles deler og 12 uker.
//
// - Lesing og validering i worker-en måles med den ekte worker-en i bygget, tre ganger (tid i worker-en, uten tegning).
// - Hele veien fra Beregn til synlig tabell måles tre ganger gjennom appen. Budsjettet i NFR-5 er 3 sekunder totalt.
//   Med 651 deler er resultattabellen virtualisert (GitHub #51, tiltak 2 i UX-DR35): bare delene i rulleområdet tegnes.
// - Virtualiseringen prøves med den samme filen: få deler i DOM-en, rulling til bunnen, Ctrl+End, Tab tilbake til samme
//   celle og hopp fra kritiske deler til en del langt nede.
//
// Tidene logges som merknader på testen. Målingene på en bærbar PC står i PR-en og i arkitektur kap. 12.

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Page } from '@playwright/test'
import { expect, test } from './csp-vakt.ts'

const YTELSESFIL = join(import.meta.dirname, '..', 'testdata', 'ytelse-1000.xlsx')
const BUDSJETT_MS = 3000

/** Adressen til worker-filen, slik appens skript peker på den (Vite legger den i /assets/). */
async function workerAdresse(page: Page): Promise<string> {
  const adresse = await page.evaluate(async () => {
    const skript = [...document.scripts].map((s) => s.src).find((s) => /\/assets\/index-[^/]*\.js$/.test(s))
    if (!skript) return null
    const kode = await (await fetch(skript)).text()
    return /assets\/beregning\.worker-[\w-]+\.js/.exec(kode)?.[0] ?? null
  })
  expect(adresse, 'appens skript peker på en worker-fil i /assets/').not.toBeNull()
  return `/${adresse}`
}

/** Sender filen til en ny worker og gir svartypen og tiden i worker-en (fra melding til svar) i millisekunder. */
async function tidIWorker(page: Page, adresse: string, bytes: number[]): Promise<{ type: string; ms: number }> {
  return page.evaluate(
    async ({ adresse, bytes }) => {
      const innhold = new Uint8Array(bytes).buffer
      const worker = new Worker(adresse, { type: 'module' })
      try {
        return await new Promise<{ type: string; ms: number }>((lever, avvis) => {
          const tidsgrense = setTimeout(() => avvis(new Error('worker-en svarte ikke innen 20 sekunder')), 20_000)
          const start = performance.now()
          worker.onmessage = (hendelse) => {
            clearTimeout(tidsgrense)
            lever({ type: (hendelse.data as { type: string }).type, ms: Math.round(performance.now() - start) })
          }
          worker.onerror = (hendelse) => {
            clearTimeout(tidsgrense)
            avvis(new Error(`worker-feil: ${hendelse.message}`))
          }
          worker.postMessage({ innhold, filnavn: 'ytelse-1000.xlsx', valg: 'BESTILLINGSPLAN' }, [innhold])
        })
      } finally {
        worker.terminate()
      }
    },
    { adresse, bytes },
  )
}

test('ytelse-1000.xlsx er gyldig og leses, valideres og beregnes i worker-en på under 3 sekunder, tre ganger', async ({ page }, testInfo) => {
  await page.goto('/')
  const adresse = await workerAdresse(page)
  const bytes = Array.from(readFileSync(YTELSESFIL))
  const tider: number[] = []
  for (let i = 0; i < 3; i++) {
    const svar = await tidIWorker(page, adresse, bytes)
    expect(svar.type, 'ytelsesfilen skal valideres uten feil').toBe('GYLDIG')
    tider.push(svar.ms)
  }
  testInfo.annotations.push({ type: 'lesing, validering og beregning (ms)', description: tider.join(', ') })
  for (const ms of tider) expect(ms).toBeLessThan(BUDSJETT_MS)
})

test.describe('Fra Beregn til synlig resultattabell', () => {
  test('tre målinger av ytelse-1000.xlsx er under 3 sekunder (NFR-5)', async ({ page }, testInfo) => {
    const tider: number[] = []
    for (let i = 0; i < 3; i++) {
      await page.goto('/#/ny-kjoring')
      const dialog = page.waitForEvent('filechooser')
      await page.getByRole('button', { name: 'Velg fil' }).click()
      await (await dialog).setFiles(YTELSESFIL)
      const start = Date.now()
      await page.getByRole('button', { name: 'Beregn' }).click()
      await page.locator('table.resultattabell-tabell tbody.del').first().waitFor({ state: 'visible', timeout: 15_000 })
      // Tegningen er ferdig når nettleseren har malt siden.
      await page.evaluate(() => new Promise((lever) => requestAnimationFrame(() => requestAnimationFrame(lever))))
      tider.push(Date.now() - start)
    }
    testInfo.annotations.push({ type: 'Beregn til synlig tabell (ms)', description: tider.join(', ') })
    for (const ms of tider) expect(ms).toBeLessThan(BUDSJETT_MS)
  })
})

/** Cellen med fokus i rutenettet: del, kolonne og `aria-rowindex` til raden. */
const fokus = (page: Page) =>
  page.evaluate(() => {
    const celle = document.activeElement?.closest<HTMLElement>('[data-k]')
    if (!celle) return null
    return {
      del: celle.closest<HTMLElement>('tbody')?.dataset.del,
      r: Number(celle.dataset.r),
      k: Number(celle.dataset.k),
      radindeks: Number(celle.closest('tr')?.getAttribute('aria-rowindex')),
    }
  })

test.describe('Virtualisert resultattabell med ytelse-1000.xlsx (GitHub #51)', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('få deler i DOM-en, og rulling, Ctrl+End, Tab, filter og hopp når alle delene', async ({ page }, testInfo) => {
    await page.goto('/#/ny-kjoring')
    const dialog = page.waitForEvent('filechooser')
    await page.getByRole('button', { name: 'Velg fil' }).click()
    await (await dialog).setFiles(YTELSESFIL)
    await page.getByRole('button', { name: 'Beregn' }).click()
    const tabell = page.locator('table.resultattabell-tabell')
    const omraade = page.locator('.tabellomrade')
    await tabell.locator('tbody.del').first().waitFor({ state: 'visible', timeout: 15_000 })

    // Bare delene i rulleområdet og en buffer er tegnet.
    expect(await tabell.locator('tbody.del').count()).toBeLessThan(40)
    const radantall = Number(await tabell.getAttribute('aria-rowcount'))
    expect(radantall).toBeGreaterThan(1 + 6 * 100)
    const sisteRad = tabell.locator(`tr[aria-rowindex="${radantall}"]`)

    // Rulling til bunnen viser siste del. Delhøydene måles etter tegning, så bunnen kan flytte seg litt første gang.
    // Tabellen står nederst på Resultat, så siden rulles først til den.
    await omraade.scrollIntoViewIfNeeded()
    await expect(async () => {
      await omraade.evaluate((element) => {
        element.scrollTop = element.scrollHeight
      })
      await expect(sisteRad).toBeInViewport({ timeout: 1000 })
    }).toPass({ timeout: 10_000 })
    expect(await tabell.locator('tbody.del').count()).toBeLessThan(40)

    // Tilbake til toppen og fokus i første del.
    await omraade.evaluate((element) => {
      element.scrollTop = 0
    })
    await tabell.locator('tbody.del').first().locator('td[data-r="0"][data-k="2"]').click()
    const forste = await fokus(page)
    expect(forste).toMatchObject({ r: 0, k: 2, radindeks: 2 })
    expect(forste?.del).toBeDefined()
    const andre = await tabell.locator('tbody.del').nth(1).getAttribute('data-del')
    expect(andre).not.toBeNull()

    // Kari ruller delen ut av området med musen og trykker Tab inn i tabellen igjen: samme celle får fokus.
    await omraade.evaluate((element) => {
      element.scrollTop = element.scrollHeight / 2
    })
    // Vent til vinduet har flyttet seg: den andre delen er tatt ut, men delen med tabulatorstoppet står.
    await expect(tabell.locator(`tbody.del[data-del="${andre}"]`)).toHaveCount(0)
    await expect(tabell.locator(`tbody.del[data-del="${forste?.del}"]`)).toHaveCount(1)
    await page.getByRole('checkbox', { name: 'Vis bare kritiske deler' }).focus()
    await page.keyboard.press('Tab')
    expect(await fokus(page)).toEqual(forste)

    // Ctrl+End: siste uke i siste rad i siste del, og cellen er synlig.
    await page.keyboard.press('Control+End')
    await expect.poll(async () => (await fokus(page))?.radindeks).toBe(radantall)
    expect((await fokus(page))?.k).toBe(13)
    await expect(page.locator(':focus')).toBeInViewport()

    // Hopp fra kritiske deler til den siste kritiske delen: delen tegnes, får fokus og markering.
    await omraade.evaluate((element) => {
      element.scrollTop = 0
    })
    const linje = page.locator('.kritisk-linje').last()
    const varenummer = (await linje.locator('.kritisk-linje-varenummer').textContent())?.trim()
    await linje.click()
    await expect.poll(async () => (await fokus(page))?.del).toBe(varenummer)
    await expect(tabell.locator(`tbody.del-markert[data-del="${varenummer}"]`)).toHaveCount(1)
    await expect(page.locator(':focus')).toBeInViewport()
    expect(await tabell.locator('tbody.del').count()).toBeLessThan(40)

    // «Vis bare kritiske deler»: virtualisert over de synlige delene bare når de er flere enn 100.
    const kritiske = await page.locator('.kritisk-linje').count()
    testInfo.annotations.push({ type: 'kritiske deler', description: String(kritiske) })
    await page.getByRole('checkbox', { name: 'Vis bare kritiske deler' }).check()
    await expect(tabell.locator('tbody.del').first()).toBeVisible()
    expect(kritiske).toBeGreaterThan(100)
    await expect(tabell).toHaveAttribute('aria-rowcount', String(1 + 6 * kritiske))
    expect(await tabell.locator('tbody.del').count()).toBeLessThan(40)
    await page.getByRole('checkbox', { name: 'Vis bare kritiske deler' }).uncheck()
    await expect(tabell).toHaveAttribute('aria-rowcount', String(radantall))
  })

  // Carmens funn i PR #54: ukekolonnene endret bredde (60–92 px) når andre deler ble tegnet, så cellen med fokus i siste uke
  // kunne havne delvis utenfor høyre kant etter PageUp (2 av 40). Kolonnebreddene skal være faste, og cellen helt synlig.
  test('PageUp med fokus i siste uke: faste ukekolonner, og cellen med fokus er helt synlig hver gang', async ({ page }) => {
    await page.goto('/#/ny-kjoring')
    const dialog = page.waitForEvent('filechooser')
    await page.getByRole('button', { name: 'Velg fil' }).click()
    await (await dialog).setFiles(YTELSESFIL)
    await page.getByRole('button', { name: 'Beregn' }).click()
    const tabell = page.locator('table.resultattabell-tabell')
    await tabell.locator('tbody.del').first().waitFor({ state: 'visible', timeout: 15_000 })
    await page.locator('.tabellomrade').scrollIntoViewIfNeeded()

    const bredder = () =>
      tabell.locator('thead th[scope="col"]').evaluateAll((th) => th.map((celle) => Math.round(celle.getBoundingClientRect().width)))
    // Hvor langt cellen med fokus stikker utenfor den synlige delen av området (0 når den er helt synlig), i px.
    const utenfor = () =>
      page.evaluate(() => {
        const celle = document.activeElement as HTMLElement | null
        const omraade = document.querySelector<HTMLElement>('.tabellomrade')
        if (!celle || !omraade) return Number.POSITIVE_INFINITY
        const r = omraade.getBoundingClientRect()
        const c = celle.getBoundingClientRect()
        const venstre = r.left + (omraade.querySelector('.tabellhjorne')?.getBoundingClientRect().width ?? 0)
        const hoyre = r.left + omraade.clientLeft + omraade.clientWidth
        const topp = r.top + (omraade.querySelector('thead')?.getBoundingClientRect().height ?? 0)
        const bunn = r.top + omraade.clientTop + omraade.clientHeight
        return Math.max(0, venstre - c.left, c.right - hoyre, topp - c.top, c.bottom - bunn)
      })
    // Vent to bilder, så vinduet har flyttet seg og layouten er ferdig etter rullingen.
    const toBilder = () => page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))))

    const forBredder = await bredder()
    await tabell.locator('tbody.del').first().locator('td[data-r="0"][data-k="2"]').click()
    await page.keyboard.press('Control+End')
    await expect.poll(async () => (await fokus(page))?.k).toBe(13)
    await toBilder()
    expect(await utenfor()).toBeLessThanOrEqual(0.5)

    for (let i = 0; i < 40; i++) {
      await page.keyboard.press('PageUp')
      await toBilder()
      expect((await fokus(page))?.k, `PageUp nr. ${i + 1}`).toBe(13)
      expect(await utenfor(), `PageUp nr. ${i + 1}`).toBeLessThanOrEqual(0.5)
      expect(await bredder(), `PageUp nr. ${i + 1}`).toEqual(forBredder)
    }
  })
})
