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

/** Tekstene som avgjør hvor bred en rad er. Hentes fra `tekster/nb.ts` i komponenten, så modellen er uten tekst (AD-9). */
export type Forslagstekster = {
  /** Teksten på knappen i kolonnen Forfalt, uten «! ». */
  forfalt: (mengde: number) => string
  tall: (verdi: number) => string
}

/** Så mange kandidater tas med der skriften ikke har like brede tegn (beskrivelse og forfalt). */
export const KANDIDATER = 5
/** Anslått bredde på et tegn og på en markør med mellomrom, i px. Brukes bare til å rangere beskrivelsene. */
const TEGN_PX = 7.5
const MARKOR_PX = 26

/**
 * Forslagene som er bredest i hver kolonne, til de skjulte målerade under listen (avvik A17 i kontrolltesten av Epic 2).
 * Nettleseren regner kolonnebreddene ut fra radene i tabellen. Med målerade for de bredeste forslagene blant *alle*
 * forslagene er breddene de samme uansett hvilken uke filteret viser og hvilke rader som er tegnet.
 * Tall, varenummer (fast tegnbredde) og art er nøyaktige med én kandidat. Beskrivelse (med markører) og forfalt rangeres
 * på antall tegn, så de fem bredeste tas med. Rekkefølgen er den i `forslag`, uten doble.
 */
export function maalerader(
  forslag: readonly Bestillingsforslag[],
  markorer: ReadonlyMap<string, number>,
  t: Forslagstekster,
): Bestillingsforslag[] {
  const valgt = new Set<number>()
  const storst = (verdi: (f: Bestillingsforslag) => number, antall = 1) => {
    const rangert = forslag.map((f, i) => ({ i, v: verdi(f) })).sort((a, b) => b.v - a.v || a.i - b.i)
    for (const { i, v } of rangert.slice(0, antall)) if (v >= 0) valgt.add(i)
  }
  storst((f) => String(f.frigivelsesuke).length)
  storst((f) => f.varenummer.length)
  storst((f) => t.tall(f.mengde).length)
  for (const art of new Set(forslag.map((f) => f.art))) storst((f) => (f.art === art ? 1 : -1))
  storst((f) => (f.forfaltMengde > 0 ? t.forfalt(f.forfaltMengde).length : -1), KANDIDATER)
  storst((f) => f.beskrivelse.length * TEGN_PX + (markorer.get(f.varenummer) ?? 0) * MARKOR_PX, KANDIDATER)
  return [...valgt].sort((a, b) => a - b).map((i) => forslag[i]!)
}
