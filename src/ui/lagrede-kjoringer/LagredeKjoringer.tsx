// Lagrede kjøringer (Story 4.4, FR-19, FR-21, NFR-10, UX-DR30, EXPERIENCE.md › Komponenter › Lagrede kjøringer).
//
// Én linje per ferdigprodukt: beskrivelse, varenummer i Mono, tidspunkt og «Slett». «Slett» spør i linjen selv, aldri med
// `confirm()` eller en modal: en gruppe med spørsmålet som navn, «Slett» og «Avbryt», med fokus på «Avbryt». «Avbryt» (og
// Esc) lukker spørsmålet og setter fokus tilbake på «Slett».
//
// Når kjøringen er slettet, står meldingen øverst på siden og kunngjøres én gang, gjennom statusregionen (L2). Fokus går
// til «Slett» i linjen som nå står på samme plass (eller linjen over), og til h1 når listen er tom. Vises den slettede
// kjøringen på Resultat, fjernes den derfra også (D2). Feiler slettingen, er listen uendret, og fokus går tilbake til «Slett».
//
// Tillater ikke nettleseren lagring, sier siden det, i stedet for «Ingen lagrede kjøringer ennå.» (L4, Carmens kontroll).

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { useKunngjoring } from '../../app/kunngjoring.ts'
import { NETTLESERENS_KJORINGER, type LagredeKjoringerKilde } from '../../app/lagrede-kjoringer.ts'
import { useTilstand } from '../../app/tilstand-handlinger.ts'
import type { LagretKjoring } from '../../domene/typer.ts'
import { felles, formaterTidspunkt, lagringOgEksport } from '../../tekster/nb.ts'

const t = lagringOgEksport.lagredeKjoringer

export function LagredeKjoringer({ kilde = NETTLESERENS_KJORINGER }: { kilde?: LagredeKjoringerKilde }) {
  const { send } = useTilstand()
  const { kunngjor } = useKunngjoring()
  /** Null når nettleseren ikke tillater lagring (L4). */
  const [kjoringer, setKjoringer] = useState<LagretKjoring[] | null>(() => kilde.hent())
  /** Varenummeret til linjen som spør om sletting, eller null. */
  const [sporsmal, setSporsmal] = useState<string | null>(null)
  const [melding, setMelding] = useState<string | null>(null)
  const slettKnapper = useRef(new Map<string, HTMLButtonElement>())
  const avbrytKnapp = useRef<HTMLButtonElement>(null)
  const overskrift = useRef<HTMLHeadingElement>(null)
  const sporsmalId = useId()
  /** Hvor fokus skal når spørsmålet er lukket: varenummeret til en «Slett», null for h1, eller undefined for ingen flytting. */
  const fokusTil = useRef<string | null | undefined>(undefined)

  // Fokus starter på «Avbryt» når spørsmålet åpnes (UX-DR30).
  useEffect(() => {
    if (sporsmal !== null) avbrytKnapp.current?.focus()
  }, [sporsmal])

  // Når spørsmålet er lukket (Avbryt, Esc eller sletting), og listen er tegnet på nytt.
  useEffect(() => {
    if (sporsmal !== null || fokusTil.current === undefined) return
    const til = fokusTil.current
    fokusTil.current = undefined
    if (til === null) overskrift.current?.focus()
    else slettKnapper.current.get(til)?.focus()
  }, [sporsmal, kjoringer])

  function avbryt(varenummer: string) {
    fokusTil.current = varenummer
    setSporsmal(null)
  }

  function slett(varenummer: string) {
    const ok = kilde.slett(varenummer)
    if (ok) {
      const plass = (kjoringer ?? []).findIndex((k) => k.ferdigprodukt.varenummer === varenummer)
      const nye = kilde.hent()
      fokusTil.current = (nye?.[plass] ?? nye?.[plass - 1])?.ferdigprodukt.varenummer ?? null
      setKjoringer(nye)
      send({ type: 'SLETTET_LAGRET_KJORING', varenummer })
    } else {
      // Listen er uendret (L5), så «Slett» står der fortsatt.
      fokusTil.current = varenummer
    }
    const tekst = ok ? t.slettet : t.kunneIkkeSlette
    setSporsmal(null)
    setMelding(tekst)
    kunngjor(tekst)
  }

  function tast(hendelse: KeyboardEvent<HTMLDivElement>, varenummer: string) {
    if (hendelse.key !== 'Escape') return
    hendelse.preventDefault()
    avbryt(varenummer)
  }

  return (
    <section className="visning">
      <title>{felles.sidetittel(felles.visninger.lagredeKjoringer)}</title>
      <h1 tabIndex={-1} ref={overskrift}>
        {felles.visninger.lagredeKjoringer}
      </h1>
      {melding !== null && <p className="lagrede-melding">{melding}</p>}
      {kjoringer === null || kjoringer.length === 0 ? (
        <div className="informasjonsboks">
          <p>{kjoringer === null ? t.blokkert : t.ingen}</p>
        </div>
      ) : (
        <ul className="lagrede-kjoringer">
          {kjoringer.map(({ ferdigprodukt: { varenummer, beskrivelse }, tidspunkt }) => (
            <li key={varenummer} className="lagret-kjoring">
              {sporsmal === varenummer ? (
                <div
                  className="lagret-kjoring-sporsmal"
                  role="group"
                  aria-labelledby={sporsmalId}
                  onKeyDown={(hendelse) => tast(hendelse, varenummer)}
                >
                  <p id={sporsmalId}>{t.bekreft(beskrivelse, varenummer)}</p>
                  <div className="lagret-kjoring-knapper">
                    <button type="button" className="knapp" aria-label={t.slettNavn(beskrivelse, varenummer)} onClick={() => slett(varenummer)}>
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
