// Endringslisten i seksjonen Endringer (Story 4.3, FR-20, UX-DR20, EXPERIENCE.md › Komponenter › Endringsliste).
//
// Overskriften sier hvilke to kjøringer som sammenlignes. Gruppene Bestillingsforslag, Eksepsjoner og Deler står i fast
// rekkefølge med antall, og en gruppe uten endringer sier «ingen endringer». Linjene står i rekkefølgen fra
// `domene/sammenlign.ts` og sorteres ikke på nytt (AD-11).
//
// Nytt og Endret mengde for et forslag, og Ny for en eksepsjon, er knapper som gjør det samme som en linje i kritiske deler:
// et forslag går til cellen for planlagte ordrefrigivelser i frigivelsesuka, og en eksepsjon til cellen den er markert i.
// Fjernet, Borte og alle linjene i gruppen Deler er bare tekst. Rødt og grønt brukes aldri som motpar.

import type { Eksepsjon, Resultat, Sammenligning, Sammenligningsgruppe, Sammenligningslinje } from '../../domene/typer.ts'
import { resultat as tekster } from '../../tekster/nb.ts'

type Props = {
  sammenligning: Sammenligning
  /** Tidspunktet for den nye kjøringen. */
  tidspunkt: string
  resultat: Resultat
  onForslag: (varenummer: string, uke: number) => void
  onEksepsjon: (eksepsjon: Eksepsjon) => void
}

const t = tekster.endringer

/** Gruppene i fast rekkefølge (AD-11). ui/ kan bare bruke typer fra domene/, så rekkefølgen står her. */
const GRUPPER = ['BESTILLINGSFORSLAG', 'EKSEPSJON', 'DEL'] as const satisfies readonly Sammenligningsgruppe[]

/** `change-tag-new` for Nytt og Ny, `change-tag-changed` for Endret mengde, og den nøytrale for Fjernet og Borte. */
function etikettKlasse(linje: Sammenligningslinje): string {
  if (linje.endring === 'NY') return 'endringsmerke endringsmerke-ny'
  if (linje.endring === 'ENDRET_MENGDE') return 'endringsmerke endringsmerke-endret'
  return 'endringsmerke endringsmerke-fjernet'
}

function etikett(linje: Sammenligningslinje): string {
  if (linje.gruppe === 'BESTILLINGSFORSLAG') return t.etikett.BESTILLINGSFORSLAG[linje.endring]
  if (linje.gruppe === 'EKSEPSJON') return t.etikett.EKSEPSJON[linje.endring]
  return t.etikett.DEL[linje.endring]
}

export function Endringer({ sammenligning, tidspunkt, resultat, onForslag, onEksepsjon }: Props) {
  const beskrivelser = new Map(resultat.deler.map(({ del }) => [del.varenummer, del.beskrivelse]))
  const beskrivelse = (varenummer: string): string | null => beskrivelser.get(varenummer) ?? null

  if (sammenligning.linjer.length === 0) {
    return (
      <div className="informasjonsboks">
        <p>{t.ingen(sammenligning.forrigeTidspunkt)}</p>
      </div>
    )
  }

  /** Teksten etter etiketten, og hva et valg gjør (null for linjer som bare er tekst). */
  function innhold(linje: Sammenligningslinje): { tekst: string; mengde: string | null; velg: (() => void) | null } {
    if (linje.gruppe === 'BESTILLINGSFORSLAG') {
      const tekst = t.forslag(linje.varenummer, beskrivelse(linje.varenummer), linje.uke)
      if (linje.endring === 'ENDRET_MENGDE') {
        return { tekst, mengde: t.endretMengde(linje.mengdeFor, linje.mengdeEtter), velg: () => onForslag(linje.varenummer, linje.uke) }
      }
      if (linje.endring === 'NY') return { tekst, mengde: String(linje.mengdeEtter), velg: () => onForslag(linje.varenummer, linje.uke) }
      return { tekst, mengde: String(linje.mengdeFor), velg: null }
    }
    if (linje.gruppe === 'EKSEPSJON') {
      const tekst = t.eksepsjon(linje.varenummer, beskrivelse(linje.varenummer), linje.kode, linje.uke)
      // Den nye eksepsjonen finnes i den nye kjøringens resultat, med samme varenummer, uke og type.
      const eksepsjon =
        linje.endring === 'NY'
          ? resultat.eksepsjoner.find((e) => e.varenummer === linje.varenummer && e.uke === linje.uke && e.kode === linje.kode)
          : undefined
      return { tekst, mengde: null, velg: eksepsjon === undefined ? null : () => onEksepsjon(eksepsjon) }
    }
    return { tekst: t.del(linje.varenummer, linje.beskrivelse), mengde: null, velg: null }
  }

  return (
    <div className="endringsliste">
      <p className="endringsliste-periode">{t.overskrift(sammenligning.forrigeTidspunkt, tidspunkt)}</p>
      {GRUPPER.map((gruppe) => {
        const linjer = sammenligning.linjer.filter((l) => l.gruppe === gruppe)
        return (
          <div key={gruppe} className="endringsgruppe">
            <h3>
              {t.grupper[gruppe]} <span className="endringsgruppe-antall">({linjer.length})</span>
            </h3>
            {linjer.length === 0 ? (
              <p className="endringsgruppe-ingen">{t.ingenIGruppe}</p>
            ) : (
              <ul>
                {linjer.map((linje, i) => {
                  const { tekst, mengde, velg } = innhold(linje)
                  const merke = etikett(linje)
                  const borte = linje.endring === 'FJERNET' || linje.endring === 'BORTE'
                  const synlig = (
                    <>
                      <span className={etikettKlasse(linje)}>{merke}</span>{' '}
                      <span className={borte ? 'endringslinje-tekst endringslinje-borte' : 'endringslinje-tekst'}>{tekst}</span>
                      {mengde !== null && (
                        <>
                          {' '}
                          <span className="endringslinje-mengde">{mengde}</span>
                        </>
                      )}
                    </>
                  )
                  return (
                    <li key={`${gruppe}-${i}`} className="endringslinje">
                      {velg === null ? (
                        synlig
                      ) : (
                        <button
                          type="button"
                          className="endringslinje-knapp"
                          aria-label={t.velg(merke, mengde === null ? tekst : `${tekst}, ${mengde}`)}
                          onClick={velg}
                        >
                          {synlig}
                        </button>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        )
      })}
    </div>
  )
}
