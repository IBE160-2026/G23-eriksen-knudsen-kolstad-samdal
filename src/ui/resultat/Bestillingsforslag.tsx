// Seksjonen Bestillingsforslag (Story 2.11, FR-17, UX-DR18, UX-DR19, DESIGN.md › Components › Bestillingsforslag).
// Alle forslagene i én liste med fast høyde og egen rulling, sortert på frigivelsesuke og så stykklisterekkefølge (det er
// rekkefølgen i `Resultat`). Ukefilteret over listen viser én uke om gangen og endrer verken tallboksene eller `Resultat`.
// «! 50 forfalt» gjør det samme som linjen for delen i Kritiske deler: ruller tabellen til delen og flytter fokus til
// cellen med delens tidligste eksepsjon. Et klikk andre steder på raden gjør ingenting.

import { useLayoutEffect, useMemo, useRef, useState, type ReactNode, type UIEvent } from 'react'
import type { Bestillingsforslag as Forslag, Eksepsjon, Kjoring, Resultat } from '../../domene/typer.ts'
import { useTilstand } from '../../app/tilstand-handlinger.ts'
import { formaterTall, resultat as tekster } from '../../tekster/nb.ts'
import { antallPerUke, filtrerUke, maalerader, synligeRader, VIRTUALISER_OVER } from './forslag-modell.ts'
import { Markor } from './Markor.tsx'

type Props = {
  kjoring: Kjoring
  resultat: Resultat
  /** Ruller tabellen til delen og flytter fokus til cellen med den tidligste eksepsjonen (Story 2.10). */
  onHopp: (varenummer: string) => void
}

/** Antall rader som får plass uten rulling. Over det ruller listen i sitt eget område. */
const MAKS_SYNLIGE_RADER = 10

export function Bestillingsforslag({ kjoring, resultat, onHopp }: Props) {
  const t = tekster.bestillingsforslag
  const forslag = resultat.bestillingsforslag
  const [valgtUke, setValgtUke] = useState<number | null>(null)
  const rot = useRef<HTMLDivElement>(null)
  const alleUkerKnapp = useRef<HTMLButtonElement>(null)
  const liste = useRef<HTMLDivElement>(null)
  // Rulleposisjon, høyden på området og høyden på en rad. Radene måles i nettleseren, så tabellen og de tegnede radene stemmer.
  const [rull, setRull] = useState({ topp: 0, hoyde: 360, rad: 33 })
  const { send } = useTilstand()

  const perUke = useMemo(() => antallPerUke(forslag, kjoring.horisont), [forslag, kjoring.horisont])
  const synlige = useMemo(() => filtrerUke(forslag, valgtUke), [forslag, valgtUke])
  // Eksepsjonene per del, for symbolet ved beskrivelsen. En kritisk del har minst én.
  const eksepsjonerPerDel = useMemo(() => {
    const per = new Map<string, Eksepsjon[]>()
    for (const e of resultat.eksepsjoner) per.set(e.varenummer, [...(per.get(e.varenummer) ?? []), e])
    return per
  }, [resultat.eksepsjoner])
  // De bredeste forslagene blant alle, til målerade under listen. Kolonnene får da samme bredde uansett uke (avvik A17).
  const maal = useMemo(() => {
    const markorer = new Map([...eksepsjonerPerDel].map(([varenummer, liste]) => [varenummer, liste.length]))
    return maalerader(forslag, markorer, { forfalt: t.forfalt, tall: formaterTall })
  }, [forslag, eksepsjonerPerDel, t])

  // Høyden er fast og regnes ut av alle forslagene, ikke de som vises, så siden ikke hopper når Kari bytter uke.
  // Variabelen står på roten, som ikke fjernes når en uke uten forslag er valgt. Området under arver den.
  useLayoutEffect(() => {
    rot.current?.style.setProperty('--antall-rader', String(Math.min(forslag.length, MAKS_SYNLIGE_RADER)))
  }, [forslag.length])

  // Over `VIRTUALISER_OVER` forslag tegnes bare radene i området og en buffer (NFR-5). Resten er to tomme rader som holder høyden.
  const virtuell = synlige.length > VIRTUALISER_OVER
  const vindu = synligeRader(synlige.length, rull.topp, rull.hoyde, rull.rad)
  useLayoutEffect(() => {
    const element = liste.current
    if (element === null) return
    const rad = element.querySelector('tbody tr:not(.forslag-avstand)')?.getBoundingClientRect().height ?? 0
    const hoyde = element.clientHeight
    setRull((forrige) => (rad > 0 && (forrige.rad !== rad || forrige.hoyde !== hoyde) ? { ...forrige, rad, hoyde } : forrige))
  }, [synlige.length, valgtUke])

  if (forslag.length === 0) {
    return (
      <div className="informasjonsboks">
        <p>{t.ingen}</p>
      </div>
    )
  }

  /** Bytter uke og kunngjør det i appens statusregion, så skjermleseren hører det også når to uker har like mange forslag. */
  function velgUke(uke: number | null) {
    setValgtUke(uke)
    setRull((forrige) => ({ ...forrige, topp: 0 }))
    if (liste.current !== null) liste.current.scrollTop = 0
    const antall = uke === null ? forslag.length : (perUke[uke - 1] ?? 0)
    send({ type: 'VIS_STATUSMELDING', melding: t.kunngjoring(uke, antall, forslag.length) })
  }

  /**
   * Cellene i en rad. I målerade ligger innholdet i en usynlig blokk med høyde 0, så raden ikke synes, men bredden teller
   * med i kolonnene i alle nettlesere (`visibility: collapse` på raden gjør ikke det i Firefox). Knappen kan ikke få fokus.
   */
  function celler(f: Forslag, maalerad = false) {
    const inni = (innhold: ReactNode) => (maalerad ? <div className="forslag-maal-innhold">{innhold}</div> : innhold)
    return (
      <>
        <td>{inni(f.frigivelsesuke)}</td>
        <td className="forslag-varenummer">{inni(f.varenummer)}</td>
        <td>
          {inni(
            <span className="forslag-beskrivelse">
              {f.beskrivelse}
              {eksepsjonerPerDel.get(f.varenummer)?.map((e, i) => <Markor key={`${e.kode}-${i}`} eksepsjon={e} />)}
            </span>,
          )}
        </td>
        <td className="forslag-tall forslag-mengde">{inni(formaterTall(f.mengde))}</td>
        <td>{inni(<span className="art-merke">{t.art[f.art]}</span>)}</td>
        <td>
          {f.forfaltMengde > 0 &&
            inni(
              <button
                type="button"
                className="forfalt-knapp"
                aria-label={t.forfaltNavn(f.forfaltMengde, f.varenummer, f.beskrivelse)}
                tabIndex={maalerad ? -1 : undefined}
                onClick={() => onHopp(f.varenummer)}
              >
                <span aria-hidden="true">! </span>
                {t.forfalt(f.forfaltMengde)}
              </button>,
            )}
        </td>
      </>
    )
  }

  function rulles(hendelse: UIEvent<HTMLDivElement>) {
    if (!virtuell) return
    const topp = hendelse.currentTarget.scrollTop
    setRull((forrige) => {
      const for_ = synligeRader(synlige.length, forrige.topp, forrige.hoyde, forrige.rad)
      const na = synligeRader(synlige.length, topp, forrige.hoyde, forrige.rad)
      return for_.fra === na.fra && for_.til === na.til ? forrige : { ...forrige, topp }
    })
  }

  const uker = Array.from({ length: kjoring.horisont }, (_, i) => i + 1)
  return (
    <div className="bestillingsforslag" ref={rot}>
      <p className="forslag-hjelp">{t.hjelp}</p>

      <div className="ukefilter" role="group" aria-label={t.filterNavn}>
        <button
          type="button"
          className="ukechip"
          aria-pressed={valgtUke === null}
          aria-label={t.ukeknapp(t.alleUker, forslag.length)}
          ref={alleUkerKnapp}
          onClick={() => velgUke(null)}
        >
          {t.alleUker} <span className="ukechip-antall">{formaterTall(forslag.length)}</span>
        </button>
        {uker.map((uke) => (
          <button
            key={uke}
            type="button"
            className="ukechip"
            aria-pressed={valgtUke === uke}
            aria-label={t.ukeknapp(t.uke(uke), perUke[uke - 1] ?? 0)}
            onClick={() => velgUke(uke)}
          >
            {t.uke(uke)} <span className="ukechip-antall">{formaterTall(perUke[uke - 1] ?? 0)}</span>
          </button>
        ))}
      </div>

      {/* Plassen er reservert hele tiden, så innholdet under ikke flytter seg når linjen kommer og går. */}
      <p className="filterstatus filterstatus-plass">
        {valgtUke !== null && (
          <>
            {synlige.length === 0 ? t.ingenIUke(valgtUke) : t.viser(synlige.length, forslag.length)} ·{' '}
            <button
              type="button"
              className="lenkeknapp"
              onClick={() => {
                velgUke(null)
                // Knappen fjernes sammen med linjen, så fokus flyttes til «Alle uker» og tastaturbrukeren beholder plassen sin.
                alleUkerKnapp.current?.focus()
              }}
            >
              {t.visAlleUker}
            </button>
          </>
        )}
      </p>

      {synlige.length > 0 && (
        // Egen rulling. Området er et tabulatorstopp, så tastaturet kan rulle det også når ingen rad har en knapp.
        <div className="forslagomrade" role="region" aria-label={t.listeNavn} tabIndex={0} ref={liste} onScroll={rulles}>
          <table className="forslagtabell" aria-rowcount={virtuell ? synlige.length + 1 : undefined}>
            <thead>
              <tr>
                <th scope="col">{t.kolonner.uke}</th>
                <th scope="col">{t.kolonner.varenummer}</th>
                <th scope="col">{t.kolonner.beskrivelse}</th>
                <th scope="col" className="forslag-tall">
                  {t.kolonner.mengde}
                </th>
                <th scope="col">{t.kolonner.art}</th>
                <th scope="col">{t.kolonner.forfalt}</th>
              </tr>
            </thead>
            <tbody>
              {virtuell && vindu.fra > 0 && (
                <tr className="forslag-avstand" aria-hidden="true">
                  <td colSpan={6} style={{ height: vindu.fra * rull.rad }} />
                </tr>
              )}
              {synlige.slice(vindu.fra, vindu.til).map((f, plass) => {
                const indeks = vindu.fra + plass
                return (
                <tr
                  key={`${f.varenummer}-${f.frigivelsesuke}-${indeks}`}
                  className={f.frigivelsesuke === 1 ? 'forslag-uke1' : undefined}
                  aria-rowindex={virtuell ? indeks + 2 : undefined}
                >
                  {celler(f)}
                </tr>
                )
              })}
              {virtuell && vindu.til < synlige.length && (
                <tr className="forslag-avstand" aria-hidden="true">
                  <td colSpan={6} style={{ height: (synlige.length - vindu.til) * rull.rad }} />
                </tr>
              )}
            </tbody>
            {/* Målerade: de bredeste forslagene blant alle, usynlige og uten høyde. De teller med når nettleseren regner ut
                kolonnebreddene. Derfor står kolonnene stille når Kari bytter uke eller ruller (avvik A17). */}
            <tfoot className="forslag-maal" aria-hidden="true">
              {maal.map((f, i) => (
                <tr key={`${f.varenummer}-${f.frigivelsesuke}-${i}`}>{celler(f, true)}</tr>
              ))}
            </tfoot>
          </table>
        </div>
      )}
    </div>
  )
}
