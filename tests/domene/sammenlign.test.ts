// Reglene i før/etter-sammenligningen (Story 4.2, AD-11, FR-20), med små utdrag. Fasittesten står i tests/fasit/sammenligning.test.ts.

import { describe, expect, it } from 'vitest'
import { sammenlign } from '../../src/domene/sammenlign.ts'
import type { LagretKjoring } from '../../src/domene/typer.ts'
import { SAMMENLIGNING_NY_DEL } from './typer-eksempler.ts'

const DELER = [
  { varenummer: '100-002', beskrivelse: 'Kontorstol Basic' },
  { varenummer: '300-003', beskrivelse: 'Hjul' },
  { varenummer: '300-004', beskrivelse: 'Armlene' },
]

function utdrag(endring: Partial<LagretKjoring> = {}): LagretKjoring {
  return {
    schemaVersjon: 1,
    ferdigprodukt: { varenummer: '100-002', beskrivelse: 'Kontorstol Basic' },
    tidspunkt: '2026-12-03T07:31:00.000Z',
    deler: DELER,
    bestillingsforslag: [
      { varenummer: '300-003', frigivelsesuke: 1, mengde: 130 },
      { varenummer: '300-004', frigivelsesuke: 2, mengde: 60 },
    ],
    eksepsjoner: [{ varenummer: '300-003', uke: 1, kode: 'BESTILLING_FORSINKET' }],
    ...endring,
  }
}

describe('sammenlign (AD-11)', () => {
  it('like utdrag gir ingen linjer, også med et annet tidspunkt', () => {
    expect(sammenlign(utdrag(), utdrag({ tidspunkt: '2026-12-03T08:04:00.000Z' })).linjer).toEqual([])
  })

  it('samme varenummer og uke med ny mengde er ENDRET_MENGDE', () => {
    const ny = utdrag({ bestillingsforslag: [{ varenummer: '300-003', frigivelsesuke: 1, mengde: 205 }, { varenummer: '300-004', frigivelsesuke: 2, mengde: 60 }] })
    expect(sammenlign(utdrag(), ny).linjer).toEqual([
      { gruppe: 'BESTILLINGSFORSLAG', endring: 'ENDRET_MENGDE', varenummer: '300-003', uke: 1, mengdeFor: 130, mengdeEtter: 205 },
    ])
  })

  it('et forslag som har flyttet uke, gir FJERNET i den gamle uken og NY i den nye, rett etter hverandre', () => {
    const ny = utdrag({ bestillingsforslag: [{ varenummer: '300-003', frigivelsesuke: 1, mengde: 130 }, { varenummer: '300-004', frigivelsesuke: 3, mengde: 60 }] })
    expect(sammenlign(utdrag(), ny).linjer).toEqual([
      { gruppe: 'BESTILLINGSFORSLAG', endring: 'FJERNET', varenummer: '300-004', uke: 2, mengdeFor: 60 },
      { gruppe: 'BESTILLINGSFORSLAG', endring: 'NY', varenummer: '300-004', uke: 3, mengdeEtter: 60 },
    ])
  })

  it('en eksepsjon kjennes igjen på varenummer, uke og type: ny type i samme uke er BORTE og NY', () => {
    const ny = utdrag({ eksepsjoner: [{ varenummer: '300-003', uke: 1, kode: 'BRUK_AV_SIKKERHETSLAGER' }] })
    // Samme del og uke: typene i rekkefølgen i EKSEPSJONSKODER (Bestilling forsinket før Bruk av sikkerhetslager).
    expect(sammenlign(utdrag(), ny).linjer).toEqual([
      { gruppe: 'EKSEPSJON', endring: 'BORTE', varenummer: '300-003', uke: 1, kode: 'BESTILLING_FORSINKET' },
      { gruppe: 'EKSEPSJON', endring: 'NY', varenummer: '300-003', uke: 1, kode: 'BRUK_AV_SIKKERHETSLAGER' },
    ])
  })

  it('«hele delen» (uke null) kommer før uke 1 i samme del', () => {
    const ny = utdrag({
      eksepsjoner: [
        { varenummer: '300-003', uke: 1, kode: 'BESTILLING_FORSINKET' },
        { varenummer: '300-003', uke: 2, kode: 'MOTTAK_FORSINKET' },
        { varenummer: '300-003', uke: null, kode: 'LEDETID_OVERSKRIDER_HORISONT' },
      ],
    })
    expect(sammenlign(utdrag(), ny).linjer.map((l) => (l.gruppe === 'EKSEPSJON' ? l.uke : 'x'))).toEqual([null, 2])
  })

  it('en del som er lagt til i stykklisten, gir en egen linje (som eksemplet i typer-eksempler)', () => {
    const ny = utdrag({ deler: [...DELER, { varenummer: '300-009', beskrivelse: 'Nakkestøtte' }] })
    expect(sammenlign(utdrag(), ny)).toEqual(SAMMENLIGNING_NY_DEL)
  })

  it('en del som er fjernet, gir FJERNET, og forslagene for den står etter delene i den nye stykklisten', () => {
    const forrige = utdrag({
      deler: [...DELER, { varenummer: '300-009', beskrivelse: 'Nakkestøtte' }],
      bestillingsforslag: [
        { varenummer: '300-009', frigivelsesuke: 1, mengde: 5 },
        { varenummer: '300-003', frigivelsesuke: 1, mengde: 130 },
        { varenummer: '300-004', frigivelsesuke: 2, mengde: 60 },
      ],
    })
    const ny = utdrag({ bestillingsforslag: [{ varenummer: '300-003', frigivelsesuke: 1, mengde: 140 }, { varenummer: '300-004', frigivelsesuke: 2, mengde: 60 }] })
    expect(sammenlign(forrige, ny).linjer).toEqual([
      { gruppe: 'BESTILLINGSFORSLAG', endring: 'ENDRET_MENGDE', varenummer: '300-003', uke: 1, mengdeFor: 130, mengdeEtter: 140 },
      { gruppe: 'BESTILLINGSFORSLAG', endring: 'FJERNET', varenummer: '300-009', uke: 1, mengdeFor: 5 },
      { gruppe: 'DEL', endring: 'FJERNET', varenummer: '300-009', beskrivelse: 'Nakkestøtte' },
    ])
  })

  it('gruppene kommer i rekkefølgen Bestillingsforslag, Eksepsjoner, Deler', () => {
    const ny = utdrag({
      deler: [...DELER, { varenummer: '300-009', beskrivelse: 'Nakkestøtte' }],
      bestillingsforslag: [{ varenummer: '300-003', frigivelsesuke: 1, mengde: 131 }, { varenummer: '300-004', frigivelsesuke: 2, mengde: 60 }],
      eksepsjoner: [],
    })
    expect(sammenlign(utdrag(), ny).linjer.map((l) => l.gruppe)).toEqual(['BESTILLINGSFORSLAG', 'EKSEPSJON', 'DEL'])
  })
})
