// Tallboksene under kjøringslinjen (Story 2.6, UX-DR15, DESIGN.md › Components › Tallbokser).
// Fire bokser, og en femte for Endringer når seksjonen vises (Story 4.3), hver én lenke til seksjonen tallet gjelder. Bare kritiske deler (●) og forfalt mengde (!) har farge,
// og begge har symbol, så farge ikke står alene. Et tall som er 0, forklares i ord, og med én kritisk del står tittelen i entall.

import { formaterTall, resultat as tekster } from '../../tekster/nb.ts'
import { ruteFor } from '../ruter.ts'
import type { SeksjonId, Tallene } from './seksjoner.ts'

type Boks = {
  nokkel: keyof Tallene
  tekst: (typeof tekster.tallbokser)[keyof typeof tekster.tallbokser]
  seksjon: SeksjonId
  /** «kritisk» (●) og «forfalt» (!) er de eneste som har farge og symbol. */
  tegn?: { symbol: string; klasse: string }
}

const BOKSER: readonly Boks[] = [
  {
    nokkel: 'kritiskeDeler',
    tekst: tekster.tallbokser.kritiskeDeler,
    seksjon: 'kritiskeDeler',
    tegn: { symbol: '●', klasse: 'tallboks-kritisk' },
  },
  { nokkel: 'forslagUke1', tekst: tekster.tallbokser.forslagUke1, seksjon: 'bestillingsforslag' },
  { nokkel: 'forslagIAlt', tekst: tekster.tallbokser.forslagIAlt, seksjon: 'bestillingsforslag' },
  {
    nokkel: 'forslagForfalt',
    tekst: tekster.tallbokser.forslagForfalt,
    seksjon: 'bestillingsforslag',
    tegn: { symbol: '!', klasse: 'tallboks-forfalt' },
  },
  // Den femte boksen vises bare når Endringer vises (Story 4.3, UX-DR15).
  { nokkel: 'endringer', tekst: tekster.tallbokser.endringer, seksjon: 'endringer' },
]

type Props = {
  tall: Tallene
  onVelg: (seksjon: SeksjonId) => void
}

export function Tallbokser({ tall, onVelg }: Props) {
  return (
    <section className="tallbokser" aria-label={tekster.tallbokserNavn}>
      {BOKSER.map(({ nokkel, tekst, seksjon, tegn }) => {
        const verdi = tall[nokkel]
        if (verdi === null) return null
        const harFarge = tegn !== undefined && verdi > 0
        // Bare kritiske deler har egen tekst i entall. «Bestillingsforslag» er lik i entall og flertall.
        const entall = verdi === 1 && 'tittelEn' in tekst
        return (
          // Samme adresse som siden, så en lenke åpnet i ny fane havner på Resultat. Klikket endrer ikke adressen (AD-13).
          <a
            key={nokkel}
            className="tallboks"
            href={ruteFor('resultat').adresse}
            onClick={(hendelse) => {
              hendelse.preventDefault()
              onVelg(seksjon)
            }}
          >
            <span className={harFarge ? `tallboks-tall ${tegn.klasse}` : 'tallboks-tall'}>
              {harFarge && (
                <span className="tallboks-symbol" aria-hidden="true">
                  {tegn.symbol}
                </span>
              )}
              {formaterTall(verdi)}
            </span>
            <span className="tallboks-tittel">{entall ? tekst.tittelEn : tekst.tittel}</span>
            <span className="tallboks-forklaring">
              {verdi === 0 ? tekst.forklaringNull : entall ? tekst.forklaringEn : tekst.forklaring}
            </span>
          </a>
        )
      })}
    </section>
  )
}
