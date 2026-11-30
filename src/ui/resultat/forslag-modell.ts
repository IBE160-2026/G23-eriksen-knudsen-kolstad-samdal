// Modellen bak listen over bestillingsforslag (Story 2.11, FR-17, UX-DR18, UX-DR19): antall per uke og ukefilteret.
// Ren logikk uten React, så den kan testes alene. Filteret endrer bare det som vises. `Resultat` og tallboksene er uendret.

import type { Bestillingsforslag } from '../../domene/typer.ts'

/** Antall forslag per frigivelsesuke. Plass i er uke i + 1, og lengden er horisonten H. */
export function antallPerUke(forslag: readonly Bestillingsforslag[], horisont: number): number[] {
  const antall = Array.from({ length: horisont }, () => 0)
  for (const f of forslag) {
    const indeks = f.frigivelsesuke - 1
    if (indeks >= 0 && indeks < horisont) antall[indeks] = (antall[indeks] ?? 0) + 1
  }
  return antall
}

/** Forslagene for én uke, eller alle når `uke` er null. Rekkefølgen (uke, så stykklisterekkefølge) beholdes (FR-17). */
export function filtrerUke(forslag: readonly Bestillingsforslag[], uke: number | null): Bestillingsforslag[] {
  return uke === null ? [...forslag] : forslag.filter((f) => f.frigivelsesuke === uke)
}

/** Over så mange forslag tegnes bare radene i området og en buffer (NFR-5). Under det tegnes alle, og listen oppfører seg som før. */
export const VIRTUALISER_OVER = 200

/** Antall rader som tegnes over og under det som vises, så en rask rulling ikke viser tomt. */
export const BUFFER_RADER = 10

/**
 * Hvilke rader som tegnes: fra og med `fra` til og uten `til`. Radhøyden er fast, så det holder med rulleposisjonen og høyden
 * på området (Story 2.11, arkitektur kap. 12). Under `VIRTUALISER_OVER` tegnes alle.
 */
export function synligeRader(antall: number, rullTopp: number, omraadehoyde: number, radhoyde: number): { fra: number; til: number } {
  if (antall <= VIRTUALISER_OVER || radhoyde <= 0) return { fra: 0, til: antall }
  const forste = Math.floor(Math.max(rullTopp, 0) / radhoyde)
  const siste = Math.ceil((Math.max(rullTopp, 0) + Math.max(omraadehoyde, 0)) / radhoyde)
  return { fra: Math.max(0, forste - BUFFER_RADER), til: Math.min(antall, siste + BUFFER_RADER) }
}
