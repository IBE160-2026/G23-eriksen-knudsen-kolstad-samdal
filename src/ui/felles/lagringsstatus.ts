// Om kjøringen ikke kunne lagres fordi lagringen i nettleseren er blokkert eller full (Story 4.1, NFR-10, UX-DR29).
// Brukt av kjøringslinjen (meldingen) og Ny kjøring (kunngjøringen), så vilkåret er likt begge steder.

import type { Lagringsstatus } from '../../domene/typer.ts'

export function lagringFeilet(lagring: Lagringsstatus): boolean {
  return lagring === 'IKKE_LAGRET_BLOKKERT' || lagring === 'IKKE_LAGRET_FULL'
}
