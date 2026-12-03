// Kunngjøringen i forklaringspanelet (Story 3.2, EXPERIENCE.md › Accessibility Floor): et lite element med
// `aria-live="polite"` som leser overskriften og første kort når målet har stoppet. Panelet selv oppdateres med en gang,
// men teksten her settes først cirka 300 ms etter siste endring, så køen ikke fylles når Kari holder inne en piltast.
// Elementet står tomt når panelet åpnes, og tidtakeren ryddes når teksten endres eller panelet lukkes.

import { useEffect, useState } from 'react'

/** Hvor lenge målet må stå stille før kunngjøringen, i ms. */
export const KUNNGJORING_MS = 300

export function Kunngjoring({ tekst }: { tekst: string }) {
  // Teksten som har stått stille lenge nok. Endres `tekst`, er elementet tomt til tidtakeren har gått, også når målet
  // går tilbake til en tekst som var kunngjort (A → B → A innen 300 ms).
  const [klar, setKlar] = useState<string | null>(null)
  // Tilstanden justeres under tegningen når teksten endres (Reacts mønster for å følge en prop), ikke i effekten.
  const [forrige, setForrige] = useState(tekst)
  if (forrige !== tekst) {
    setForrige(tekst)
    setKlar(null)
  }
  useEffect(() => {
    const tidtaker = setTimeout(() => setKlar(tekst), KUNNGJORING_MS)
    return () => clearTimeout(tidtaker)
  }, [tekst])
  return (
    <p className="skjult-visuelt forklaring-kunngjoring" aria-live="polite">
      {klar === tekst ? tekst : ''}
    </p>
  )
}
