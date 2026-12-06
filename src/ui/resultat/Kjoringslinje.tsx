// Kjøringslinjen øverst på Resultat (Story 1.11, UX-DR13, DESIGN.md › Components › Kjøringslinje).
// Ferdigproduktets beskrivelse og varenummer, «Horisont: H uker», filnavnet, tidspunktet, «Last opp ny fil» og
// «Eksporter til Excel» (Story 4.5). Seksjonsmenyen (Story 2.6) står nederst i linjen. Lagringsstatusen står som tekst
// (Story 4.1), og er lagringen blokkert eller full, står statusmeldingen fast i linjen så lenge resultatet vises (UX-DR29).
//
// Eksporten (UX-DR28, UX-DR29): «Excel-filen er lastet ned.» står til neste handling (neste klikk eller tastetrykk), og
// «Excel-filen kunne ikke lages …» står til neste eksport lykkes. Meldingene kunngjøres én gang i statusregionen, med den
// felles hjelperen (app/kunngjoring.ts), så også en eksport eller feil nummer to blir lest opp. Når «lastet ned» fjernes fra
// linjen, tømmes statusregionen også.

import { useEffect, useState, type ReactNode, type Ref } from 'react'
import { eksporterTilExcel } from '../../app/eksport.ts'
import { useKunngjoring } from '../../app/kunngjoring.ts'
import type { Kjoring } from '../../domene/typer.ts'
import { eksport, formaterTidspunkt, resultat } from '../../tekster/nb.ts'
import { lagringFeilet } from '../felles/lagringsstatus.ts'
import { ruteFor } from '../ruter.ts'

type Props = {
  kjoring: Kjoring
  /** Seksjonsmenyen, nederst i linjen. Mangler før beregningen er gjort. */
  meny?: ReactNode
  ref?: Ref<HTMLDivElement>
}

type Eksportstatus = 'LASTET_NED' | 'FEILET' | null

export function Kjoringslinje({ kjoring, meny, ref }: Props) {
  const { beskrivelse, varenummer } = kjoring.ferdigprodukt
  const { kunngjor, fjern: fjernKunngjoring } = useKunngjoring()
  const [status, setStatus] = useState<Eksportstatus>(null)
  const [pagar, setPagar] = useState(false)

  // «Excel-filen er lastet ned.» står til neste handling. Lytterne settes etter klikket som startet eksporten.
  useEffect(() => {
    if (status !== 'LASTET_NED') return
    const fjern = () => {
      setStatus(null)
      fjernKunngjoring()
    }
    const tidtaker = setTimeout(() => {
      document.addEventListener('pointerdown', fjern, { once: true })
      document.addEventListener('keydown', fjern, { once: true })
    }, 0)
    return () => {
      clearTimeout(tidtaker)
      document.removeEventListener('pointerdown', fjern)
      document.removeEventListener('keydown', fjern)
    }
  }, [status, fjernKunngjoring])

  async function eksporterNa() {
    if (pagar) return
    setPagar(true)
    const ok = await eksporterTilExcel(kjoring)
    setPagar(false)
    setStatus(ok ? 'LASTET_NED' : 'FEILET')
    kunngjor(ok ? eksport.lastetNed : eksport.feilet)
  }

  return (
    <div className="kjoringslinje" ref={ref}>
      <div className="kjoringslinje-innhold">
        <p className="kjoringslinje-produkt">
          {beskrivelse} <span className="kjoringslinje-varenummer">({varenummer})</span>
        </p>
        <p className="kjoringslinje-meta">
          <span>{resultat.horisont(kjoring.horisont)}</span>
          <span>{kjoring.filnavn}</span>
          <span>{resultat.kjort(formaterTidspunkt(kjoring.tidspunkt))}</span>
          <span className="kjoringslinje-lagring">{resultat.lagringsstatus[kjoring.lagring]}</span>
        </p>
        {lagringFeilet(kjoring.lagring) && (
          // Ingen egen statusregion: meldingen kunngjøres én gang sammen med ferdig-meldingen (NyKjoring).
          // Som tekst med «ⓘ» (DESIGN.md › Kjøringslinje). Tegnet er pynt for skjermleseren.
          <p className="kjoringslinje-statusmelding">
            <span aria-hidden="true">ⓘ </span>
            {resultat.ikkeLagret}
          </p>
        )}
        {status !== null && (
          // Også eksportmeldingen står som tekst med «ⓘ» (DESIGN.md › Kjøringslinje).
          <p className="kjoringslinje-statusmelding">
            <span aria-hidden="true">ⓘ </span>
            <span className="kjoringslinje-eksport">{status === 'LASTET_NED' ? eksport.lastetNed : eksport.feilet}</span>
          </p>
        )}
      </div>
      {/* De to knappene står sammen til høyre. Blir linjen smal (panelet åpent), brytes teksten til venstre i stedet for
          knappene, så linjen ikke blir høyere enn nødvendig. */}
      <div className="kjoringslinje-knapper">
        {/* Går til startsiden som en vanlig lenke, så Tilbake og Frem virker som før (AD-13). */}
        <a className="knapp" href={ruteFor('ny-kjoring').adresse}>
          {resultat.lastOppNyFil}
        </a>
        <button type="button" className="knapp knapp-primaer" onClick={() => void eksporterNa()} aria-busy={pagar || undefined}>
          {eksport.knapp}
        </button>
      </div>
      {meny}
    </div>
  )
}
