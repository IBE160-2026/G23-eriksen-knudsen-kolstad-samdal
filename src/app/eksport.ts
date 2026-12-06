// «Eksporter til Excel» (Story 4.5, FR-22, FR-23, AD-15, UX-DR28). Lager fila og laster den ned direkte.
//
// SheetJS og `excel/eksport.ts` lastes først når Kari trykker på knappen (dynamisk import), så de ikke gjør hovedsiden
// tyngre (NFR-5). Fila lastes ned som en `blob:`-adresse med `download`, uten server og uten datautgang (AD-17).
// En feil gir `false` og endrer ikke resultatet eller den lagrede kjøringen (NFR-9).

import type { Kjoring } from '../domene/typer.ts'

const XLSX_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

/** Safari kan avbryte nedlastingen hvis adressen frigis før fila er lest, så den står i 40 s, som i FileSaver.js. */
export const FRIGI_ADRESSE_ETTER_MS = 40_000

/** Lager Excel-fila for kjøringen og laster den ned. Gir true når nedlastingen er startet. */
export async function eksporterTilExcel(kjoring: Kjoring): Promise<boolean> {
  try {
    const { filnavnFor, lagEksport } = await import('../excel/eksport.ts')
    const innhold = lagEksport(kjoring)
    const adresse = URL.createObjectURL(new Blob([innhold], { type: XLSX_TYPE }))
    const lenke = document.createElement('a')
    lenke.href = adresse
    lenke.download = filnavnFor(kjoring)
    document.body.append(lenke)
    lenke.click()
    lenke.remove()
    // Adressen frigis etterpå, så den ikke ligger igjen i minnet.
    setTimeout(() => URL.revokeObjectURL(adresse), FRIGI_ADRESSE_ETTER_MS)
    return true
  } catch {
    return false
  }
}
