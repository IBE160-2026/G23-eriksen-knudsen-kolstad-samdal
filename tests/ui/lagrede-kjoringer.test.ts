// Siden Lagrede kjøringer (Story 4.4, UX-DR30), tegnet med en falsk kilde.

import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { Kjorer } from '../../src/app/kjoring.ts'
import type { LagredeKjoringerKilde } from '../../src/app/lagrede-kjoringer.ts'
import { startTilstand, Tilstandskontekst } from '../../src/app/tilstand-handlinger.ts'
import { formaterTidspunkt } from '../../src/tekster/nb.ts'
import { LagredeKjoringer } from '../../src/ui/lagrede-kjoringer/LagredeKjoringer.tsx'
import { LAGRET_KJORING_01 } from '../domene/typer-eksempler.ts'

const KJORER: Kjorer = { kjor: () => Promise.resolve({ type: 'OPPTATT' }), pagar: () => false }

function tegn(kilde: LagredeKjoringerKilde): string {
  const verdi = { tilstand: startTilstand, send: () => {}, kjorer: KJORER }
  return renderToStaticMarkup(createElement(Tilstandskontekst, { value: verdi }, createElement(LagredeKjoringer, { kilde })))
}

describe('Lagrede kjøringer (UX-DR30)', () => {
  it('uten lagrede kjøringer: «Ingen lagrede kjøringer ennå.»', () => {
    const html = tegn({ hent: () => [], slett: () => true })
    expect(html).toContain('<h1 tabindex="-1">Lagrede kjøringer</h1>')
    expect(html).toContain('Ingen lagrede kjøringer ennå.')
  })

  it('blokkert lagring: egen melding, ikke «Ingen lagrede kjøringer ennå.» (L4)', () => {
    const html = tegn({ hent: () => null, slett: () => false })
    expect(html).toContain('Nettleseren tillater ikke lagring. Lagrede kjøringer er derfor ikke tilgjengelige.')
    expect(html).not.toContain('Ingen lagrede kjøringer ennå.')
    expect(html).not.toContain('lagret-kjoring')
  })

  it('én linje per ferdigprodukt med beskrivelse, varenummer i code, tidspunkt og «Slett» med eget navn', () => {
    const html = tegn({ hent: () => [LAGRET_KJORING_01], slett: () => true })
    expect(html).toContain('<span class="lagret-kjoring-beskrivelse">Kontorstol Basic</span>')
    expect(html).toContain('<code class="lagret-kjoring-varenummer">100-002</code>')
    expect(html).toContain(`Kjørt ${formaterTidspunkt(LAGRET_KJORING_01.tidspunkt)}`)
    expect(html).toContain('aria-label="Slett lagret kjøring for Kontorstol Basic (100-002)"')
    expect(html).not.toContain('Ingen lagrede kjøringer ennå.')
    // Ingen melding før noe er slettet, og ingen primærknapp på siden.
    expect(html).not.toContain('lagrede-melding')
    expect(html).not.toContain('knapp-primaer')
  })
})
