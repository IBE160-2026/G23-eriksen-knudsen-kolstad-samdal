// Siste kjøring per ferdigprodukt i nettleseren (Story 4.1, AD-10, FR-19, NFR-10), med en falsk lager.

import { describe, expect, it } from 'vitest'
import type { LagretKjoring } from '../../src/domene/typer.ts'
import { lagreKjoring, lesLagretKjoring, nokkelForKjoring, PREFIKS_KJORING, type Lager } from '../../src/lagring/lagrede-kjoringer.ts'
import { LAGRET_KJORING_01 } from '../domene/typer-eksempler.ts'

function minneLager(): Lager & { data: Map<string, string> } {
  const data = new Map<string, string>()
  return {
    data,
    getItem: (nokkel) => data.get(nokkel) ?? null,
    setItem: (nokkel, verdi) => void data.set(nokkel, verdi),
  }
}

const kaster = (navn: string): Lager => ({
  getItem: () => {
    throw new DOMException('Lagringen virker ikke', navn)
  },
  setItem: () => {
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
