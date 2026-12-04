// Fasittesten for eksporten til Excel (Story 4.5, FR-22, FR-23, AD-15, AD-16): kjøringen for testeksempel 01 eksporteres,
// fila leses tilbake med de samme tolkerne som fasitene, og tallene må være identiske med fasiten. Eksporten etter 02 og så
// 03 må ha et ark Sammenligning med de samme linjene som fasit 03.

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { beregnBestillingsplan } from '../../src/domene/beregn.ts'
import { leggTilEksepsjoner } from '../../src/domene/eksepsjoner.ts'
import { sammenlign } from '../../src/domene/sammenlign.ts'
import { byggStruktur } from '../../src/domene/struktur.ts'
import type { Kjoring, Resultat, Sammenligning } from '../../src/domene/typer.ts'
import { lagUtdrag } from '../../src/domene/utdrag.ts'
import { valider } from '../../src/domene/valider.ts'
import { filnavnFor, lagArk, lagEksport } from '../../src/excel/eksport.ts'
import { eksepsjoner as eksepsjonstekster, formaterTidspunkt } from '../../src/tekster/nb.ts'
import { les } from '../../src/excel/les.ts'
import {
  lesArbeidsbokRader,
  lesFasit,
  lesFasitEksepsjoner,
  lesFasitSammenligning,
  testeksempelSti,
  tolkBestillingsforslag,
  tolkFasitEksepsjoner,
  tolkFasittabell,
  tolkSammenligningslinjer,
} from '../hjelpere/fasit-leser.ts'

function kjoring(nr: string, tidspunkt = '2026-12-03T08:04:00.000Z'): Kjoring {
  const filnavn = `testeksempel-${nr}.xlsx`
  const lest = les(readFileSync(testeksempelSti(nr)), filnavn)
  if (!lest.ok) throw new Error(`${filnavn}: ${lest.feil.kode}`)
  const validert = valider(lest.verdi)
  if (!validert.ok) throw new Error(`${filnavn}: valideringsfeil`)
  const inndata = validert.verdi
  const resultat: Resultat = leggTilEksepsjoner(beregnBestillingsplan(inndata, byggStruktur(inndata.stykkliste)), inndata.planlagteMottak, inndata.horisont)
  const ferdigprodukt = inndata.stykkliste[0]!
  return {
    valg: 'BESTILLINGSPLAN',
    filnavn,
    tidspunkt,
    ferdigprodukt: { varenummer: ferdigprodukt.varenummer, beskrivelse: ferdigprodukt.beskrivelse },
    horisont: inndata.horisont,
    resultat,
    kapasitet: null,
    sammenligning: null,
    lagring: 'LAGRET',
  }
}

/** Kjøringen for `ny` sammenlignet med kjøringen for `forrige`, som appen gjør (AD-12 steg 4). */
function medSammenligning(forrige: Kjoring, ny: Kjoring): Kjoring {
  const utdrag = (k: Kjoring) => lagUtdrag({ ferdigprodukt: k.ferdigprodukt, tidspunkt: k.tidspunkt, resultat: k.resultat! })
  return { ...ny, sammenligning: sammenlign(utdrag(forrige), utdrag(ny)) }
}

const K01 = kjoring('01')
const FIL01 = lesArbeidsbokRader(lagEksport(K01))
const ark = (bok: Map<string, unknown[][]>, navn: string): unknown[][] => {
  const rader = bok.get(navn)
  if (rader === undefined) throw new Error(`arket ${navn} mangler`)
  return rader
}

describe('eksporten for testeksempel 01 (FR-22)', () => {
  it('har arkene Om kjøringen, Resultattabell, Bestillingsforslag og Eksepsjoner, og ikke Sammenligning', () => {
    expect([...FIL01.keys()]).toEqual(['Om kjøringen', 'Resultattabell', 'Bestillingsforslag', 'Eksepsjoner'])
  })

  it('resultattabellen er identisk med arket Fasittabell i fasiten, med tall som tall', () => {
    const fasit = lesFasit('01')
    const eksportert = tolkFasittabell('eksport', ark(FIL01, 'Resultattabell'))
    expect(eksportert.horisont).toBe(fasit.horisont)
    expect(eksportert.deler).toEqual(fasit.deler)
    expect(eksportert.tabell).toEqual(fasit.tabell)
    expect(ark(FIL01, 'Resultattabell')[1]!.slice(2).every((v) => typeof v === 'number')).toBe(true)
  })

  it('bestillingsforslagene er identiske med fasiten', () => {
    expect(tolkBestillingsforslag('eksport', ark(FIL01, 'Bestillingsforslag'))).toEqual(lesFasit('01').bestillingsforslag)
  })

  it('eksepsjonene er de samme som i fasiten, med meldingene fra tekster/nb.ts', () => {
    expect(tolkFasitEksepsjoner('eksport', ark(FIL01, 'Eksepsjoner'))).toEqual(lesFasitEksepsjoner('01'))
    const hjul = ark(FIL01, 'Eksepsjoner').find((r) => r[0] === '300-003')!
    expect(String(hjul[3])).toMatch(/^Lager.* blir/)
  })

  it('Om kjøringen har ferdigproduktet, horisonten og tidspunktet', () => {
    const om = ark(FIL01, 'Om kjøringen')
    expect(om).toContainEqual(['Ferdigprodukt', 'Kontorstol Basic'])
    expect(om).toContainEqual(['Varenummer', '100-002'])
    expect(om).toContainEqual(['Horisont (uker)', 10])
    expect(om.some((r) => r[0] === 'Kjørt')).toBe(true)
  })

  it('filnavnet er «COSI-MRP ‹beskrivelse› ‹ÅÅÅÅ-MM-DD›.xlsx», og / og : i beskrivelsen blir bindestrek', () => {
    expect(filnavnFor(K01)).toBe('COSI-MRP Kontorstol Basic 2026-12-03.xlsx')
    const rar = { ...K01, ferdigprodukt: { varenummer: '100-009', beskrivelse: 'Stol 1/2: Pro' } }
    expect(filnavnFor(rar)).toBe('COSI-MRP Stol 1-2- Pro 2026-12-03.xlsx')
  })
})

describe('arket Sammenligning (FR-23)', () => {
  it('eksporten etter 02 og så 03 har linjene fra fasit 03', () => {
    const k = medSammenligning(kjoring('02', '2026-12-03T06:31:00.000Z'), kjoring('03'))
    const bok = lesArbeidsbokRader(lagEksport(k))
    expect([...bok.keys()]).toContain('Sammenligning')
    expect(tolkSammenligningslinjer('eksport', ark(bok, 'Sammenligning'))).toEqual(lesFasitSammenligning('03').get('02→03'))
  })

  it('arket er med også når det ikke er noen endringer', () => {
    const k = medSammenligning(kjoring('01', '2026-12-03T06:31:00.000Z'), K01)
    const rader = ark(lesArbeidsbokRader(lagEksport(k)), 'Sammenligning')
    expect(tolkSammenligningslinjer('eksport', rader)).toEqual([])
    expect(String(rader[1]![0])).toMatch(/^Ingen endringer i bestillingsforslag/)
  })
})

/** Radene i arket Sammenligning, rett fra `lagArk`, så også Del-radene og kolonnen Melding kan sjekkes. */
function sammenligningsrader(k: Kjoring): unknown[][] {
  const funnet = lagArk(k).find(([navn]) => navn === 'Sammenligning')
  if (funnet === undefined) throw new Error('arket Sammenligning mangler')
  return funnet[1]
}

describe('arket Sammenligning, rad for rad (FR-23)', () => {
  const FORRIGE = '2026-12-03T06:31:00.000Z'
  const K02_03 = medSammenligning(kjoring('02', FORRIGE), kjoring('03'))

  it('tittelen er «Før/etter-sammenligning: ‹forrige› → ‹ny›», uten krav-ID, og overskriften står under', () => {
    const rader = sammenligningsrader(K02_03)
    expect(rader[0]).toEqual([`Før/etter-sammenligning: ${formaterTidspunkt(FORRIGE)} → ${formaterTidspunkt(K02_03.tidspunkt)}`])
    expect(rader[2]).toEqual(['Hva', 'Endring', 'Varenummer', 'Uke', 'Før', 'Etter', 'Melding'])
  })

  it('Melding: «Melding:»-teksten for en ny eksepsjon, typenavnet for en som er borte, og tom for et forslag', () => {
    const rader = sammenligningsrader(K02_03).slice(3)
    const nye = rader.filter((r) => r[0] === 'Eksepsjon' && r[1] === 'Ny')
    expect(nye.length).toBeGreaterThan(0)
    for (const r of nye) {
      const e = K02_03.resultat!.eksepsjoner.find(
        (x) => x.varenummer === r[2] && (x.uke ?? '–') === r[3] && eksepsjonstekster.typenavn[x.kode] === r[5],
      )!
      expect(r[6]).toBe(eksepsjonstekster.melding(e).melding)
      expect(r[6]).not.toBe('')
    }
    for (const r of rader.filter((r) => r[0] === 'Eksepsjon' && r[1] === 'Borte')) expect(r[6]).toBe(r[4])
    for (const r of rader.filter((r) => r[0] === 'Bestillingsforslag')) expect(r[6]).toBe('')
  })

  it('Del: beskrivelsen står i Etter for Ny og i Før for Fjernet, uten uke og melding', () => {
    const s: Sammenligning = {
      forrigeTidspunkt: FORRIGE,
      linjer: [
        { gruppe: 'DEL', endring: 'NY', varenummer: '300-009', beskrivelse: 'Nakkestøtte' },
        { gruppe: 'DEL', endring: 'FJERNET', varenummer: '300-099', beskrivelse: 'Gammel del' },
      ],
    }
    const rader = sammenligningsrader({ ...K01, sammenligning: s })
    expect(rader.slice(3)).toEqual([
      ['Del', 'Ny', '300-009', null, null, 'Nakkestøtte', ''],
      ['Del', 'Fjernet', '300-099', null, 'Gammel del', null, ''],
    ])
  })
})
