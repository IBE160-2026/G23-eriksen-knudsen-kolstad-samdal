// Forklaringspanelet (Story 3.2, FR-18, UX-DR26, EXPERIENCE.md › Forklaringspanel, DESIGN.md › Components).
// Et ikke-modalt `<aside>` ved siden av resultattabellen. Det viser målet Kari har valgt: en celle, et radnavn eller
// delens felt. Øverst står eksepsjonene (FR-15), så de fire lagene fra forklaringstekstene (Story 3.1) for en celle,
// radforklaringen for et radnavn, eller delens fakta for delens felt uten eksepsjoner.
//
// Bare visning: tilstanden (målet, valgt celle og fokus) eies av Resultattabell (AD-13). Ingen tall regnes her (AD-8),
// og all tekst kommer fra `tekster/` (AD-9). En henvisning i lag 3 er en knapp som ber tabellen flytte valgt celle.
// Er henvisningen tom, eller ligger cellen i en del filteret skjuler (midlertidig til G1 er avgjort), er den ren tekst.
//
// Story 3.3: for en celle uten eksepsjon i en del som har eksepsjoner, står linjen «Hjul har 1 eksepsjon: Bestilling forsinket,
// uke 1 → Vis» øverst. Overskriften har en fast id og `tabIndex={-1}`, så lenken «Gå til forklaringen» kan flytte fokus hit.

import { memo, type KeyboardEvent } from 'react'
import type { DelResultat, Eksepsjon } from '../../domene/typer.ts'
import { forklarCelle, forklarRad, type Forklaring, type Henvisning } from '../../tekster/forklaring.ts'
import { eksepsjoner as eksTekster, formaterTall, resultat as tekster } from '../../tekster/nb.ts'
import type { Forklaringsmal } from '../resultat/tabell-modell.ts'
import { Eksepsjonskort } from './Eksepsjonskort.tsx'
import { Kunngjoring } from './Kunngjoring.tsx'

/** `id` på overskriften. «Gå til forklaringen» (Story 3.3) flytter fokus hit. */
export const PANELOVERSKRIFT_ID = 'forklaringspanel-overskrift'

type Props = {
  mal: Forklaringsmal
  /** Delen målet står i. */
  del: DelResultat
  /** Alle delene i resultatet. Forklaringen av bruttobehovet bruker dem til navnet på de overordnede delene (Story 3.1). */
  deler: readonly DelResultat[]
  /** Eksepsjonene som hører til målet (`eksepsjonerFor`), i sortert rekkefølge. */
  eksepsjoner: readonly Eksepsjon[]
  /** De andre eksepsjonene i delen når målet selv ikke har noen (`andreEksepsjoner`, Story 3.3). Tom ellers. */
  andre: readonly Eksepsjon[]
  /** Varenumrene til delene som vises. En henvisning til en del som er skjult av filteret, blir ren tekst (G1). */
  synlige: ReadonlySet<string>
  onLukk: () => void
  onHenvisning: (henvisning: Henvisning) => void
  /** «Vis» på en av de andre eksepsjonene: flytter målet, valgt celle og fokus til eksepsjonens celle (Story 3.3). */
  onVis: (eksepsjon: Eksepsjon) => void
}

function overskriftFor(mal: Forklaringsmal, del: DelResultat): string {
  const { varenummer, beskrivelse } = del.del
  const t = tekster.panel.overskrift
  switch (mal.type) {
    case 'CELLE':
      return t.celle(varenummer, beskrivelse, tekster.tabell.rader[mal.rad], mal.uke)
    case 'RAD':
      return t.rad(varenummer, beskrivelse, tekster.tabell.rader[mal.rad])
    case 'DEL':
      return t.del(varenummer, beskrivelse)
  }
}

/** Et steg i utregningen som to kolonner: det som regnes ut, og regnestykket. «A = B = C» blir «A» og «B = C». */
function delSteg(steg: string): [string, string] | null {
  const skille = steg.indexOf(' = ')
  return skille < 0 ? null : [steg.slice(0, skille), steg.slice(skille + 3)]
}

function Utregning({ steg }: { steg: readonly string[] }) {
  return (
    <table className="forklaring-utregning">
      <tbody>
        {steg.map((linje, i) => {
          const delt = delSteg(linje)
          const siste = i === steg.length - 1
          return (
            <tr key={i} className={siste ? 'forklaring-resultat' : undefined}>
              {delt === null ? (
                <td colSpan={2}>{linje}</td>
              ) : (
                <>
                  <th scope="row">{delt[0]}</th>
                  <td>= {delt[1]}</td>
                </>
              )}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

/**
 * Linjen øverst for en celle uten eksepsjon i en del som har eksepsjoner (Story 3.3, UX-DR26): «Hjul har 1 eksepsjon:» og så
 * hver eksepsjon med navn og «Vis». Typenavn og uke kommer fra eksepsjonsmeldingen (Story 2.4), så teksten er den samme som i
 * kritiske deler og i eksepsjonskortene.
 */
function AndreEksepsjoner({
  beskrivelse,
  andre,
  harEgen,
  onVis,
}: {
  beskrivelse: string
  andre: readonly Eksepsjon[]
  /** Cellen har selv eksepsjoner (de står i kortene), så linjen sier «har også». */
  harEgen: boolean
  onVis: (e: Eksepsjon) => void
}) {
  const t = tekster.panel.andreEksepsjoner
  const meldinger = andre.map((e) => {
    const m = eksTekster.melding(e)
    return { e, setning: m.setning, navn: t.navn(m.typenavn, m.uke) }
  })
  // Setningen står synlig bare når to eksepsjoner har samme navn (to Mottak forsinket i samme uke), så Kari kan skille dem.
  // Det tilgjengelige navnet på «Vis» har alltid setningen med, og er dermed unikt.
  const likeNavn = new Set(meldinger.filter((x, i) => meldinger.findIndex((y) => y.navn === x.navn) !== i).map((x) => x.navn))
  return (
    <div className="andre-eksepsjoner">
      <p>{t.innledning(beskrivelse, andre.length, harEgen)}</p>
      <ul>
        {meldinger.map(({ e, navn, setning }, i) => {
          return (
            <li key={`${e.kode}-${e.uke ?? 'del'}-${i}`}>
              <span className="andre-navn">{navn}</span>{' '}
              {likeNavn.has(navn) && <span className="andre-setning">{setning} </span>}
              <button type="button" className="lenkeknapp" aria-label={t.visNavn(navn, setning)} onClick={() => onVis(e)}>
                <span aria-hidden="true">→ </span>
                {t.vis}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

type TallProps = { tall: Forklaring['tall']; synlige: ReadonlySet<string>; onHenvisning: (henvisning: Henvisning) => void }

function Tallene({ tall, synlige, onHenvisning }: TallProps) {
  return (
    <ul className="forklaring-tall">
      {tall.map(({ tekst, henvisning }, i) => (
        <li key={i}>
          {henvisning === null ? (
            tekst
          ) : synlige.has(henvisning.varenummer) ? (
            <button type="button" className="lenkeknapp" onClick={() => onHenvisning(henvisning)}>
              {tekst}
            </button>
          ) : (
            <>
              {tekst} <span className="forklaring-skjult">{tekster.panel.skjultAvFilter}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}

/** Delens fakta, slik de står i delens felt i tabellen (kort for øyet, fullt for skjermleseren). */
function Delfakta({ del }: { del: DelResultat }) {
  const { type, lagerbeholdning, sikkerhetslager, ledetid, overordnede } = del.del
  const t = tekster.tabell
  const lager = t.felt.lager(lagerbeholdning)
  const ss = t.felt.sikkerhetslager(sikkerhetslager)
  const l = t.felt.ledetid(ledetid)
  return (
    <ul className="forklaring-delfakta">
      <li>{t.delstyper[type]}</li>
      <li>
        <span aria-hidden="true">
          {lager.kort} · {ss.kort} · {l.kort}
        </span>
        <span className="skjult-visuelt">
          {lager.lang}, {ss.lang}, {l.lang}
        </span>
      </li>
      {overordnede.map((o) => (
        <li key={o.varenummer}>{t.felt.antall(o.antall, o.varenummer)}</li>
      ))}
    </ul>
  )
}

export const Forklaringspanel = memo(function Forklaringspanel({ mal, del, deler, eksepsjoner, andre, synlige, onLukk, onHenvisning, onVis }: Props) {
  const t = tekster.panel
  const overskrift = overskriftFor(mal, del)
  const celle = mal.type === 'CELLE' ? forklarCelle(del, mal.rad, mal.uke, deler) : null
  const rad = mal.type === 'RAD' ? forklarRad(mal.rad) : null
  const verdi = mal.type === 'CELLE' ? (del[mal.rad][mal.uke - 1] ?? 0) : null

  const forsteEksepsjon = eksepsjoner[0]
  // Kunngjøringen: overskriften og første kort, altså første eksepsjon (merke og setning), ellers lag 1.
  const forste =
    forsteEksepsjon !== undefined
      ? `${eksTekster.melding(forsteEksepsjon).merke}. ${eksTekster.setning(forsteEksepsjon)}`
      : (celle?.svar ?? rad?.svar ?? t.ingenEksepsjoner)

  function tast(hendelse: KeyboardEvent<HTMLElement>) {
    if (hendelse.key !== 'Escape') return
    hendelse.preventDefault()
    onLukk()
  }

  return (
    <aside className="forklaringspanel" aria-label={t.navn} onKeyDown={tast}>
      {/* Verdien står under overskriften, til venstre for «Lukk», så eksepsjonskortet får plass uten rulling (#87). */}
      <div className="forklaringspanel-topp">
        <div className="forklaringspanel-tittel">
          <h3 className="forklaringspanel-overskrift" id={PANELOVERSKRIFT_ID} tabIndex={-1}>
            {overskrift}
          </h3>
          {verdi !== null && <p className={`forklaringspanel-verdi${verdi < 0 ? ' tall-negativ' : ''}`}>{formaterTall(verdi)}</p>}
        </div>
        <button type="button" className="knapp" onClick={onLukk}>
          {t.lukk}
        </button>
      </div>
      <Kunngjoring tekst={t.kunngjoring(overskrift, forste)} />

      {eksepsjoner.length > 0 && (
        <ul className="eksepsjonskort-liste">
          {eksepsjoner.map((e, i) => (
            <Eksepsjonskort
              key={`${e.kode}-${e.uke ?? 'del'}-${i}`}
              eksepsjon={e}
              tabellverdi={e.uke === null ? undefined : del.forventetLagerbeholdning[e.uke - 1]}
            />
          ))}
        </ul>
      )}

      {/* Under kortene: cellens egne eksepsjoner står øverst (FR-15, EXPERIENCE.md), og «har også» kommer etter dem (Carmen, #57). */}
      {andre.length > 0 && <AndreEksepsjoner beskrivelse={del.del.beskrivelse} andre={andre} harEgen={eksepsjoner.length > 0} onVis={onVis} />}

      {celle !== null && (
        <>
          <p className="forklaring-svar">{celle.svar}</p>
          <h4>{t.lag.utregning}</h4>
          <Utregning steg={celle.steg} />
          {celle.tall.length > 0 && (
            <>
              <h4>{t.lag.tall}</h4>
              <Tallene tall={celle.tall} synlige={synlige} onHenvisning={onHenvisning} />
            </>
          )}
          <h4>{t.lag.regel}</h4>
          <p className="forklaring-regel">{celle.regel}</p>
        </>
      )}

      {rad !== null && (
        <>
          <p className="forklaring-svar">{rad.svar}</p>
          <h4>{t.lag.regel}</h4>
          <p className="forklaring-regel">{rad.regel}</p>
        </>
      )}

      {mal.type === 'DEL' && eksepsjoner.length === 0 && (
        <>
          <p className="forklaring-svar">{t.ingenEksepsjoner}</p>
          <Delfakta del={del} />
        </>
      )}
    </aside>
  )
})
