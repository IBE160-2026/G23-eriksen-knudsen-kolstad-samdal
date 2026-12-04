// Utdraget av en kjøring som lagres i nettleseren (Story 4.1, AD-10, FR-19, NFR-10).
//
// Bare det sammenligningen trenger (AD-11): ferdigproduktet, tidspunktet, delene, bestillingsforslagene og
// eksepsjonene. Excel-filen, filnavnet, resultattabellen og meldingstekstene er aldri med (NFR-10).

import type { DelNavn, LagretKjoring, Resultat } from './typer.ts'

export type UtdragGrunnlag = {
  ferdigprodukt: DelNavn
  /** Tidspunktet for kjøringen som ISO 8601-tekst (AD-4). */
  tidspunkt: string
  resultat: Resultat
}

/** Utdraget av en kjøring med bestillingsplan. Rekkefølgen er den i `Resultat`. */
export function lagUtdrag({ ferdigprodukt, tidspunkt, resultat }: UtdragGrunnlag): LagretKjoring {
  return {
    schemaVersjon: 1,
    ferdigprodukt: { varenummer: ferdigprodukt.varenummer, beskrivelse: ferdigprodukt.beskrivelse },
    tidspunkt,
    deler: resultat.deler.map(({ del }) => ({ varenummer: del.varenummer, beskrivelse: del.beskrivelse })),
    bestillingsforslag: resultat.bestillingsforslag.map(({ varenummer, frigivelsesuke, mengde }) => ({
      varenummer,
      frigivelsesuke,
      mengde,
    })),
    eksepsjoner: resultat.eksepsjoner.map(({ varenummer, uke, kode }) => ({ varenummer, uke, kode })),
  }
}
