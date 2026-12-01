// Én eksepsjon øverst i forklaringspanelet (Story 3.2, FR-15, DESIGN.md › Components › Forklaringspanel): en boks med
// eksepsjonens lyse bakgrunn, merket med symbol, typenavn og uke, setningen i vanlig språk, så «Melding:» og «Hvorfor:»
// med fet ledetekst. Tekstene kommer fra `eksepsjoner.melding` (Story 2.4), og panelet lager ingen egne.

import type { Eksepsjon } from '../../domene/typer.ts'
import { eksepsjoner as eksTekster, resultat as tekster } from '../../tekster/nb.ts'
import { EKSEPSJONSVISNING } from '../resultat/eksepsjonsvisning.ts'

type Props = {
  eksepsjon: Eksepsjon
  /** Forventet lagerbeholdning i eksepsjonens uke, slik tabellen viser den. Gjør «Hvorfor:» presis (Story 2.4). */
  tabellverdi: number | undefined
}

export function Eksepsjonskort({ eksepsjon, tabellverdi }: Props) {
  const tekst = eksTekster.melding(eksepsjon, tabellverdi)
  const visning = EKSEPSJONSVISNING[eksepsjon.kode]
  const t = tekster.panel
  return (
    <li className={`eksepsjonskort ${visning.klasse}-bakgrunn`}>
      <p className="eksepsjonskort-merke">
        <span className={`markor ${visning.klasse}`} aria-hidden="true">
          {visning.symbol}
        </span>
        <span>{tekst.merke}</span>
      </p>
      <p className="eksepsjonskort-setning">{tekst.setning}</p>
      <p>
        <strong>{t.melding}</strong> {tekst.melding}
      </p>
      <p>
        <strong>{t.hvorfor}</strong> {tekst.hvorfor}
      </p>
    </li>
  )
}
