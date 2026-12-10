// Seksjonen Bestillingsforslag (Story 2.11, FR-17, UX-DR18, UX-DR19): modellen for ukefilteret og HTML-en med
// eksempeldata fra testeksempel 01 (de fem første linjene i arket Bestillingsforslag i fasit 01).
// Filteret, klikk og hopp testes i nettleseren (e2e/bestillingsforslag.spec.ts, venter på Story 2.5).

import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { Kjorer } from '../../src/app/kjoring.ts'
import { startTilstand, Tilstandskontekst } from '../../src/app/tilstand-handlinger.ts'
import type { Bestillingsforslag as Forslag, Kjoring, Resultat as ResultatData } from '../../src/domene/typer.ts'
import { resultat as tekster } from '../../src/tekster/nb.ts'
import { Resultat } from '../../src/ui/resultat/Resultat.tsx'
import {
  antallPerUke,
  BUFFER_RADER,
  filtrerUke,
  KANDIDATER,
  maalerader,
  type Forslagstekster,
  synligeRader,
  VIRTUALISER_OVER,
} from '../../src/ui/resultat/forslag-modell.ts'
import { KJORING_TABELL, RESULTAT_TABELL } from './resultattabell-eksempel.ts'

const KJORER: Kjorer = { kjor: () => Promise.resolve({ type: 'OPPTATT' }), pagar: () => false }

function tegn(resultat: ResultatData = RESULTAT_TABELL): string {
  const kjoring: Kjoring = { ...KJORING_TABELL, resultat }
  const verdi = { tilstand: { ...startTilstand, kjoring }, send: () => {}, kjorer: KJORER }
  return renderToStaticMarkup(createElement(Tilstandskontekst, { value: verdi }, createElement(Resultat)))
}

/** HTML-en til seksjonen Bestillingsforslag. */
function seksjon(html: string): string {
  return /<section class="resultat-seksjon" aria-labelledby="seksjon-bestillingsforslag">[\s\S]*?<\/section>/.exec(html)?.[0] ?? ''
}

function tekst(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

const forslag = (varenummer: string, uke: number, mengde = 10, forfalt = 0): Forslag => ({
  varenummer,
  beskrivelse: varenummer,
  frigivelsesuke: uke,
  mengde,
  forfaltMengde: forfalt,
  art: 'INNKJOP',
})

describe('forslag-modell (UX-DR19)', () => {
  const alle = [forslag('A', 1), forslag('B', 1), forslag('C', 3), forslag('D', 3), forslag('E', 3), forslag('F', 10)]

  it('teller forslag per frigivelsesuke, med lengde H', () => {
    expect(antallPerUke(alle, 10)).toEqual([2, 0, 3, 0, 0, 0, 0, 0, 0, 1])
    expect(antallPerUke([], 8)).toEqual([0, 0, 0, 0, 0, 0, 0, 0])
  })

  it('en uke utenfor horisonten telles ikke', () => {
    expect(antallPerUke([forslag('A', 0), forslag('B', 11)], 10).every((n) => n === 0)).toBe(true)
  })

  it('filtrerer på én uke og beholder rekkefølgen, og null gir alle', () => {
    expect(filtrerUke(alle, 3).map((f) => f.varenummer)).toEqual(['C', 'D', 'E'])
    expect(filtrerUke(alle, null)).toHaveLength(6)
    expect(filtrerUke(alle, 6)).toEqual([])
  })

  it('filteret endrer ikke listen det filtrerer fra', () => {
    const kopi = [...alle]
    filtrerUke(alle, 3)
    expect(alle).toEqual(kopi)
  })
})

describe('Bestillingsforslag: listen (FR-17, UX-DR18)', () => {
  const html = tegn()
  const del = seksjon(html)
  // Bare radene i <tbody>. Målerade i <tfoot> (avvik A17) testes for seg.
  const rader = [...(/<tbody>[\s\S]*?<\/tbody>/.exec(del)?.[0] ?? '').matchAll(/<tr[^>]*>(?:(?!<\/tr>)[\s\S])*<td[\s\S]*?<\/tr>/g)].map((m) => m[0])

  it('har h2 «Bestillingsforslag» og hjelpeteksten over listen', () => {
    expect(del).toContain('<h2 id="seksjon-bestillingsforslag" tabindex="-1">Bestillingsforslag</h2>')
    const hjelp = 'Frigivelsesuke er uka du må sende bestillingen eller starte produksjonen. Varene kommer når ledetiden er gått. Forfalt betyr at noe av mengden skulle vært bestilt før uke 1.'
    expect(tekst(del)).toContain(hjelp)
    expect(del.indexOf(hjelp)).toBeLessThan(del.indexOf('<table'))
  })

  it('er én tabell i et område med egen rulling, som er en navngitt region og et tabulatorstopp', () => {
    expect(del.match(/<table/g)).toHaveLength(1)
    expect(del).toMatch(/<div class="forslagomrade" role="region" aria-label="Liste over bestillingsforslag" tabindex="0">/)
  })

  it('har kolonnene Frigivelsesuke, Varenummer, Beskrivelse, Mengde, «Innkjøp eller produksjonsordre» og Forfalt', () => {
    const hode = /<thead>[\s\S]*?<\/thead>/.exec(del)?.[0] ?? ''
    expect([...hode.matchAll(/<th[^>]*>([^<]*)<\/th>/g)].map((m) => m[1])).toEqual([
      'Frigivelsesuke',
      'Varenummer',
      'Beskrivelse',
      'Mengde',
      'Innkjøp eller produksjonsordre',
      'Forfalt',
    ])
  })

  it('har én linje per forslag i rekkefølgen i Resultat (frigivelsesuke, så stykklisterekkefølge)', () => {
    expect(rader).toHaveLength(5)
    expect(rader.map((r) => /forslag-varenummer">([^<]+)</.exec(r)?.[1])).toEqual([
      '100-002',
      '300-003',
      '300-004',
      '300-007',
      '300-008',
    ])
  })

  it('radene i uke 1 har accent-soft, og andre uker har ikke', () => {
    expect(rader.every((r) => r.includes('class="forslag-uke1"'))).toBe(true)
    const uke2 = tegn({ ...RESULTAT_TABELL, bestillingsforslag: [forslag('300-002', 2, 25)] })
    expect(seksjon(uke2)).not.toContain('forslag-uke1')
  })

  it('viser Innkjøp eller Produksjonsordre som merkelapp, og mengden i fet skrift med tusenskille', () => {
    expect(rader[0]).toContain('<span class="art-merke">Produksjonsordre</span>')
    expect(rader[1]).toContain('<span class="art-merke">Innkjøp</span>')
    expect(rader[1]).toContain('<td class="forslag-tall forslag-mengde">175</td>')
    const stort = tegn({ ...RESULTAT_TABELL, bestillingsforslag: [forslag('300-003', 1, 1500)] })
    expect(seksjon(stort)).toContain('forslag-mengde">1 500</td>')
  })

  it('en kritisk del har symbolet for eksepsjonen ved beskrivelsen, og en del uten eksepsjon har det ikke', () => {
    expect(rader[1]).toMatch(/Hjul<span class="markor eks-kritisk" role="img" aria-label="Bestilling forsinket, uke 1">!<\/span>/)
    expect(rader[2]).toContain('aria-label="Bruk av sikkerhetslager, uke 1"')
    expect(rader[3]).not.toContain('markor')
  })
})

describe('Bestillingsforslag: forfalt mengde (FR-17, FR-10)', () => {
  const del = seksjon(tegn())
  // Bare radene i <tbody>. Målerade i <tfoot> (avvik A17) testes for seg.
  const rader = [...(/<tbody>[\s\S]*?<\/tbody>/.exec(del)?.[0] ?? '').matchAll(/<tr[^>]*>(?:(?!<\/tr>)[\s\S])*<td[\s\S]*?<\/tr>/g)].map((m) => m[0])

  it('et forslag med forfalt mengde har knappen «! 50 forfalt» med tilgjengelig navn, og symbolet er skjult for skjermleseren', () => {
    expect(rader[1]).toContain(
      '<button type="button" class="forfalt-knapp" aria-label="50 forfalt: se eksepsjonen for 300-003 Hjul"><span aria-hidden="true">! </span>50 forfalt</button>',
    )
    expect(tekst(rader[1] ?? '')).toContain('! 50 forfalt')
  })

  it('bare forslag med forfalt mengde har knappen, og det er ingen knapper andre steder på raden', () => {
    expect(rader.join('').match(/<button type="button" class="forfalt-knapp"/g)).toHaveLength(2)
    expect(rader[0]).not.toContain('<button')
    expect(rader[3]).not.toContain('<button')
    expect(rader[1]!.match(/<button/g)).toHaveLength(1)
  })
})

describe('Bestillingsforslag: ukefilteret (UX-DR19)', () => {
  const del = seksjon(tegn())
  const filter = /<div class="ukefilter"[\s\S]*?<\/div>/.exec(del)?.[0] ?? ''

  it('har «Alle uker» først og så «Uke 1» til «Uke H», hver med antall', () => {
    const knapper = [...filter.matchAll(/<button[^>]*>([\s\S]*?)<\/button>/g)].map((m) => tekst(m[1] ?? ''))
    expect(knapper).toEqual([
      'Alle uker 5',
      'Uke 1 5',
      'Uke 2 0',
      'Uke 3 0',
      'Uke 4 0',
      'Uke 5 0',
      'Uke 6 0',
      'Uke 7 0',
      'Uke 8 0',
      'Uke 9 0',
      'Uke 10 0',
    ])
    expect(filter).toContain('role="group" aria-label="Filter på frigivelsesuke"')
  })

  it('«Alle uker» er valgt når resultatet åpnes, og ingen andre', () => {
    expect(filter.match(/aria-pressed="true"/g)).toHaveLength(1)
    expect(filter).toMatch(/aria-pressed="true" aria-label="Alle uker, 5 forslag"/)
    expect(filter).toContain('aria-label="Uke 1, 5 forslag"')
  })

  it('uten valgt uke står ingen linje om hvor mange som vises', () => {
    expect(del).not.toContain('Viser ')
    expect(del).not.toContain('Vis alle uker')
  })

  it('har ingen egen statusregion: ukebyttet kunngjøres i appens ene region (Accessibility Floor)', () => {
    expect(del).not.toContain('role="status"')
  })

  it('kunngjøringen har uken først, så to uker med like mange forslag ikke gir samme tekst', () => {
    const k = tekster.bestillingsforslag.kunngjoring
    expect(k(3, 6, 59)).toBe('Uke 3: viser 6 av 59 forslag')
    expect(k(4, 6, 59)).toBe('Uke 4: viser 6 av 59 forslag')
    expect(k(8, 0, 59)).toBe('Uke 8: ingen bestillingsforslag')
    expect(k(null, 59, 59)).toBe('Alle uker: viser alle 59 forslag')
  })

  it('antallene viser totalen og følger frigivelsesukene', () => {
    const resultat = {
      ...RESULTAT_TABELL,
      bestillingsforslag: [forslag('A', 1), forslag('B', 2), forslag('C', 2), forslag('D', 4)],
    }
    const f = /<div class="ukefilter"[\s\S]*?<\/div>/.exec(seksjon(tegn(resultat)))?.[0] ?? ''
    expect(f).toContain('aria-label="Alle uker, 4 forslag"')
    expect(f).toContain('aria-label="Uke 2, 2 forslag"')
    expect(f).toContain('aria-label="Uke 3, 0 forslag"')
  })

  it('filteret endrer ikke tallboksene', () => {
    const html = tegn()
    expect(tekst(html)).toContain('5 Bestillingsforslag i alt')
  })
})

describe('synligeRader: bare radene i området og en buffer tegnes (NFR-5)', () => {
  const RAD = 33
  const HOYDE = 360

  it('under grensen tegnes alle rader, og høyden og rulleposisjonen spiller ingen rolle', () => {
    expect(synligeRader(VIRTUALISER_OVER, 0, HOYDE, RAD)).toEqual({ fra: 0, til: VIRTUALISER_OVER })
    expect(synligeRader(59, 1000, HOYDE, RAD)).toEqual({ fra: 0, til: 59 })
  })

  it('øverst tegnes området og bufferen under, og ikke noe over', () => {
    const { fra, til } = synligeRader(5406, 0, HOYDE, RAD)
    expect(fra).toBe(0)
    expect(til).toBe(Math.ceil(HOYDE / RAD) + BUFFER_RADER)
  })

  it('midt i listen tegnes området med buffer på begge sider, og begge ender står igjen som tomme rader', () => {
    const topp = 1000 * RAD
    const { fra, til } = synligeRader(5406, topp, HOYDE, RAD)
    expect(fra).toBe(1000 - BUFFER_RADER)
    expect(til).toBe(Math.ceil((topp + HOYDE) / RAD) + BUFFER_RADER)
    expect(til - fra).toBeLessThan(50)
  })

  it('nederst stopper de tegnede radene ved siste rad, også ved en rulleposisjon forbi enden', () => {
    const antall = 5406
    expect(synligeRader(antall, antall * RAD, HOYDE, RAD).til).toBe(antall)
    expect(synligeRader(antall, antall * RAD * 2, HOYDE, RAD).til).toBe(antall)
  })

  it('en negativ rulleposisjon (som Safari kan gi) og en radhøyde på 0 gir en gyldig avgrensning', () => {
    expect(synligeRader(5406, -50, HOYDE, RAD).fra).toBe(0)
    expect(synligeRader(5406, 0, HOYDE, 0)).toEqual({ fra: 0, til: 5406 })
  })

  it('hele listen er innenfor grensen for testeksempel 01 (59 rader), så den tegnes helt', () => {
    expect(59).toBeLessThanOrEqual(VIRTUALISER_OVER)
  })
})

describe('Bestillingsforslag: en kjøring uten forslag', () => {
  const html = tegn({ ...RESULTAT_TABELL, bestillingsforslag: [] })
  const del = seksjon(html)

  it('står bare «Kjøringen gir ingen bestillingsforslag.», og ukefilteret og listen er skjult', () => {
    expect(tekst(del)).toBe('Bestillingsforslag Kjøringen gir ingen bestillingsforslag.')
    expect(del).not.toContain('ukefilter')
    expect(del).not.toContain('<table')
  })

  it('overskriften finnes fortsatt, så seksjonsmenyen har et mål', () => {
    expect(del).toContain('id="seksjon-bestillingsforslag"')
  })
})

describe('maalerader: de bredeste forslagene blant alle, så kolonnene står stille (avvik A17 i kontrolltesten av Epic 2)', () => {
  const TEKSTER: Forslagstekster = { forfalt: (mengde) => `${mengde} forfalt`, tall: String }
  const med = (f: Forslag, endring: Partial<Forslag>): Forslag => ({ ...f, ...endring })

  it('tar med det bredeste forslaget i hver kolonne, også fra uker filteret skjuler, i listens rekkefølge og uten doble', () => {
    const alle = [
      forslag('A', 1, 5),
      med(forslag('300-00001', 2, 5), { beskrivelse: 'B' }),
      forslag('C', 3, 12345),
      med(forslag('D', 12, 5), { art: 'PRODUKSJONSORDRE' }),
      forslag('E', 4, 5, 1000),
    ]
    const valgt = maalerader(alle, new Map(), TEKSTER).map((f) => f.varenummer)
    // Uke 12 (to sifre og produksjonsordre), langt varenummer, stor mengde og forfalt er med. Innkjøp er med via den første.
    expect(valgt).toEqual(expect.arrayContaining(['300-00001', 'C', 'D', 'E', 'A']))
    expect(new Set(valgt).size).toBe(valgt.length)
    expect(valgt).toEqual(alle.map((f) => f.varenummer).filter((v) => valgt.includes(v)))
  })

  it('markørene teller med i beskrivelsen, så en kort beskrivelse med tre markører kan være bredere enn en lang uten', () => {
    const lange = Array.from({ length: KANDIDATER }, (_, i) => med(forslag(`L${i}`, 1), { beskrivelse: 'Lengre navn' }))
    const kort = med(forslag('K', 1), { beskrivelse: 'Hjul' })
    expect(maalerader([...lange, kort], new Map([['K', 3]]), TEKSTER).map((f) => f.varenummer)).toContain('K')
    expect(maalerader([...lange, kort], new Map(), TEKSTER).map((f) => f.varenummer)).not.toContain('K')
  })

  it('er tom uten forslag, og tar ikke med forslag uten forfalt mengde bare for kolonnen Forfalt', () => {
    expect(maalerader([], new Map(), TEKSTER)).toEqual([])
    // De fem lengste beskrivelsene står sist. Uten forfalt mengde skal ingen av de første tas med for kolonnen Forfalt.
    const ulike = Array.from({ length: 20 }, (_, i) => med(forslag(`V${String(i).padStart(2, '0')}`, 1, 5), { beskrivelse: 'x'.repeat(i + 1) }))
    const valgt = maalerader(ulike, new Map(), TEKSTER).map((f) => f.varenummer)
    expect(valgt).toEqual(['V00', 'V15', 'V16', 'V17', 'V18', 'V19'])
  })

  it('målerade står i en skjult <tfoot>, med samme celler som radene, og knappen i dem kan ikke få fokus', () => {
    const del = seksjon(tegn())
    const fot = /<tfoot class="forslag-maal" aria-hidden="true">([\s\S]*?)<\/tfoot>/.exec(del)?.[1] ?? ''
    expect(fot).not.toBe('')
    expect([...fot.matchAll(/<tr>/g)].length).toBeGreaterThan(0)
    for (const rad of fot.match(/<tr>[\s\S]*?<\/tr>/g) ?? []) expect([...rad.matchAll(/<td/g)]).toHaveLength(6)
    expect(fot).toContain('tabindex="-1"')
    // Radene i listen er uendret: knappen der kan få fokus.
    const kropp = /<tbody>([\s\S]*?)<\/tbody>/.exec(del)?.[1] ?? ''
    expect(kropp).not.toContain('tabindex="-1"')
  })
})
