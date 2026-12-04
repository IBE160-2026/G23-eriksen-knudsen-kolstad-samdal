// Siste kjøring per ferdigprodukt i nettleseren (Story 4.1, AD-10, FR-19, NFR-10), med en falsk lager.

import { describe, expect, it } from 'vitest'
import type { LagretKjoring } from '../../src/domene/typer.ts'
import {
  gjenopprettForrige,
  lagreKjoring,
  lesLagretKjoring,
  nokkelForKjoring,
  PREFIKS_KJORING,
  slettLagretKjoring,
  type Kjoringslager,
  type Lager,
} from '../../src/lagring/lagrede-kjoringer.ts'
import { LAGRET_KJORING_01 } from '../domene/typer-eksempler.ts'

function minneLager(): Lager & Kjoringslager & { data: Map<string, string> } {
  const data = new Map<string, string>()
  return {
    data,
    getItem: (nokkel) => data.get(nokkel) ?? null,
    setItem: (nokkel, verdi) => void data.set(nokkel, verdi),
    removeItem: (nokkel) => void data.delete(nokkel),
  }
}

const kaster = (navn: string): Lager & Kjoringslager => ({
  getItem: () => {
    throw new DOMException('Lagringen virker ikke', navn)
  },
  setItem: () => {
    throw new DOMException('Lagringen virker ikke', navn)
  },
  removeItem: () => {
    throw new DOMException('Lagringen virker ikke', navn)
  },
})

const UTDRAG: LagretKjoring = LAGRET_KJORING_01
const ANNET: LagretKjoring = { ...UTDRAG, ferdigprodukt: { varenummer: '100-001', beskrivelse: 'Kontorstol Pro' } }

describe('nøkkelen (AD-10)', () => {
  it('er cosi-mrp:kjoring:<varenummer på nivå 0>', () => {
    expect(PREFIKS_KJORING).toBe('cosi-mrp:kjoring:')
    expect(nokkelForKjoring('100-002')).toBe('cosi-mrp:kjoring:100-002')
  })
})

describe('lagreKjoring og lesLagretKjoring', () => {
  it('et lagret utdrag leses tilbake likt', () => {
    const lager = minneLager()
    expect(lagreKjoring(UTDRAG, lager)).toBe('LAGRET')
    expect([...lager.data.keys()]).toEqual(['cosi-mrp:kjoring:100-002'])
    expect(lesLagretKjoring('100-002', lager)).toEqual(UTDRAG)
  })

  it('et nytt utdrag erstatter det gamle for samme ferdigprodukt, og et annet ferdigprodukt er urørt (FR-19)', () => {
    const lager = minneLager()
    lagreKjoring(UTDRAG, lager)
    lagreKjoring(ANNET, lager)
    const nytt = { ...UTDRAG, tidspunkt: '2026-12-03T08:04:00.000Z' }
    lagreKjoring(nytt, lager)
    expect(lager.data.size).toBe(2)
    expect(lesLagretKjoring('100-002', lager)).toEqual(nytt)
    expect(lesLagretKjoring('100-001', lager)).toEqual(ANNET)
  })

  it('uten lagret kjøring gir lesingen null', () => {
    expect(lesLagretKjoring('100-002', minneLager())).toBeNull()
  })

  it('ukjent schemaVersjon, ødelagt JSON, feil form og feil ferdigprodukt regnes som om det ikke finnes (AD-10)', () => {
    const lager = minneLager()
    const nokkel = nokkelForKjoring('100-002')
    for (const tekst of [
      JSON.stringify({ ...UTDRAG, schemaVersjon: 2 }),
      '{ikke json',
      JSON.stringify({ ...UTDRAG, bestillingsforslag: [{ varenummer: '300-003', frigivelsesuke: '1', mengde: 175 }] }),
      JSON.stringify({ ...UTDRAG, eksepsjoner: 'ingen' }),
      JSON.stringify(ANNET),
      'null',
    ]) {
      lager.data.set(nokkel, tekst)
      expect(lesLagretKjoring('100-002', lager), tekst).toBeNull()
    }
  })

  it('full lagring (QuotaExceededError) gir IKKE_LAGRET_FULL, og andre feil gir IKKE_LAGRET_BLOKKERT (V5)', () => {
    expect(lagreKjoring(UTDRAG, kaster('QuotaExceededError'))).toBe('IKKE_LAGRET_FULL')
    expect(lagreKjoring(UTDRAG, kaster('NS_ERROR_DOM_QUOTA_REACHED'))).toBe('IKKE_LAGRET_FULL')
    expect(lagreKjoring(UTDRAG, kaster('SecurityError'))).toBe('IKKE_LAGRET_BLOKKERT')
    expect(lagreKjoring(UTDRAG, null)).toBe('IKKE_LAGRET_BLOKKERT')
  })

  it('blokkert lagring gir null ved lesing, uten å kaste', () => {
    expect(lesLagretKjoring('100-002', kaster('SecurityError'))).toBeNull()
    expect(lesLagretKjoring('100-002', null)).toBeNull()
  })
})

describe('når skrivingen feiler, slettes det forrige utdraget (D2 i gjennomgangen av #66)', () => {
  it('full lagring: det gamle utdraget for ferdigproduktet er borte, og andre ferdigprodukter er urørt', () => {
    const lager = minneLager()
    lagreKjoring(UTDRAG, lager)
    lagreKjoring(ANNET, lager)
    const fullt: Kjoringslager = {
      setItem: () => {
        throw new DOMException('Lagringen er full', 'QuotaExceededError')
      },
      removeItem: (n) => void lager.data.delete(n),
    }
    expect(lagreKjoring({ ...UTDRAG, tidspunkt: '2026-12-04T08:00:00.000Z' }, fullt)).toBe('IKKE_LAGRET_FULL')
    expect(lesLagretKjoring('100-002', lager)).toBeNull()
    expect(lesLagretKjoring('100-001', lager)).toEqual(ANNET)
  })

  it('en sletting som også feiler, kaster ikke', () => {
    expect(lagreKjoring(UTDRAG, kaster('SecurityError'))).toBe('IKKE_LAGRET_BLOKKERT')
  })
})

describe('slettLagretKjoring', () => {
  it('fjerner bare nøkkelen for ferdigproduktet, og gir false ved blokkert lagring', () => {
    const lager = minneLager()
    lagreKjoring(UTDRAG, lager)
    lagreKjoring(ANNET, lager)
    expect(slettLagretKjoring('100-002', lager)).toBe(true)
    expect([...lager.data.keys()]).toEqual(['cosi-mrp:kjoring:100-001'])
    expect(slettLagretKjoring('100-002', null)).toBe(false)
    expect(slettLagretKjoring('100-002', kaster('SecurityError'))).toBe(false)
  })
})

describe('formsjekken av et lagret utdrag (AD-10)', () => {
  const nokkel = nokkelForKjoring('100-002')
  it.each([
    ['ukjent eksepsjonskode', { ...UTDRAG, eksepsjoner: [{ varenummer: '300-003', uke: 1, kode: 'UKJENT' }] }],
    ['uke som tekst', { ...UTDRAG, eksepsjoner: [{ varenummer: '300-003', uke: '1', kode: 'BESTILLING_FORSINKET' }] }],
    ['del uten beskrivelse', { ...UTDRAG, deler: [{ varenummer: '300-003' }] }],
    ['deler som ikke er en liste', { ...UTDRAG, deler: 'Hjul' }],
    ['uten tidspunkt', { ...UTDRAG, tidspunkt: undefined }],
    ['mengde som ikke er et tall', { ...UTDRAG, bestillingsforslag: [{ varenummer: '300-003', frigivelsesuke: 1, mengde: 'mange' }] }],
  ])('%s gir null', (_navn, data) => {
    const lager = minneLager()
    lager.data.set(nokkel, JSON.stringify(data))
    expect(lesLagretKjoring('100-002', lager)).toBeNull()
  })

  it('«hele delen» (uke null) er gyldig', () => {
    const lager = minneLager()
    const medHeleDelen = { ...UTDRAG, eksepsjoner: [{ varenummer: '300-006', uke: null, kode: 'LEDETID_OVERSKRIDER_HORISONT' }] }
    lager.data.set(nokkel, JSON.stringify(medHeleDelen))
    expect(lesLagretKjoring('100-002', lager)).toEqual(medHeleDelen)
  })
})

describe('gjenopprettForrige: tilbakerullingen når noe feiler etter lagringen (D1 i gjennomgangen av #66)', () => {
  const NYTT: LagretKjoring = { ...UTDRAG, tidspunkt: '2026-12-04T09:00:00.000Z' }

  it('fantes et forrige utdrag, skrives det tilbake, og andre ferdigprodukter er urørt', () => {
    const lager = minneLager()
    lagreKjoring(UTDRAG, lager)
    lagreKjoring(ANNET, lager)
    const annetFor = lager.data.get(nokkelForKjoring('100-001'))
    lagreKjoring(NYTT, lager)
    gjenopprettForrige('100-002', UTDRAG, lager)
    expect(lesLagretKjoring('100-002', lager)).toEqual(UTDRAG)
    expect(lager.data.get(nokkelForKjoring('100-001'))).toBe(annetFor)
  })

  it('fantes det ikke noe forrige utdrag, slettes nøkkelen, og andre ferdigprodukter er urørt', () => {
    const lager = minneLager()
    lagreKjoring(ANNET, lager)
    lagreKjoring(NYTT, lager)
    gjenopprettForrige('100-002', null, lager)
    expect([...lager.data.keys()]).toEqual([nokkelForKjoring('100-001')])
  })

  it('kaster ikke når lagringen er blokkert', () => {
    expect(() => gjenopprettForrige('100-002', UTDRAG, kaster('SecurityError'))).not.toThrow()
    expect(() => gjenopprettForrige('100-002', null, kaster('SecurityError'))).not.toThrow()
    expect(() => gjenopprettForrige('100-002', null, null)).not.toThrow()
  })
})
