// Siden Lagrede kjøringer (Story 4.4, FR-19, FR-21, AD-10). ui/ kan ikke bruke lagring/ direkte, så siden går gjennom her.

import type { LagretKjoring } from '../domene/typer.ts'
import { lesAlleLagredeKjoringer, slettLagretKjoring } from '../lagring/lagrede-kjoringer.ts'

/** Det siden trenger. Testene gir sin egen. */
export type LagredeKjoringerKilde = {
  /** Null når nettleseren ikke tillater lagring (L4). */
  hent: () => LagretKjoring[] | null
  slett: (varenummer: string) => boolean
}

/** De lagrede kjøringene, med den nyeste øverst (L1 i spec-en for 4.4), eller null når lagringen er blokkert (L4). */
export function hentLagredeKjoringer(): LagretKjoring[] | null {
  const kjoringer = lesAlleLagredeKjoringer()
  return kjoringer === null ? null : [...kjoringer].sort((a, b) => b.tidspunkt.localeCompare(a.tidspunkt))
}

export const NETTLESERENS_KJORINGER: LagredeKjoringerKilde = {
  hent: hentLagredeKjoringer,
  slett: (varenummer) => slettLagretKjoring(varenummer),
}
