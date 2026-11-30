// Resultattabellen (Story 2.7, FR-14–FR-16, AD-14, UX-DR21, UX-DR23, UX-DR24).
// Én <table> med seks rader per del og H ukekolonner, eksepsjonsmarkører i riktig celle, tegnforklaring,
// valgt celle og filteret «Vis bare kritiske deler», med tastaturstyringen fra Story 2.9. Peking gjør ingenting annet enn
// en liten endring i ramme eller bakgrunn (FR-18).
//
// Forklaringspanelet (Story 3.2): klikk, Enter eller mellomrom på en celle, et radnavn eller delens felt setter
// forklaringsmålet (`mal`) og åpner panelet. `mal` er én tilstand ved siden av `valgt`, så valgt celle og tastaturet fra
// Epic 2 virker som før. Mens panelet er åpent, følger målet fokus. Esc eller «Lukk» lukker og setter fokus tilbake.

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type Ref,
} from 'react'
import type { Kjoring, Resultat } from '../../domene/typer.ts'
import type { Henvisning } from '../../tekster/forklaring.ts'
import { resultat as tekster } from '../../tekster/nb.ts'
import { Forklaringspanel } from '../forklaringspanel/Forklaringspanel.tsx'
import { DelTbody } from './DelTbody.tsx'
import { EKSEPSJONSVISNING, KODER } from './eksepsjonsvisning.ts'
import { rullInnIBildet, rullTilDel } from './rull.ts'
import {
  eksepsjonerFor,
  erLik,
  flytt,
  forstePlass,
  grupperMarkorer,
  henvisningsplass,
  hoppPlass,
  KOLONNE_FELT,
  KOLONNE_FORSTE_UKE,
  malFraPlass,
  markorerFor,
  plassFraMal,
  RADER,
  synligeDeler,
  valgEtterFilter,
  type Forklaringsmal,
  type Rutenettplass,
  type ValgtCelle,
} from './tabell-modell.ts'

/** `id` på bildeteksten, som gir tabellområdet navn. */
const BILDETEKST_ID = 'resultattabell-bildetekst'

function Tegnforklaring() {
  const t = tekster.tabell
  return (
    <ul className="tegnforklaring" aria-label={t.tegnforklaring.navn}>
      {KODER.map((kode) => (
        <li key={kode}>
          <span className={`markor ${EKSEPSJONSVISNING[kode].klasse}`} aria-hidden="true">
            {EKSEPSJONSVISNING[kode].symbol}
          </span>{' '}
          {t.eksepsjonsnavn[kode]}
        </li>
      ))}
      <li>
        <span className="kritisk-flagg">
          <span aria-hidden="true">●</span> {t.tegnforklaring.kritiskDel}
        </span>
      </li>
      <li>
        <span className="eksempel-valgt-celle" aria-hidden="true" /> {t.tegnforklaring.valgtCelle}
      </li>
    </ul>
  )
}

/** Det andre deler av siden kan be tabellen om (Story 2.10: hopp fra kritiske deler, og fra forfalt mengde i Story 2.11). */
export type Tabellstyring = {
  /** Ruller til delen, flytter fokus til cellen med delens tidligste eksepsjon og markerer delen kort. */
  hoppTilDel: (varenummer: string) => void
}

/** Hvor lenge delen er markert etter et hopp, i ms. */
const MARKERING_MS = 1600

type Props = { kjoring: Kjoring; resultat: Resultat; ref?: Ref<Tabellstyring> }

export function Resultattabell({ kjoring, resultat, ref }: Props) {
  const t = tekster.tabell
  const [bareKritiske, setBareKritiske] = useState(false)
  const [valgt, setValgt] = useState<ValgtCelle | null>(null)

  const markorer = useMemo(() => grupperMarkorer(resultat.eksepsjoner), [resultat.eksepsjoner])
  const uker = useMemo(() => Array.from({ length: kjoring.horisont }, (_, i) => i + 1), [kjoring.horisont])
  const synlige = useMemo(() => synligeDeler(resultat, bareKritiske), [resultat, bareKritiske])
  const harKritiske = resultat.kritiskeDeler.length > 0

  const velg = useCallback((celle: ValgtCelle) => setValgt(celle), [])
  // Forklaringspanelet (Story 3.2): det panelet forklarer, eller null når det er lukket.
  const [mal, setMal] = useState<Forklaringsmal | null>(null)
  /** Mens panelet er åpent: målet følger cellen med fokus, og en celle blir også valgt celle. Stabil, så `hoppTilDel` kan bruke den. */
  const folgMal = useCallback((ny: Rutenettplass) => {
    const nyttMal = malFraPlass(ny)
    if (nyttMal === null) return
    setMal(nyttMal)
    if (nyttMal.type === 'CELLE') setValgt({ varenummer: nyttMal.varenummer, rad: nyttMal.rad, uke: nyttMal.uke })
  }, [])
  // Målet, lest av `hoppTilDel` (som er memoisert) og av tilbakekallene til panelet.
  const malNaa = useRef<Forklaringsmal | null>(null)
  // Satt når panelet åpnes på en celle: cellen rulles inn i bildet etter at panelet er lagt ut og tabellen har smalnet.
  const skalRulleTilMal = useRef(false)

  const filterboks = useRef<HTMLInputElement>(null)
  // Tastaturstyringen (Story 2.9): én tabulatorstopp for hele tabellen (roving tabindex), og fokus flyttes med piltaster.
  const [aktiv, setAktiv] = useState<Rutenettplass | null>(null)
  const omraade = useRef<HTMLDivElement>(null)
  const skalFokusere = useRef(false)
  const skalRulleTilDel = useRef(false)
  // `n` teller hoppene, så et nytt hopp til samme del starter markeringen og tidtakeren på nytt.
  const [markert, setMarkert] = useState<{ varenummer: string; n: number } | null>(null)
  const antallHopp = useRef(0)
  const varenumre = useMemo(() => synlige.map((del) => del.del.varenummer), [synlige])
  // Skjules delen med tabulatorstoppet av filteret, flytter stoppet til første del som vises.
  const plass = useMemo(
    () => (aktiv !== null && varenumre.includes(aktiv.varenummer) ? aktiv : forstePlass(varenumre)),
    [aktiv, varenumre],
  )

  useLayoutEffect(() => {
    if (!skalFokusere.current || plass === null || omraade.current === null) return
    skalFokusere.current = false
    const del = omraade.current.querySelector(`tbody[data-del="${CSS.escape(plass.varenummer)}"]`)
    const celle = del?.querySelector(
      plass.k === KOLONNE_FELT ? '[data-k="0"]' : `[data-r="${plass.r}"][data-k="${plass.k}"]`,
    )
    if (!(celle instanceof HTMLElement)) return
    celle.focus({ preventScroll: true })
    if (skalRulleTilDel.current && del instanceof HTMLElement) {
      skalRulleTilDel.current = false
      rullTilDel(del, omraade.current)
    }
    rullInnIBildet(celle, omraade.current)
  }, [plass])

  // Målet og tabulatorstoppet slik de er nå, for tilbakekallene som er stabile (`lukk`, `hoppTilDel`).
  const plassNaa = useRef<Rutenettplass | null>(null)
  useLayoutEffect(() => {
    plassNaa.current = plass
  }, [plass])

  useLayoutEffect(() => {
    malNaa.current = mal
    if (!skalRulleTilMal.current || mal === null || omraade.current === null) return
    skalRulleTilMal.current = false
    const sted = plassFraMal(mal, plassNaa.current)
    const del = omraade.current.querySelector(`tbody[data-del="${CSS.escape(sted.varenummer)}"]`)
    const celle = del?.querySelector(sted.k === KOLONNE_FELT ? '[data-k="0"]' : `[data-r="${sted.r}"][data-k="${sted.k}"]`)
    if (celle instanceof HTMLElement) rullInnIBildet(celle, omraade.current)
  }, [mal])

  // Delen er markert kort etter et hopp. Tidtakeren ryddes bort når tabellen forsvinner eller en ny markering starter.
  useEffect(() => {
    if (markert === null) return
    const tidtaker = setTimeout(() => setMarkert(null), MARKERING_MS)
    return () => clearTimeout(tidtaker)
  }, [markert])

  useImperativeHandle(
    ref,
    () => ({
      hoppTilDel(varenummer) {
        const mal = hoppPlass(resultat.eksepsjoner, varenummer)
        if (mal === null) return
        skalFokusere.current = true
        skalRulleTilDel.current = true
        setAktiv(mal)
        setMarkert({ varenummer, n: ++antallHopp.current })
        // Er panelet åpent, følger målet cellen hoppet lander i. Å åpne panelet ved hoppet er Story 3.3.
        if (malNaa.current !== null) folgMal(mal)
      },
    }),
    [resultat.eksepsjoner, folgMal],
  )

  /** Cellen et element står i. Delens felt husker raden Kari kom fra. */
  function plassFra(element: Element): Rutenettplass | null {
    const celle = element.closest('[data-k]')
    const varenummer = celle?.closest('tbody')?.dataset.del
    if (!(celle instanceof HTMLElement) || varenummer === undefined) return null
    const k = Number(celle.dataset.k)
    const r = k === KOLONNE_FELT && plass?.varenummer === varenummer ? plass.r : Number(celle.dataset.r)
    return { varenummer, r, k }
  }

  function flyttFokus(ny: Rutenettplass) {
    skalFokusere.current = true
    setAktiv(ny)
  }

  /** Åpner panelet på målet (eller bytter mål). Samlet her, så Story 3.3 og Epic 4 kan åpne det fra et hopp. */
  function apne(ny: Forklaringsmal) {
    skalRulleTilMal.current = true
    setMal(ny)
  }


  // Stabile tilbakekall, så det memoiserte panelet ikke tegnes på nytt når bare tabellen endres.
  const lukk = useCallback(() => {
    const naa = malNaa.current
    if (naa === null) return
    setMal(null)
    // Fokus tilbake på elementet målet står på. Delens felt beholder raden når fokus står i samme del.
    skalFokusere.current = true
    setAktiv(plassFraMal(naa, plassNaa.current))
  }, [])

  const folgHenvisning = useCallback((henvisning: Henvisning) => {
    const celle: ValgtCelle = { varenummer: henvisning.varenummer, rad: henvisning.rad, uke: henvisning.uke }
    setValgt(celle)
    setMal({ type: 'CELLE', ...celle })
    skalFokusere.current = true
    setAktiv(henvisningsplass(celle))
  }, [])

  function tast(hendelse: KeyboardEvent<HTMLTableElement>) {
    if (hendelse.altKey || hendelse.metaKey || hendelse.shiftKey) return
    const naa = plassFra(hendelse.target as Element)
    if (naa === null) return
    if (hendelse.key === 'Escape' && mal !== null) {
      hendelse.preventDefault()
      lukk()
      return
    }
    if (hendelse.key === 'Enter' || hendelse.key === ' ') {
      // Mellomrom skal ikke rulle siden, heller ikke på radnavnet og delens felt.
      hendelse.preventDefault()
      const rad = RADER[naa.r]
      if (naa.k >= KOLONNE_FORSTE_UKE && rad !== undefined) setValgt({ varenummer: naa.varenummer, rad, uke: naa.k - 1 })
      const nyttMal = malFraPlass(naa)
      if (nyttMal !== null) apne(nyttMal)
      return
    }
    const ny = flytt(naa, hendelse.key, hendelse.ctrlKey, varenumre, kjoring.horisont)
    if (ny === null) return
    hendelse.preventDefault() // Piltastene og PgUp/PgDn skal ikke rulle siden. Rullingen styres av rullInnIBildet.
    if (!erLik(ny, naa)) {
      flyttFokus(ny)
      if (mal !== null) folgMal(ny)
    }
  }

  // Klikk på en celle flytter tabulatorstoppet og fokus dit, så tastaturet fortsetter derfra, og åpner panelet.
  // Valgt celle settes av DelTbody (`onVelg`) som før.
  function klikk(hendelse: MouseEvent<HTMLTableElement>) {
    const ny = plassFra(hendelse.target as Element)
    if (ny === null) return
    if (!erLik(ny, plass)) flyttFokus(ny)
    const nyttMal = malFraPlass(ny)
    if (nyttMal !== null) apne(nyttMal)
  }

  function byttFilter(pa: boolean) {
    setBareKritiske(pa)
    // Valgt celle i en del som skjules, nullstilles, og panelet lukkes (UX-DR24). Filteret endres aldri av panelet (G1).
    setValgt((forrige) => valgEtterFilter(forrige, synligeDeler(resultat, pa)))
    setMal((forrige) => valgEtterFilter(forrige, synligeDeler(resultat, pa)))
  }

  const malDel = useMemo(() => (mal === null ? undefined : resultat.deler.find((d) => d.del.varenummer === mal.varenummer)), [mal, resultat.deler])
  const malEksepsjoner = useMemo(() => (mal === null ? [] : eksepsjonerFor(mal, resultat.eksepsjoner)), [mal, resultat.eksepsjoner])
  const synligeSett = useMemo(() => new Set(varenumre), [varenumre])

  const { beskrivelse, varenummer } = kjoring.ferdigprodukt
  return (
    <div className="resultattabell">
      <div className="tabellverktoy">
        <Tegnforklaring />
        {harKritiske && (
          <label className="tabellfilter">
            <input ref={filterboks} type="checkbox" checked={bareKritiske} onChange={(hendelse) => byttFilter(hendelse.target.checked)} />{' '}
            {t.filter.bareKritiske}
          </label>
        )}
      </div>
      {bareKritiske && (
        <p className="filterstatus">
          {t.filter.viser(synlige.length, resultat.deler.length)} ·{' '}
          <button type="button" className="lenkeknapp" onClick={() => {
              byttFilter(false)
              // Knappen fjernes sammen med linjen, så fokus flyttes til avkrysningsboksen og tastaturbrukeren beholder plassen sin.
              filterboks.current?.focus()
            }}>
            {t.filter.visAlle}
          </button>
        </p>
      )}
      {/* Egen rulling i begge retninger. Tabulatorstoppet står i tabellen (rutenettet). tabIndex -1 hindrer at Firefox, som gjør rullbare områder fokuserbare, får et eget stopp foran cellen. */}
      {/* Regionen har navn etter bildeteksten og ikke etter overskriften, så skjermleseren ikke finner to landemerker som heter «Resultattabell». */}
      <div className="tabellomrade" role="region" aria-labelledby={BILDETEKST_ID} tabIndex={-1} ref={omraade}>
        <table className="resultattabell-tabell" role="grid" onKeyDown={tast} onClick={klikk}>
          <caption id={BILDETEKST_ID}>{t.bildetekst(beskrivelse, varenummer, kjoring.horisont)}</caption>
          <thead>
            <tr>
              <td className="tabellhjorne" colSpan={2} />
              {uker.map((uke) => (
                <th
                  key={uke}
                  scope="col"
                  className={[uke === 1 ? 'uke-1' : '', valgt?.uke === uke ? 'uke-valgt' : ''].join(' ').trim() || undefined}
                >
                  <span className="skjult-visuelt">{t.ukeOrd} </span>
                  {uke}
                </th>
              ))}
            </tr>
          </thead>
          {synlige.map((del) => (
            <DelTbody
              key={del.del.varenummer}
              del={del}
              markorer={markorerFor(markorer, del.del.varenummer)}
              uker={uker}
              valgtRad={valgt?.varenummer === del.del.varenummer ? valgt.rad : null}
              valgtUke={valgt?.varenummer === del.del.varenummer ? valgt.uke : null}
              aktivR={plass?.varenummer === del.del.varenummer ? plass.r : null}
              aktivK={plass?.varenummer === del.del.varenummer ? plass.k : null}
              markert={markert?.varenummer === del.del.varenummer}
              onVelg={velg}
            />
          ))}
        </table>
      </div>
      {mal !== null && malDel !== undefined && (
        <Forklaringspanel
          mal={mal}
          del={malDel}
          deler={resultat.deler}
          eksepsjoner={malEksepsjoner}
          synlige={synligeSett}
          onLukk={lukk}
          onHenvisning={folgHenvisning}
        />
      )}
    </div>
  )
}
