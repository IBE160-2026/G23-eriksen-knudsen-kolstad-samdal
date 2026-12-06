// «Slik leser du resultatet» (Story 2.6, UX-DR16, DESIGN.md › Components › howto-box).
// Nummerert liste med én linje per seksjon i samme rekkefølge som seksjonene. Åpen, men kan felles sammen.
// Uten kritiske deler er punktet om kritiske deler borte, og punktet om Endringer er bare med når seksjonen vises (Story 4.3).

import { resultat as tekster } from '../../tekster/nb.ts'
import { SEKSJONER, type SeksjonId } from './seksjoner.ts'

type Props = { harKritiskeDeler: boolean; harEndringer?: boolean }

export function SlikLeserDu({ harKritiskeDeler, harEndringer = false }: Props) {
  const punkter: SeksjonId[] = SEKSJONER.filter(
    (s) => (s !== 'kritiskeDeler' || harKritiskeDeler) && (s !== 'endringer' || harEndringer),
  )
  return (
    <details className="slik-leser-du" open>
      <summary>{tekster.slikLeserDu.overskrift}</summary>
      <ol>
        {punkter.map((seksjon) => (
          <li key={seksjon}>{tekster.slikLeserDu[seksjon]}</li>
        ))}
      </ol>
    </details>
  )
}
