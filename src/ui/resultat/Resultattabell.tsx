// Resultattabellen (Story 2.7, FR-14–FR-16, AD-14, UX-DR21, UX-DR23, UX-DR24).
// Én <table> med seks rader per del og H ukekolonner, eksepsjonsmarkører i riktig celle, tegnforklaring,
// valgt celle og filteret «Vis bare kritiske deler», med tastaturstyringen fra Story 2.9. Peking gjør ingenting annet enn
// en liten endring i ramme eller bakgrunn (FR-18).
//
// Forklaringspanelet (Story 3.2): klikk, Enter eller mellomrom på en celle, et radnavn eller delens felt setter
// forklaringsmålet (`mal`) og åpner panelet. `mal` er én tilstand ved siden av `valgt`, så valgt celle og tastaturet fra
// Epic 2 virker som før. Mens panelet er åpent, følger målet fokus. Esc eller «Lukk» lukker og setter fokus tilbake.
//
// Virtualisering (GitHub #51, NFR-5, tiltak 2 i UX-DR35): over `VIRTUALISER_OVER_DELER` synlige deler tegnes bare delene i
// rulleområdet, en buffer og delen med tabulatorstoppet. Resten er tomme fyllrader som holder høyden, og tabellen får
// `aria-rowcount` og radene `aria-rowindex`. Delhøydene måles i nettleseren etter tegning.

import {
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type Ref,
  type UIEvent,
} from 'react'
import type { Eksepsjon, Kjoring, Resultat } from '../../domene/typer.ts'
import { Tilstandskontekst } from '../../app/tilstand-handlinger.ts'
import type { Henvisning } from '../../tekster/forklaring.ts'
import { formaterTall, resultat as tekster } from '../../tekster/nb.ts'
import { Forklaringspanel, PANELOVERSKRIFT_ID } from '../forklaringspanel/Forklaringspanel.tsx'
import { DelTbody } from './DelTbody.tsx'
import { EKSEPSJONSVISNING, KODER } from './eksepsjonsvisning.ts'
import { ARK_MEDIA, rullInnIBildet, rullTilDel } from './rull.ts'
import {
  andreEksepsjoner,
  delhoyder,
  delvindu,
  eksepsjonerFor,
  eksepsjonsplass,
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
  sammeDeler,
  snitt,
  synligeDeler,
  ukebredde,
  ukeinnhold,
  valgEtterFilter,
  VIRTUALISER_OVER_DELER,
  type Forklaringsmal,
  type Rutenettplass,
  type ValgtCelle,
} from './tabell-modell.ts'

/** `id` på bildeteksten, som gir tabellområdet navn. */
const BILDETEKST_ID = 'resultattabell-bildetekst'
/** `id` på hjelpeteksten over tabellen, som tabellen viser til med `aria-describedby` (SM-3, forslag 2). */
const HJELP_ID = 'resultattabell-hjelp'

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
  /**
   * Hopper til en bestemt celle eller til delens felt, og åpner panelet der (Story 4.3: endringslisten). Skjuler filteret
   * «Vis bare kritiske deler» delen, slås filteret av, så cellen finnes. Gir true når filteret ble slått av.
   */
  hoppTil: (plass: Rutenettplass) => boolean
}

/** Rulleposisjonen i tabellkroppen (under bildeteksten og ukeoverskriften) og høyden på rulleområdet, i px. */
type Rulling = { topp: number; hoyde: number }

function lesRulling(omraade: HTMLElement): Rulling {
  const caption = omraade.querySelector('caption')
  const thead = omraade.querySelector('thead')
  const kropp = (caption?.getBoundingClientRect().height ?? 0) + (thead?.getBoundingClientRect().height ?? 0)
  return { topp: omraade.scrollTop - kropp, hoyde: omraade.clientHeight }
}

/** En tom rad som holder plassen til delene som ikke er tegnet. Høyden settes med `style` (CSSOM, tillatt av CSP-en). */
function Fyllrad({ hoyde, kolonner }: { hoyde: number; kolonner: number }) {
  return (
    <tbody className="tabellfyll" aria-hidden="true">
      <tr>
        <td colSpan={kolonner} style={{ height: hoyde }} />
      </tr>
    </tbody>
  )
}

/** Hvor lenge delen er markert etter et hopp, i ms. */
const MARKERING_MS = 1600
/** Pausen mellom at statusregionen tømmes og «Forklaringen er lukket.» settes, så meldingen leses også andre gang (som i NyKjoring). */
const LUKKET_PAUSE_MS = 50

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

  // Virtualiseringen (GitHub #51). Delhøydene måles per varenummer, og ikke målte deler regnes med et estimat.
  const virtuell = synlige.length > VIRTUALISER_OVER_DELER
  const [maalte, setMaalte] = useState<ReadonlyMap<string, number>>(() => new Map())
  // Høyden ikke målte deler regnes med. Settes bare første gang noe er målt, så innholdet ikke flytter seg ved nye målinger.
  const [estimat, setEstimat] = useState<number | null>(null)
  const [rulling, setRulling] = useState<Rulling>({ topp: 0, hoyde: 600 })
  const hoyder = useMemo(
    () => (virtuell ? delhoyder(varenumre, maalte, estimat) : []),
    [virtuell, varenumre, maalte, estimat],
  )
  // Faste ukekolonner (Carmens funn i PR #54): minstebredden regnes ut fra alle delene i resultatet, så kolonnene ikke
  // endrer bredde når andre deler tegnes ved rulling eller når filteret slås av og på. Under grensen er tabellen som før.
  const breddeIUke = useMemo(
    () => (virtuell ? ukeinnhold(resultat.deler, markorer, kjoring.horisont, formaterTall).map(ukebredde) : null),
    [virtuell, resultat.deler, markorer, kjoring.horisont],
  )
  const plassIndeks = plass === null ? null : varenumre.indexOf(plass.varenummer)
  const vindu = useMemo(
    () => (virtuell ? delvindu(hoyder, rulling.topp, rulling.hoyde, plassIndeks) : null),
    [virtuell, hoyder, rulling, plassIndeks],
  )

  // Etter tegning: mål delene som er tegnet, og les rulleposisjonen (den kan ha endret seg uten rulling, for eksempel når
  // filteret gjør tabellen kortere). Tilstanden settes bare når noe har endret seg, så det ikke blir løkker.
  useLayoutEffect(() => {
    const element = omraade.current
    if (vindu === null || element === null) return
    let neste: Map<string, number> | null = null
    for (const del of element.querySelectorAll<HTMLElement>('tbody.del')) {
      const varenummer = del.dataset.del
      const hoyde = del.getBoundingClientRect().height
      if (varenummer === undefined || hoyde <= 0) continue
      const forrige = maalte.get(varenummer)
      if (forrige !== undefined && Math.abs(forrige - hoyde) < 0.5) continue
      neste ??= new Map(maalte)
      neste.set(varenummer, hoyde)
    }
    if (neste !== null) {
      setMaalte(neste)
      if (estimat === null) setEstimat(snitt(neste))
    }
    const na = lesRulling(element)
    setRulling((forrige) => (Math.abs(forrige.topp - na.topp) < 0.5 && forrige.hoyde === na.hoyde ? forrige : na))
  }, [vindu, maalte, estimat])

  // Området kan endre høyde uten rulling (vinduet endrer størrelse, zoom, `max-height` med `100vh`). Da leses rullingen på
  // nytt, så bunnen ikke viser tomme fyllrader til Kari ruller.
  useEffect(() => {
    const element = omraade.current
    if (!virtuell || element === null) return
    const observator = new ResizeObserver(() => {
      const na = lesRulling(element)
      setRulling((forrige) => (Math.abs(forrige.topp - na.topp) < 0.5 && forrige.hoyde === na.hoyde ? forrige : na))
    })
    observator.observe(element)
    return () => observator.disconnect()
  }, [virtuell])

  // Rulling gir ny tilstand bare når et annet sett med deler skal tegnes.
  function rulles(hendelse: UIEvent<HTMLDivElement>) {
    if (!virtuell) return
    const na = lesRulling(hendelse.currentTarget)
    setRulling((forrige) =>
      forrige.hoyde === na.hoyde &&
      sammeDeler(delvindu(hoyder, forrige.topp, forrige.hoyde, plassIndeks), delvindu(hoyder, na.topp, na.hoyde, plassIndeks))
        ? forrige
        : na,
    )
  }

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
    () => {
      const hoppTil = (mal: Rutenettplass) => {
        const varenummer = mal.varenummer
        // Uten filteret er alle delene synlige, så en skjult del betyr at filteret er på.
        const slattAv = !varenumre.includes(varenummer)
        if (slattAv) setBareKritiske(false)
        skalFokusere.current = true
        skalRulleTilDel.current = true
        setAktiv(mal)
        setMarkert({ varenummer, n: ++antallHopp.current })
        // Hoppet åpner panelet på cellen det lander i (Story 3.3), eller bytter målet når det alt er åpent.
        // Fokus blir i tabellen, og cellen rulles inn i bildet når panelet har lagt seg ut (skalRulleTilMal).
        skalRulleTilMal.current = true
        folgMal(mal)
        // Lander hoppet i delens felt (bare Ledetid overskrider horisont), fjernes en gammel valgt celle i samme del, så det ikke
        // står to markeringer samtidig (Story 3.3, B, Odas observasjon). Valgt celle i en annen del står uendret.
        if (mal.k === KOLONNE_FELT) setValgt((forrige) => (forrige?.varenummer === varenummer ? null : forrige))
        return slattAv
      }
      return {
        hoppTil,
        hoppTilDel(varenummer) {
          const mal = hoppPlass(resultat.eksepsjoner, varenummer)
          if (mal !== null) hoppTil(mal)
        },
      }
    },
    [resultat.eksepsjoner, folgMal, varenumre],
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


  // Statusregionen i appen. Valgfri, så tabellen kan tegnes alene i enhetstestene.
  const send = useContext(Tilstandskontekst)?.send
  const sendNaa = useRef(send)
  useLayoutEffect(() => {
    sendNaa.current = send
  }, [send])
  const kunngjoring = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(kunngjoring.current), [])

  // Stabile tilbakekall, så det memoiserte panelet ikke tegnes på nytt når bare tabellen endres.
  const lukk = useCallback((returnerFokus = true) => {
    const naa = malNaa.current
    if (naa === null) return
    setMal(null)
    // «Forklaringen er lukket.» i statusregionen (funn 2 i Story 3.4): med Esc i tabellen står fokus allerede på cellen, så
    // skjermleseren sa ingenting. Regionen tømmes først, så meldingen også leses når panelet lukkes flere ganger etter hverandre.
    const sendTil = sendNaa.current
    if (sendTil !== undefined) {
      clearTimeout(kunngjoring.current)
      sendTil({ type: 'FJERN_STATUSMELDING' })
      kunngjoring.current = setTimeout(() => sendTil({ type: 'VIS_STATUSMELDING', melding: tekster.panel.lukket }), LUKKET_PAUSE_MS)
    }
    // Fokus tilbake på elementet målet står på. Delens felt beholder raden når fokus står i samme del. Lukkes panelet fra en
    // kontroll utenfor tabellen og panelet (Story 3.3, V7), beholder kontrollen fokus.
    if (!returnerFokus) return
    skalFokusere.current = true
    setAktiv(plassFraMal(naa, plassNaa.current))
  }, [])

  // Esc lukker panelet fra hele siden mens det er åpent (Story 3.3, V7). Tabellen, panelet og «Gå til forklaringen» tar Esc selv og
  // setter fokus tilbake på cellen. Står fokus på en annen kontroll (filteret, en tallboks, en linje i kritiske deler), lukkes
  // panelet uten å flytte fokus.
  const panelApent = mal !== null
  useEffect(() => {
    if (!panelApent) return
    const tast = (hendelse: globalThis.KeyboardEvent) => {
      if (hendelse.key !== 'Escape' || hendelse.defaultPrevented) return
      lukk(false)
    }
    document.addEventListener('keydown', tast)
    return () => document.removeEventListener('keydown', tast)
  }, [panelApent, lukk])

  const folgHenvisning = useCallback((henvisning: Henvisning) => {
    const celle: ValgtCelle = { varenummer: henvisning.varenummer, rad: henvisning.rad, uke: henvisning.uke }
    setValgt(celle)
    setMal({ type: 'CELLE', ...celle })
    skalFokusere.current = true
    setAktiv(henvisningsplass(celle))
  }, [])

  // «Vis» på en av de andre eksepsjonene i panelet (Story 3.3): målet, valgt celle og fokus flyttes til eksepsjonens celle
  // gjennom tabulatorstoppet, som en henvisning. Aldri rett til et DOM-element, siden delen kan være utenfor vinduet (#54).
  const visEksepsjon = useCallback((e: Eksepsjon) => {
    const ny = eksepsjonsplass(e)
    const nyttMal = malFraPlass(ny)
    if (nyttMal === null) return
    setMal(nyttMal)
    if (nyttMal.type === 'CELLE') setValgt({ varenummer: nyttMal.varenummer, rad: nyttMal.rad, uke: nyttMal.uke })
    // «Vis» for en eksepsjon som gjelder hele delen går til delens felt: en gammel valgt celle i samme del fjernes, som ved et
    // hopp (Carmen, #57), så det ikke står to markeringer samtidig. Valgt celle i en annen del står uendret.
    else setValgt((forrige) => (forrige?.varenummer === nyttMal.varenummer ? null : forrige))
    skalFokusere.current = true
    setAktiv(ny)
  }, [])

  /** «Gå til forklaringen» (Story 3.3): flytter fokus til overskriften i panelet. */
  function gaTilForklaringen() {
    document.getElementById(PANELOVERSKRIFT_ID)?.focus()
  }

  /**
   * Lenken vises øverst til venstre over tabellen når den har fokus. Der kan siden stå rullet så toppen av tabellen ligger bak
   * kjøringslinjen (etter et hopp, og særlig når panelet er et ark). Da rulles siden så lenken står rett under kjøringslinjen
   * (WCAG 2.4.11).
   */
  function hopplenkeFokus(hendelse: FocusEvent<HTMLButtonElement>) {
    const linje = document.querySelector('.kjoringslinje')?.getBoundingClientRect().bottom ?? 0
    // Under 1200 px er panelet et ark nederst på skjermen, og lenken skal ikke stå bak det.
    const ark = document.querySelector('.forklaringspanel')
    const bunn = window.innerHeight - (ark instanceof HTMLElement && window.matchMedia(ARK_MEDIA).matches ? ark.offsetHeight : 0)
    const r = hendelse.currentTarget.getBoundingClientRect()
    if (r.bottom > bunn - 4) window.scrollBy(0, r.bottom - (bunn - 4))
    const topp = hendelse.currentTarget.getBoundingClientRect().top
    if (topp < linje + 4) window.scrollBy(0, topp - (linje + 4))
  }

  /** Esc på «Gå til forklaringen» lukker panelet, som i tabellen og i panelet (Story 3.3). */
  function hopplenkeTast(hendelse: KeyboardEvent<HTMLButtonElement>) {
    if (hendelse.key !== 'Escape') return
    hendelse.preventDefault()
    lukk()
  }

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
  const andre = useMemo(() => (mal === null ? [] : andreEksepsjoner(mal, resultat.eksepsjoner)), [mal, resultat.eksepsjoner])

  function tegnDel(del: (typeof synlige)[number], indeks: number) {
    const v = del.del.varenummer
    return (
      <DelTbody
        key={v}
        del={del}
        markorer={markorerFor(markorer, v)}
        uker={uker}
        valgtRad={valgt?.varenummer === v ? valgt.rad : null}
        valgtUke={valgt?.varenummer === v ? valgt.uke : null}
        aktivR={plass?.varenummer === v ? plass.r : null}
        aktivK={plass?.varenummer === v ? plass.k : null}
        markert={markert?.varenummer === v}
        onVelg={velg}
        radindeksStart={virtuell ? 2 + RADER.length * indeks : undefined}
      />
    )
  }

  const kolonner = 2 + kjoring.horisont
  const etter = vindu === null ? 0 : (vindu.fyll[vindu.deler.length] ?? 0)
  const { beskrivelse, varenummer } = kjoring.ferdigprodukt
  return (
    <div className="resultattabell">
      {/* Hjelpeteksten (SM-3): hvilken rad som er bestillingen, og hva de to radene som ble forvekslet i brukertesten, viser. */}
      <p id={HJELP_ID} className="tabell-hjelp">
        {t.hjelp.map(({ rad, tekst }, i) => (
          <Fragment key={rad}>
            {i > 0 && ' '}
            <strong>{t.rader[rad]}</strong> {tekst}
          </Fragment>
        ))}
      </p>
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
      <div className="tabellomrade" role="region" aria-labelledby={BILDETEKST_ID} tabIndex={-1} ref={omraade} onScroll={rulles}>
        <table
          className="resultattabell-tabell"
          role="grid"
          aria-describedby={HJELP_ID}
          aria-rowcount={virtuell ? 1 + RADER.length * synlige.length : undefined}
          onKeyDown={tast}
          onClick={klikk}
        >
          <caption id={BILDETEKST_ID}>{t.bildetekst(beskrivelse, varenummer, kjoring.horisont)}</caption>
          <thead>
            <tr aria-rowindex={virtuell ? 1 : undefined}>
              {/* «Uke» for øyet (SM-3, forslag 1). Skjermleseren får «Uke 1» … fra hver ukeoverskrift, så ordet er skjult her. */}
              <td className="tabellhjorne" colSpan={2}>
                <span aria-hidden="true">{t.ukeOrd}</span>
              </td>
              {uker.map((uke) => (
                <th
                  key={uke}
                  scope="col"
                  className={[uke === 1 ? 'uke-1' : '', valgt?.uke === uke ? 'uke-valgt' : ''].join(' ').trim() || undefined}
                  style={breddeIUke === null ? undefined : { minWidth: breddeIUke[uke - 1] }}
                >
                  <span className="skjult-visuelt">{t.ukeOrd} </span>
                  {uke}
                </th>
              ))}
            </tr>
          </thead>
          {vindu === null
            ? synlige.map((del, indeks) => tegnDel(del, indeks))
            : vindu.deler.map((indeks, i) => {
                const del = synlige[indeks]
                if (del === undefined) return null
                const fyll = vindu.fyll[i] ?? 0
                // Fyllraden og delen står i samme fragment med fast plass, så delen ikke tegnes på nytt når vinduet flytter seg.
                return (
                  <Fragment key={del.del.varenummer}>
                    {fyll > 0 && <Fyllrad hoyde={fyll} kolonner={kolonner} />}
                    {tegnDel(del, indeks)}
                  </Fragment>
                )
              })}
          {etter > 0 && <Fyllrad hoyde={etter} kolonner={kolonner} />}
        </table>
      </div>
      {mal !== null && malDel !== undefined && (
        // Neste tabulatorstopp etter tabellen når panelet er åpent: synlig bare ved fokus, og flytter fokus til overskriften.
        <button type="button" className="forklaring-hopplenke" onClick={gaTilForklaringen} onKeyDown={hopplenkeTast} onFocus={hopplenkeFokus}>
          {tekster.panel.gaTilForklaringen}
        </button>
      )}
      {mal !== null && malDel !== undefined && (
        <Forklaringspanel
          mal={mal}
          del={malDel}
          deler={resultat.deler}
          eksepsjoner={malEksepsjoner}
          andre={andre}
          synlige={synligeSett}
          onLukk={lukk}
          onHenvisning={folgHenvisning}
          onVis={visEksepsjon}
        />
      )}
    </div>
  )
}
