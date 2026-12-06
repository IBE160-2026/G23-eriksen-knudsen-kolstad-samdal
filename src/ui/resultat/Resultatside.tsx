// Resultat med en beregnet bestillingsplan (Story 2.6, AD-13, AD-14, UX-DR14–UX-DR16).
// Kjøringslinjen med seksjonsmenyen, tallboksene, «Slik leser du resultatet» og de tre seksjonene i fast rekkefølge.
// Innholdet i seksjonene: Resultattabell (Story 2.7), Kritiske deler (2.10), Bestillingsforslag (2.11) og Endringer (4.3).
// Endringer vises bare når det finnes en sammenligning. Ved første kjøring står en informasjonsboks der i stedet (UX-DR27).
//
// Hopp til en seksjon: `scrollIntoView` så overskriften står rett under kjøringslinjen, fokus til overskriften,
// og ingen endring av adressen. Seksjonen som er i bildet, får `aria-current="location"` mens Kari ruller.

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useKunngjoring } from '../../app/kunngjoring.ts'
import type { Eksepsjon, Kjoring, Resultat } from '../../domene/typer.ts'
import { resultat as tekster } from '../../tekster/nb.ts'
import { Bestillingsforslag } from './Bestillingsforslag.tsx'
import { Endringer } from './Endringer.tsx'
import { Kjoringslinje } from './Kjoringslinje.tsx'
import { KritiskeDeler } from './KritiskeDeler.tsx'
import { Resultattabell, type Tabellstyring } from './Resultattabell.tsx'
import { SlikLeserDu } from './SlikLeserDu.tsx'
import { Seksjonsmeny } from './Seksjonsmeny.tsx'
import { Tallbokser } from './Tallbokser.tsx'
import { finnAktivSeksjon, overskriftId, synligeSeksjoner, tell, type SeksjonId } from './seksjoner.ts'
import { eksepsjonsplass, henvisningsplass } from './tabell-modell.ts'

/** En seksjon med h2. Innholdet kommer som barn. */
function Seksjon({ seksjon, children }: { seksjon: SeksjonId; children?: ReactNode }) {
  return (
    <section className="resultat-seksjon" aria-labelledby={overskriftId(seksjon)}>
      <h2 id={overskriftId(seksjon)} tabIndex={-1}>
        {tekster.seksjoner[seksjon]}
      </h2>
      {children}
    </section>
  )
}

/** Luften mellom kjøringslinjen og overskriften når en seksjon er rullet på plass, i px. */
const LUFT = 12

function reduserteBevegelser(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Resultatside({ kjoring, resultat }: { kjoring: Kjoring; resultat: Resultat }) {
  const tall = useMemo(() => tell(resultat, kjoring.sammenligning), [resultat, kjoring.sammenligning])
  const seksjoner = useMemo(() => synligeSeksjoner(tall), [tall])
  const [aktiv, setAktiv] = useState<SeksjonId | null>(null)
  const side = useRef<HTMLDivElement>(null)
  const linje = useRef<HTMLDivElement>(null)
  const tabellRef = useRef<Tabellstyring>(null)

  // Kjøringslinjen har fast posisjon og skiftende høyde (seksjonsmenyen brytes på smal skjerm).
  // Høyden settes som CSS-variabel, så `scroll-margin-top` på overskriftene alltid stemmer. Underkanten settes også, så
  // forklaringspanelet kan stå like under linjen både før og etter at siden er rullet (linjen står lavere før, #87).
  useEffect(() => {
    const element = linje.current
    const mal = side.current
    if (!element || !mal) return
    let ventende = 0
    const oppdater = () => {
      ventende = 0
      const boks = element.getBoundingClientRect()
      mal.style.setProperty('--kjoringslinje-hoyde', `${boks.height}px`)
      mal.style.setProperty('--kjoringslinje-bunn', `${boks.bottom}px`)
    }
    const planlegg = () => {
      if (ventende === 0) ventende = requestAnimationFrame(oppdater)
    }
    oppdater()
    // Ny størrelse oppdateres med en gang. En planlagt oppdatering avlyses først, så den ikke blir hengende etter avmontering.
    const observator = new ResizeObserver(() => {
      cancelAnimationFrame(ventende)
      oppdater()
    })
    observator.observe(element)
    window.addEventListener('scroll', planlegg, { passive: true })
    window.addEventListener('resize', planlegg)
    return () => {
      observator.disconnect()
      window.removeEventListener('scroll', planlegg)
      window.removeEventListener('resize', planlegg)
      cancelAnimationFrame(ventende)
    }
  }, [])

  // Seksjonen som er i bildet, oppdateres mens Kari ruller.
  useEffect(() => {
    let ventende = 0
    const oppdater = () => {
      ventende = 0
      const grense = (linje.current?.getBoundingClientRect().bottom ?? 0) + LUFT + 1
      const topper = seksjoner.map((s) => document.getElementById(overskriftId(s))?.getBoundingClientRect().top ?? Infinity)
      const erNederst = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const indeks = finnAktivSeksjon(topper, grense, erNederst)
      setAktiv(indeks === null ? null : (seksjoner[indeks] ?? null))
    }
    const planlegg = () => {
      if (ventende === 0) ventende = requestAnimationFrame(oppdater)
    }
    window.addEventListener('scroll', planlegg, { passive: true })
    window.addEventListener('resize', planlegg)
    return () => {
      window.removeEventListener('scroll', planlegg)
      window.removeEventListener('resize', planlegg)
      if (ventende !== 0) cancelAnimationFrame(ventende)
    }
  }, [seksjoner])

  const gaTil = useCallback((seksjon: SeksjonId) => {
    const overskrift = document.getElementById(overskriftId(seksjon))
    if (!overskrift) return
    overskrift.scrollIntoView({ behavior: reduserteBevegelser() ? 'auto' : 'smooth', block: 'start' })
    overskrift.focus({ preventScroll: true })
    setAktiv(seksjon)
  }, [])

  const hoppTilDel = useCallback((varenummer: string) => tabellRef.current?.hoppTilDel(varenummer), [])
  // Endringslisten (Story 4.3): et forslag går til planlagte ordrefrigivelser i frigivelsesuka, en eksepsjon til cellen sin.
  // Slår hoppet av filteret «Vis bare kritiske deler» (E5), sier statusregionen det (Carmens kontroll av #68).
  const { kunngjor } = useKunngjoring()
  const meldFilter = useCallback((slattAv: boolean | undefined) => {
    if (slattAv === true) kunngjor(tekster.tabell.filter.slattAvVedHopp)
  }, [kunngjor])
  const hoppTilForslag = useCallback(
    (varenummer: string, uke: number) =>
      meldFilter(tabellRef.current?.hoppTil(henvisningsplass({ varenummer, rad: 'planlagteOrdrefrigivelser', uke }))),
    [meldFilter],
  )
  const hoppTilEksepsjon = useCallback((e: Eksepsjon) => meldFilter(tabellRef.current?.hoppTil(eksepsjonsplass(e))), [meldFilter])
  // Første kjøring for ferdigproduktet: ingen sammenligning, men lagringen virker (UX-DR27). Ved blokkert lagring vet
  // appen ikke om det er første kjøring, og ingenting vises.
  const forsteKjoring = kjoring.sammenligning === null && (kjoring.lagring === 'LAGRET' || kjoring.lagring === 'IKKE_LAGRET_FULL')

  return (
    <div className="resultatside" ref={side}>
      <Kjoringslinje
        ref={linje}
        kjoring={kjoring}
        meny={<Seksjonsmeny tall={tall} aktiv={aktiv} onVelg={gaTil} />}
      />
      <Tallbokser tall={tall} onVelg={gaTil} />
      <SlikLeserDu harKritiskeDeler={tall.kritiskeDeler > 0} harEndringer={tall.endringer !== null} />
      {/* Uten kritiske deler står bare en kort melding i en informasjonsboks, uten overskrift og liste (FR-16). Meldingen
          har id-en til overskriften og kan få fokus, så knappen og tallboksen for kritiske deler fører hit. */}
      {tall.kritiskeDeler === 0 ? (
        <section className="resultat-seksjon">
          <div className="informasjonsboks" id={overskriftId('kritiskeDeler')} tabIndex={-1}>
            <p>{tekster.kritiskeDeler.ingen}</p>
          </div>
        </section>
      ) : (
        <Seksjon seksjon="kritiskeDeler">
          <KritiskeDeler resultat={resultat} onHopp={hoppTilDel} />
        </Seksjon>
      )}
      <Seksjon seksjon="bestillingsforslag">
        <Bestillingsforslag kjoring={kjoring} resultat={resultat} onHopp={hoppTilDel} />
      </Seksjon>
      {kjoring.sammenligning !== null && (
        <Seksjon seksjon="endringer">
          <Endringer
            sammenligning={kjoring.sammenligning}
            tidspunkt={kjoring.tidspunkt}
            resultat={resultat}
            onForslag={hoppTilForslag}
            onEksepsjon={hoppTilEksepsjon}
          />
        </Seksjon>
      )}
      {forsteKjoring && (
        <div className="informasjonsboks forste-kjoring">
          <p>{tekster.endringer.forsteKjoring(kjoring.ferdigprodukt.beskrivelse)}</p>
        </div>
      )}
      <Seksjon seksjon="resultattabell">
        <Resultattabell kjoring={kjoring} resultat={resultat} ref={tabellRef} />
      </Seksjon>
    </div>
  )
}
