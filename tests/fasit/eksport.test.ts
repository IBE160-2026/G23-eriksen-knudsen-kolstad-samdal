// Fasittesten for eksporten til Excel (Story 4.5, FR-22, FR-23, AD-15, AD-16): kjøringen for testeksempel 01 eksporteres,
// fila leses tilbake med de samme tolkerne som fasitene, og tallene må være identiske med fasiten. Eksporten etter 02 og så
// 03 må ha et ark Sammenligning med de samme linjene som fasit 03.

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { beregnBestillingsplan } from '../../src/domene/beregn.ts'
import { leggTilEksepsjoner } from '../../src/domene/eksepsjoner.ts'
import { sammenlign } from '../../src/domene/sammenlign.ts'
import { byggStruktur } from '../../src/domene/struktur.ts'
import type { Kjoring, Resultat } from '../../src/domene/typer.ts'
import { lagUtdrag } from '../../src/domene/utdrag.ts'
import { valider } from '../../src/domene/valider.ts'
import { filnavnFor, lagEksport } from '../../src/excel/eksport.ts'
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

  it('filnavnet er «COSI-MRP ‹beskrivelse› ‹ÅÅÅÅ-MM-DD›.xlsx»', () => {
    expect(filnavnFor(K01)).toMatch(/^COSI-MRP Kontorstol Basic \d{4}-\d{2}-\d{2}\.xlsx$/)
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
