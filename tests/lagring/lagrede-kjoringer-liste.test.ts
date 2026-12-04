// Siden Lagrede kjøringer: alle lagrede kjøringer og sletting (Story 4.4, AD-10, FR-21, NFR-10), med en falsk lager.

import { describe, expect, it } from 'vitest'
import type { LagretKjoring } from '../../src/domene/typer.ts'
import { lesAlleLagredeKjoringer, nokkelForKjoring, slettLagretKjoring, type Listelager } from '../../src/lagring/lagrede-kjoringer.ts'
import { LAGRET_KJORING_01 } from '../domene/typer-eksempler.ts'

function minneLager(): Listelager & { data: Map<string, string> } {
  const data = new Map<string, string>()
  return {
    data,
    getItem: (n) => data.get(n) ?? null,
    removeItem: (n) => void data.delete(n),
    key: (i) => [...data.keys()][i] ?? null,
    get length() {
      return data.size
    },
  }
}

const A: LagretKjoring = LAGRET_KJORING_01
const B: LagretKjoring = { ...A, ferdigprodukt: { varenummer: '100-001', beskrivelse: 'Kontorstol Pro' }, tidspunkt: '2026-12-03T08:04:00.000Z' }

function medTo() {
  const lager = minneLager()
  lager.data.set('cosi-mrp:intro-sett', 'ja')
  lager.data.set(nokkelForKjoring('100-002'), JSON.stringify(A))
  lager.data.set(nokkelForKjoring('100-001'), JSON.stringify(B))
  return lager
}

describe('lesAlleLagredeKjoringer (AD-10)', () => {
  it('finner kjøringene ved å gå gjennom nøklene med prefikset, og ingen andre nøkler', () => {
    expect(lesAlleLagredeKjoringer(medTo())).toEqual([A, B])
  })

  it('et utdrag appen ikke forstår, er ikke med', () => {
    const lager = medTo()
    lager.data.set(nokkelForKjoring('100-009'), '{ødelagt')
    expect(lesAlleLagredeKjoringer(lager)?.map((k) => k.ferdigprodukt.varenummer)).toEqual(['100-002', '100-001'])
  })

  it('uten lagrede kjøringer er listen tom, og blokkert lagring gir null (L4)', () => {
    expect(lesAlleLagredeKjoringer(minneLager())).toEqual([])
    expect(lesAlleLagredeKjoringer(null)).toBeNull()
    // Nøklene kan gås gjennom, men lesingen kaster (som i e2e-oppsettet for blokkert lagring).
    const lesingKaster: Listelager = {
      getItem: () => {
        throw new DOMException('Blokkert', 'SecurityError')
      },
      removeItem: () => undefined,
      key: () => 'cosi-mrp:kjoring:100-002',
      length: 1,
    }
    expect(lesAlleLagredeKjoringer(lesingKaster)).toBeNull()
    const kaster: Listelager = {
      getItem: () => null,
      removeItem: () => undefined,
      key: () => {
        throw new DOMException('Blokkert', 'SecurityError')
      },
      length: 1,
    }
    expect(lesAlleLagredeKjoringer(kaster)).toBeNull()
  })
})

describe('slettLagretKjoring (FR-21, NFR-10)', () => {
  it('fjerner bare nøkkelen for ferdigproduktet', () => {
    const lager = medTo()
    expect(slettLagretKjoring('100-002', lager)).toBe(true)
    expect([...lager.data.keys()]).toEqual(['cosi-mrp:intro-sett', 'cosi-mrp:kjoring:100-001'])
  })

  it('gir false når lagringen er blokkert', () => {
    expect(slettLagretKjoring('100-002', null)).toBe(false)
    const kaster: Listelager = {
      getItem: () => null,
      removeItem: () => {
        throw new DOMException('Blokkert', 'SecurityError')
      },
      key: () => null,
      length: 0,
    }
    expect(slettLagretKjoring('100-002', kaster)).toBe(false)
  })
})
