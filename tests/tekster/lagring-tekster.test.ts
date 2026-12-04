// Tekstene for lagringen (Story 4.1, V1–V3).

import { describe, expect, it } from 'vitest'
import { felles, resultat } from '../../src/tekster/nb.ts'

describe('kunngjøringen når kjøringen ikke kan lagres (V3)', () => {
  it('er ferdig-meldingen og så meldingen om lagringen, i én tekst', () => {
    const ferdig = felles.nyKjoring.beregning.ferdig(59, 4)
    expect(felles.nyKjoring.beregning.ferdigIkkeLagret(ferdig)).toBe(`${ferdig} ${resultat.ikkeLagret}`)
  })
})

describe('lagringsstatusen som tekst (V1)', () => {
  it('«Lagret i nettleseren» og ellers «Ikke lagret»', () => {
    expect(resultat.lagringsstatus.LAGRET).toBe('Lagret i nettleseren')
    expect(resultat.lagringsstatus.IKKE_LAGRET_FULL).toBe('Ikke lagret')
    expect(resultat.lagringsstatus.IKKE_LAGRET_BLOKKERT).toBe('Ikke lagret')
  })
})
