// Kunngjøring i den ene statusregionen (AD-13, EXPERIENCE.md › Statusmelding: «Kunngjøres én gang gjennom statusregionen»).
// Felles for Ny kjøring, Lagrede kjøringer (Story 4.4) og eksporten (Story 4.5).
//
// Regionen tømmes først og får meldingen etter en kort pause. Ellers endres ikke regionen når samme tekst kommer to
// ganger på rad (for eksempel to slettinger i samme besøk), og skjermleseren sier ingenting.
//
// Tidtakeren stoppes ikke når komponenten forsvinner: Ny kjøring kunngjør «Ferdig …» rett før appen går til Resultat,
// og den meldingen skal fortsatt komme.

import { useMemo, useRef } from 'react'
import { useTilstand } from './tilstand-handlinger.ts'

/** Hvor lenge statusregionen står tom før en ny melding, så samme tekst to ganger også blir lest opp. */
export const KUNNGJORING_PAUSE_MS = 50

export type Kunngjoring = {
  /** Gir teksten til statusregionen. Den tømmes først, så en gjentatt melding også leses opp. */
  kunngjor: (melding: string) => void
  /** Tømmer statusregionen og stopper en melding som venter. */
  fjern: () => void
}

export function useKunngjoring(): Kunngjoring {
  const { send } = useTilstand()
  const tidtaker = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  return useMemo(
    () => ({
      kunngjor(melding) {
        clearTimeout(tidtaker.current)
        send({ type: 'FJERN_STATUSMELDING' })
        tidtaker.current = setTimeout(() => send({ type: 'VIS_STATUSMELDING', melding }), KUNNGJORING_PAUSE_MS)
      },
      fjern() {
        clearTimeout(tidtaker.current)
        send({ type: 'FJERN_STATUSMELDING' })
      },
    }),
    [send],
  )
}
