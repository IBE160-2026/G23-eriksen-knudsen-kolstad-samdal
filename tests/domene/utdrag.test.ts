// Utdraget av en kjøring som lagres i nettleseren (Story 4.1, AD-10, NFR-10). Kjøres samme vei som appen for testeksempel 01:
// les → valider → byggStruktur → beregnBestillingsplan → leggTilEksepsjoner → lagUtdrag.

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { beregnBestillingsplan } from '../../src/domene/beregn.ts'
import { leggTilEksepsjoner } from '../../src/domene/eksepsjoner.ts'
import { byggStruktur } from '../../src/domene/struktur.ts'
import type { Resultat } from '../../src/domene/typer.ts'
import { lagUtdrag } from '../../src/domene/utdrag.ts'
import { valider } from '../../src/domene/valider.ts'
import { les } from '../../src/excel/les.ts'
import { testeksempelSti } from '../hjelpere/fasit-leser.ts'
import { LAGRET_KJORING_01, RESULTAT_01 } from './typer-eksempler.ts'

function beregn(nr: string): Resultat {
  const filnavn = `testeksempel-${nr}.xlsx`
  const lest = les(readFileSync(testeksempelSti(nr)), filnavn)
  if (!lest.ok) throw new Error(`${filnavn}: ${lest.feil.kode}`)
  const validert = valider(lest.verdi)
  if (!validert.ok) throw new Error(`${filnavn}: valideringsfeil`)
  const inndata = validert.verdi
  return leggTilEksepsjoner(beregnBestillingsplan(inndata, byggStruktur(inndata.stykkliste)), inndata.planlagteMottak, inndata.horisont)
}

const FERDIGPRODUKT = { varenummer: '100-002', beskrivelse: 'Kontorstol Basic' }
const TIDSPUNKT = '2026-12-03T08:04:00.000Z'

describe('lagUtdrag for testeksempel 01 (AD-10)', () => {
  const resultat = beregn('01')
  const utdrag = lagUtdrag({ ferdigprodukt: FERDIGPRODUKT, tidspunkt: TIDSPUNKT, resultat })

  it('har schemaVersjon 1, ferdigproduktet og tidspunktet', () => {
    expect(utdrag.schemaVersjon).toBe(1)
    expect(utdrag.ferdigprodukt).toEqual(FERDIGPRODUKT)
    expect(utdrag.tidspunkt).toBe(TIDSPUNKT)
  })

  it('har delene i rekkefølgen fra resultatet, med varenummer og beskrivelse (arket Materiell i fasit 01)', () => {
    expect(utdrag.deler).toEqual(resultat.deler.map(({ del }) => ({ varenummer: del.varenummer, beskrivelse: del.beskrivelse })))
    expect(utdrag.deler).toEqual(LAGRET_KJORING_01.deler)
  })

  it('har alle 59 bestillingsforslag med bare varenummer, frigivelsesuke og mengde', () => {
    expect(utdrag.bestillingsforslag).toHaveLength(59)
    for (const f of utdrag.bestillingsforslag) expect(Object.keys(f).sort()).toEqual(['frigivelsesuke', 'mengde', 'varenummer'])
    expect(utdrag.bestillingsforslag[1]).toEqual({ varenummer: '300-003', frigivelsesuke: 1, mengde: 175 })
  })

  it('har eksepsjonene med bare varenummer, uke og kode', () => {
    expect(utdrag.eksepsjoner).toHaveLength(resultat.eksepsjoner.length)
    for (const e of utdrag.eksepsjoner) expect(Object.keys(e).sort()).toEqual(['kode', 'uke', 'varenummer'])
    expect(utdrag.eksepsjoner).toContainEqual({ varenummer: '300-003', uke: 1, kode: 'BESTILLING_FORSINKET' })
    expect(utdrag.eksepsjoner).toContainEqual({ varenummer: '300-006', uke: null, kode: 'LEDETID_OVERSKRIDER_HORISONT' })
  })

  it('har bare nøklene fra AD-10, og ikke noe annet (NFR-10)', () => {
    expect(Object.keys(utdrag).sort()).toEqual(['bestillingsforslag', 'deler', 'eksepsjoner', 'ferdigprodukt', 'schemaVersjon', 'tidspunkt'])
    expect(Object.keys(utdrag.ferdigprodukt).sort()).toEqual(['beskrivelse', 'varenummer'])
    for (const d of utdrag.deler) expect(Object.keys(d).sort()).toEqual(['beskrivelse', 'varenummer'])
  })

  it('har ikke filnavnet, meldingstekst eller tall fra resultattabellen (NFR-10)', () => {
    const json = JSON.stringify(utdrag)
    expect(json).not.toContain('xlsx')
    expect(json).not.toContain('melding')
    expect(json).not.toContain('bruttobehov')
    expect(json).not.toContain('forventetLagerbeholdning')
    expect(json).not.toContain('forfaltMengde')
  })
})

describe('lagUtdrag for eksemplet i typer-eksempler', () => {
  it('gir samme forslag og eksepsjoner som LAGRET_KJORING_01', () => {
    const utdrag = lagUtdrag({ ferdigprodukt: FERDIGPRODUKT, tidspunkt: LAGRET_KJORING_01.tidspunkt, resultat: RESULTAT_01 })
    expect(utdrag.bestillingsforslag).toEqual(LAGRET_KJORING_01.bestillingsforslag)
    expect(utdrag.eksepsjoner).toEqual(LAGRET_KJORING_01.eksepsjoner)
  })
})
