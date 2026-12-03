// Fasittesten for før/etter-sammenligningen (Story 4.2, FR-20, SM-5, AD-11): testeksempel 02 og 03 kjøres samme vei som
// appen (les → valider → byggStruktur → beregnBestillingsplan → leggTilEksepsjoner), gjøres om til utdrag og sammenlignes
// begge veier. Linjene og rekkefølgen må være de samme som i arket Sammenligning i testeksempel-03-fasit.xlsx.

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { beregnBestillingsplan } from '../../src/domene/beregn.ts'
import { leggTilEksepsjoner } from '../../src/domene/eksepsjoner.ts'
import { sammenlign } from '../../src/domene/sammenlign.ts'
import { byggStruktur } from '../../src/domene/struktur.ts'
import type { LagretKjoring, Resultat } from '../../src/domene/typer.ts'
import { valider } from '../../src/domene/valider.ts'
import { les } from '../../src/excel/les.ts'
import { SAMMENLIGNING_02_TIL_03, SAMMENLIGNING_03_TIL_02 } from '../domene/typer-eksempler.ts'
import { lesFasitSammenligning, testeksempelSti, tolkFasitSammenligning } from '../hjelpere/fasit-leser.ts'

function beregn(nr: string): Resultat {
  const filnavn = `testeksempel-${nr}.xlsx`
  const lest = les(readFileSync(testeksempelSti(nr)), filnavn)
  if (!lest.ok) throw new Error(`${filnavn}: ${lest.feil.kode}`)
  const validert = valider(lest.verdi)
  if (!validert.ok) throw new Error(`${filnavn}: valideringsfeil`)
  const inndata = validert.verdi
  return leggTilEksepsjoner(beregnBestillingsplan(inndata, byggStruktur(inndata.stykkliste)), inndata.planlagteMottak, inndata.horisont)
}

/**
 * Utdraget av en kjøring, med samme innhold som `lagUtdrag` i Story 4.1 (AD-10). Det står her så 4.2 kan bygges og
 * testes uten 4.1. Når begge er flettet, kan testen bruke `lagUtdrag`.
 */
function utdrag(resultat: Resultat): LagretKjoring {
  return {
    schemaVersjon: 1,
    ferdigprodukt: { varenummer: '100-001', beskrivelse: 'Kontorstol Pro' },
    tidspunkt: '2026-12-03T08:00:00.000Z',
    deler: resultat.deler.map(({ del }) => ({ varenummer: del.varenummer, beskrivelse: del.beskrivelse })),
    bestillingsforslag: resultat.bestillingsforslag.map(({ varenummer, frigivelsesuke, mengde }) => ({ varenummer, frigivelsesuke, mengde })),
    eksepsjoner: resultat.eksepsjoner.map(({ varenummer, uke, kode }) => ({ varenummer, uke, kode })),
  }
}

const U02 = utdrag(beregn('02'))
const U03 = utdrag(beregn('03'))
const FASIT = lesFasitSammenligning('03')

describe('arket Sammenligning i fasit 03', () => {
  it('har begge retningene, og de er like eksemplene i typer-eksempler', () => {
    expect([...FASIT.keys()]).toEqual(['02→03', '03→02'])
    expect(FASIT.get('02→03')).toEqual(SAMMENLIGNING_02_TIL_03.linjer)
    expect(FASIT.get('03→02')).toEqual(SAMMENLIGNING_03_TIL_02.linjer)
  })
})

describe('sammenlign mot fasiten (FR-20, SM-5)', () => {
  it('02 → 03 gir linjene og rekkefølgen i fasiten', () => {
    expect(sammenlign(U02, U03).linjer).toEqual(FASIT.get('02→03'))
  })

  it('03 → 02 gir linjene og rekkefølgen i fasiten', () => {
    expect(sammenlign(U03, U02).linjer).toEqual(FASIT.get('03→02'))
  })

  it('samme fil sammenlignet med seg selv gir ingen linjer', () => {
    expect(sammenlign(U02, U02).linjer).toEqual([])
    expect(sammenlign(U03, U03).linjer).toEqual([])
  })
})

describe('tolkFasitSammenligning er streng, så en feil i fasiten aldri gir en falsk grønn test', () => {
  const OVERSKRIFT = ['Hva', 'Endring', 'Varenummer', 'Uke', 'Før', 'Etter', 'Melding']
  const tittel = ['Fra testeksempel 02 til 03']

  it('en ukjent endring, en Del-linje og en feil overskrift gir feil', () => {
    expect(() => tolkFasitSammenligning('f', [tittel, OVERSKRIFT, ['Bestillingsforslag', 'Flyttet', '300-003', 1, 1, 2, '']])).toThrow(/ukjent linje/)
    expect(() => tolkFasitSammenligning('f', [tittel, OVERSKRIFT, ['Del', 'Ny', '300-009', null, null, null, '']])).toThrow(/ukjent linje/)
    expect(() => tolkFasitSammenligning('f', [tittel, ['Hva', 'Endring'], ['Bestillingsforslag', 'Nytt', '300-003', 1, null, 2, '']])).toThrow(/overskrift/)
    expect(() => tolkFasitSammenligning('f', [tittel, OVERSKRIFT, ['Eksepsjon', 'Ny', '300-003', 1, null, 'Ukjent type', '']])).toThrow(/eksepsjonstype/)
  })

  it('«–» som uke er hele delen', () => {
    const svar = tolkFasitSammenligning('f', [tittel, OVERSKRIFT, ['Eksepsjon', 'Ny', '300-006', '–', null, 'Ledetid overskrider horisont', '']])
    expect(svar.get('02→03')).toEqual([{ gruppe: 'EKSEPSJON', endring: 'NY', varenummer: '300-006', uke: null, kode: 'LEDETID_OVERSKRIDER_HORISONT' }])
  })
})
