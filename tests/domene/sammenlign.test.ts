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
  it('like utdrag gir ingen linjer, også med et annet tidspunkt, og forrigeTidspunkt er tidspunktet for den forrige', () => {
    const forrige = utdrag()
    const svar = sammenlign(forrige, utdrag({ tidspunkt: '2026-12-03T08:04:00.000Z' }))
    expect(svar.linjer).toEqual([])
    expect(svar.forrigeTidspunkt).toBe(forrige.tidspunkt)
    expect(svar.forrigeTidspunkt).not.toBe('2026-12-03T08:04:00.000Z')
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
    // Forrige kjøring har ingen eksepsjoner, så alle tre er nye, også den i uke 1.
    const ny = utdrag({
      eksepsjoner: [
        { varenummer: '300-003', uke: 1, kode: 'BESTILLING_FORSINKET' },
        { varenummer: '300-003', uke: 2, kode: 'MOTTAK_FORSINKET' },
        { varenummer: '300-003', uke: null, kode: 'LEDETID_OVERSKRIDER_HORISONT' },
      ],
    })
    const linjer = sammenlign(utdrag({ eksepsjoner: [] }), ny).linjer
    expect(linjer.map((l) => (l.gruppe === 'EKSEPSJON' ? l.uke : 'x'))).toEqual([null, 1, 2])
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

describe('rekkefølgen følger den nye stykklisten, og fjernede deler står sist (S1, S2, S4)', () => {
  // Forrige: A, B (fjernes), C. Ny: C, A, D (ny). Plassene blir C, A, D, B.
  const forrige = utdrag({
    deler: [
      { varenummer: 'A', beskrivelse: 'Del A' },
      { varenummer: 'B', beskrivelse: 'Del B' },
      { varenummer: 'C', beskrivelse: 'Del C' },
    ],
    bestillingsforslag: [
      { varenummer: 'A', frigivelsesuke: 1, mengde: 10 },
      { varenummer: 'B', frigivelsesuke: 1, mengde: 5 },
      { varenummer: 'C', frigivelsesuke: 1, mengde: 7 },
    ],
    eksepsjoner: [
      { varenummer: 'B', uke: 1, kode: 'BESTILLING_FORSINKET' },
      { varenummer: 'A', uke: 2, kode: 'MOTTAK_FORSINKET' },
    ],
  })
  const ny = utdrag({
    deler: [
      { varenummer: 'C', beskrivelse: 'Del C' },
      { varenummer: 'A', beskrivelse: 'Del A' },
      { varenummer: 'D', beskrivelse: 'Del D' },
    ],
    bestillingsforslag: [
      { varenummer: 'A', frigivelsesuke: 1, mengde: 11 },
      { varenummer: 'C', frigivelsesuke: 1, mengde: 8 },
      { varenummer: 'D', frigivelsesuke: 2, mengde: 3 },
    ],
    eksepsjoner: [
      { varenummer: 'D', uke: 2, kode: 'BESTILLING_FORSINKET' },
      { varenummer: 'C', uke: 1, kode: 'MOTTAK_FORSINKET' },
    ],
  })
  const linjer = sammenlign(forrige, ny).linjer

  it('forslagene: C og A i den nye rekkefølgen, så den nye delen D, og den fjernede delen B sist', () => {
    expect(linjer.filter((l) => l.gruppe === 'BESTILLINGSFORSLAG').map((l) => `${l.endring} ${l.varenummer}`)).toEqual([
      'ENDRET_MENGDE C',
      'ENDRET_MENGDE A',
      'NY D',
      'FJERNET B',
    ])
  })

  it('eksepsjonene: en eksepsjon på den fjernede delen står sist i gruppen', () => {
    expect(linjer.filter((l) => l.gruppe === 'EKSEPSJON').map((l) => `${l.endring} ${l.varenummer}`)).toEqual([
      'NY C',
      'BORTE A',
      'NY D',
      'BORTE B',
    ])
  })

  it('delene: den nye delen D, så den fjernede delen B', () => {
    expect(linjer.filter((l) => l.gruppe === 'DEL').map((l) => `${l.endring} ${l.varenummer}`)).toEqual(['NY D', 'FJERNET B'])
  })
})

describe('samme nøkkel to ganger i ett utdrag: den siste gjelder, uten feil (S3)', () => {
  const HJUL = (mengde: number) => ({ varenummer: '300-003', frigivelsesuke: 1, mengde })
  const ARMLENE = { varenummer: '300-004', frigivelsesuke: 2, mengde: 60 }

  it('to forslag for samme del og uke i det nye utdraget: én linje, med mengden fra det siste', () => {
    const ny = utdrag({ bestillingsforslag: [HJUL(100), ARMLENE, HJUL(205)] })
    expect(sammenlign(utdrag(), ny).linjer).toEqual([
      { gruppe: 'BESTILLINGSFORSLAG', endring: 'ENDRET_MENGDE', varenummer: '300-003', uke: 1, mengdeFor: 130, mengdeEtter: 205 },
    ])
  })

  it('to forslag for samme del og uke i det forrige utdraget: det siste sammenlignes', () => {
    const forrige = utdrag({ bestillingsforslag: [HJUL(999), ARMLENE, HJUL(130)] })
    expect(sammenlign(forrige, utdrag()).linjer).toEqual([])
  })

  it('samme eksepsjon to ganger gir én linje', () => {
    const e = { varenummer: '300-004', uke: 2, kode: 'BRUK_AV_SIKKERHETSLAGER' } as const
    const ny = utdrag({ eksepsjoner: [...utdrag().eksepsjoner, e, e] })
    expect(sammenlign(utdrag(), ny).linjer).toEqual([{ gruppe: 'EKSEPSJON', endring: 'NY', varenummer: '300-004', uke: 2, kode: 'BRUK_AV_SIKKERHETSLAGER' }])
  })
})
