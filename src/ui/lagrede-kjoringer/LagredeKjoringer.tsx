// Lagrede kjøringer (Story 4.4, FR-19, FR-21, NFR-10, UX-DR30, EXPERIENCE.md › Komponenter › Lagrede kjøringer).
//
// Én linje per ferdigprodukt: beskrivelse, varenummer i Mono, tidspunkt og «Slett». «Slett» spør i linjen selv, aldri med
// `confirm()` eller en modal: teksten, «Slett» og «Avbryt», med fokus på «Avbryt». «Avbryt» (og Esc) lukker spørsmålet og
// setter fokus tilbake på «Slett». Når kjøringen er slettet, står meldingen øverst på siden, den kunngjøres i statusregionen,
// og fokus flyttes til den, siden linjen med knappen er borte.

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { NETTLESERENS_KJORINGER, type LagredeKjoringerKilde } from '../../app/lagrede-kjoringer.ts'
import { useTilstand } from '../../app/tilstand-handlinger.ts'
import type { LagretKjoring } from '../../domene/typer.ts'
import { felles, formaterTidspunkt, lagringOgEksport } from '../../tekster/nb.ts'

const t = lagringOgEksport.lagredeKjoringer

export function LagredeKjoringer({ kilde = NETTLESERENS_KJORINGER }: { kilde?: LagredeKjoringerKilde }) {
  const { send } = useTilstand()
  const [kjoringer, setKjoringer] = useState<LagretKjoring[]>(() => kilde.hent())
  /** Varenummeret til linjen som spør om sletting, eller null. */
  const [sporsmal, setSporsmal] = useState<string | null>(null)
  const [melding, setMelding] = useState<string | null>(null)
  const slettKnapper = useRef(new Map<string, HTMLButtonElement>())
  const avbrytKnapp = useRef<HTMLButtonElement>(null)
  const meldingRef = useRef<HTMLParagraphElement>(null)
  /** Hvor fokus skal når spørsmålet lukkes uten sletting. */
  const tilbakeTil = useRef<string | null>(null)

  // Fokus starter på «Avbryt» når spørsmålet åpnes (UX-DR30).
  useEffect(() => {
    if (sporsmal !== null) avbrytKnapp.current?.focus()
  }, [sporsmal])

  // Fokus tilbake på «Slett» når spørsmålet lukkes med «Avbryt».
  useEffect(() => {
    if (sporsmal !== null || tilbakeTil.current === null) return
    slettKnapper.current.get(tilbakeTil.current)?.focus()
    tilbakeTil.current = null
  }, [sporsmal])

  useEffect(() => {
    if (melding !== null) meldingRef.current?.focus()
  }, [melding])

  function avbryt(varenummer: string) {
    tilbakeTil.current = varenummer
    setSporsmal(null)
  }

  function slett(varenummer: string) {
    const ok = kilde.slett(varenummer)
    const tekst = ok ? t.slettet : t.kunneIkkeSlette
    setKjoringer(kilde.hent())
    setSporsmal(null)
    setMelding(tekst)
    send({ type: 'VIS_STATUSMELDING', melding: tekst })
  }

  function tast(hendelse: KeyboardEvent<HTMLDivElement>, varenummer: string) {
    if (hendelse.key !== 'Escape') return
    hendelse.preventDefault()
    avbryt(varenummer)
  }

  return (
    <section className="visning">
      <title>{felles.sidetittel(felles.visninger.lagredeKjoringer)}</title>
      <h1 tabIndex={-1}>{felles.visninger.lagredeKjoringer}</h1>
      {melding !== null && (
        <p className="lagrede-melding" ref={meldingRef} tabIndex={-1}>
          {melding}
        </p>
      )}
      {kjoringer.length === 0 ? (
        <div className="informasjonsboks">
          <p>{t.ingen}</p>
        </div>
      ) : (
        <ul className="lagrede-kjoringer">
          {kjoringer.map(({ ferdigprodukt: { varenummer, beskrivelse }, tidspunkt }) => (
            <li key={varenummer} className="lagret-kjoring">
              {sporsmal === varenummer ? (
                <div className="lagret-kjoring-sporsmal" onKeyDown={(hendelse) => tast(hendelse, varenummer)}>
                  <p>{t.bekreft(beskrivelse, varenummer)}</p>
                  <div className="lagret-kjoring-knapper">
                    <button type="button" className="knapp knapp-primaer" onClick={() => slett(varenummer)}>
                      {t.slett}
                    </button>
                    <button type="button" className="knapp" ref={avbrytKnapp} onClick={() => avbryt(varenummer)}>
                      {t.avbryt}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <span className="lagret-kjoring-beskrivelse">{beskrivelse}</span>
                  <code className="lagret-kjoring-varenummer">{varenummer}</code>
                  <span className="lagret-kjoring-tidspunkt">{t.kjort(formaterTidspunkt(tidspunkt))}</span>
                  <button
                    type="button"
                    className="knapp"
                    aria-label={t.slettNavn(beskrivelse, varenummer)}
                    ref={(element) => {
                      if (element) slettKnapper.current.set(varenummer, element)
                      else slettKnapper.current.delete(varenummer)
                    }}
                    onClick={() => {
                      setMelding(null)
                      setSporsmal(varenummer)
                    }}
                  >
                    {t.slett}
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
