// Før/etter-sammenligningen av to kjøringer for samme ferdigprodukt (Story 4.2, AD-11, FR-20).
//
// Sammenligner to utdrag (AD-10) og gir endringslinjene i gruppene Bestillingsforslag, Eksepsjoner og Deler, i den
// rekkefølgen. Linjene har bare koder (`NY`, `ENDRET_MENGDE`, `FJERNET`, `BORTE`), ingen tekst (AD-9). Skjermen (4.3)
// og eksporten (4.5) bruker linjene i denne rekkefølgen uten å sortere dem på nytt.
//
// Reglene (arket Sammenligning i testeksempel-03-fasit.xlsx):
// - Et bestillingsforslag kjennes igjen på varenummer og frigivelsesuke. Samme varenummer og uke med ny mengde er
//   `ENDRET_MENGDE`. Et forslag som har flyttet uke, gir `FJERNET` i den gamle uken og `NY` i den nye.
// - En eksepsjon kjennes igjen på varenummer, uke og type. Utdraget har ingen melding, så en endret melding alene er
//   aldri en endring.
// - En del som er lagt til i eller fjernet fra stykklisten, gir en egen linje.
// - Rekkefølgen i hver gruppe er delenes rekkefølge (stykklisten i den nye kjøringen, og så delene som bare fantes i den
//   forrige, i den gamle rekkefølgen), så uke («hele delen» først), og for eksepsjoner typen i EKSEPSJONSKODER.

import { EKSEPSJONSKODER, type Eksepsjonskode, type LagretKjoring, type Sammenligning, type Sammenligningslinje } from './typer.ts'

type Forslag = LagretKjoring['bestillingsforslag'][number]
type Eksepsjon = LagretKjoring['eksepsjoner'][number]

/** Sammenligner forrige kjøring (`forrige`) med den nye (`ny`). Like utdrag gir ingen linjer. */
export function sammenlign(forrige: LagretKjoring, ny: LagretKjoring): Sammenligning {
  const plass = delenesPlass(forrige, ny)
  return {
    forrigeTidspunkt: forrige.tidspunkt,
    linjer: [...forslagslinjer(forrige, ny, plass), ...eksepsjonslinjer(forrige, ny, plass), ...dellinjer(forrige, ny, plass)],
  }
}

/** Plassen til hver del: først den nye stykklisten, så delene som bare fantes i den forrige. */
function delenesPlass(forrige: LagretKjoring, ny: LagretKjoring): Map<string, number> {
  const plass = new Map<string, number>()
  for (const { varenummer } of [...ny.deler, ...forrige.deler]) if (!plass.has(varenummer)) plass.set(varenummer, plass.size)
  return plass
}

/** En del som ikke står i noen av stykklistene (skal ikke skje), kommer sist. */
const plassFor = (plass: Map<string, number>, varenummer: string): number => plass.get(varenummer) ?? Number.MAX_SAFE_INTEGER

/** «Hele delen» (uke null) før uke 1. */
const ukeNummer = (uke: number | null): number => uke ?? 0

const forslagNokkel = (f: Forslag): string => `${f.varenummer}\u0000${f.frigivelsesuke}`
const eksepsjonNokkel = (e: Eksepsjon): string => `${e.varenummer}\u0000${e.uke ?? '–'}\u0000${e.kode}`

/** Et utdrag har ett forslag per varenummer og uke (FR-17). Står samme nøkkel to ganger, gjelder den siste. */
function etterNokkel<T>(liste: readonly T[], nokkel: (t: T) => string): Map<string, T> {
  return new Map(liste.map((t) => [nokkel(t), t]))
}

function forslagslinjer(forrige: LagretKjoring, ny: LagretKjoring, plass: Map<string, number>): Sammenligningslinje[] {
  const for_ = etterNokkel(forrige.bestillingsforslag, forslagNokkel)
  const etter = etterNokkel(ny.bestillingsforslag, forslagNokkel)
  const linjer: (Sammenligningslinje & { gruppe: 'BESTILLINGSFORSLAG' })[] = []
  for (const [nokkel, f] of etter) {
    const gammel = for_.get(nokkel)
    if (gammel === undefined) {
      linjer.push({ gruppe: 'BESTILLINGSFORSLAG', endring: 'NY', varenummer: f.varenummer, uke: f.frigivelsesuke, mengdeEtter: f.mengde })
    } else if (gammel.mengde !== f.mengde) {
      linjer.push({
        gruppe: 'BESTILLINGSFORSLAG',
        endring: 'ENDRET_MENGDE',
        varenummer: f.varenummer,
        uke: f.frigivelsesuke,
        mengdeFor: gammel.mengde,
        mengdeEtter: f.mengde,
      })
    }
  }
  for (const [nokkel, f] of for_) {
    if (!etter.has(nokkel)) {
      linjer.push({ gruppe: 'BESTILLINGSFORSLAG', endring: 'FJERNET', varenummer: f.varenummer, uke: f.frigivelsesuke, mengdeFor: f.mengde })
    }
  }
  return linjer.sort((a, b) => plassFor(plass, a.varenummer) - plassFor(plass, b.varenummer) || a.uke - b.uke)
}

function eksepsjonslinjer(forrige: LagretKjoring, ny: LagretKjoring, plass: Map<string, number>): Sammenligningslinje[] {
  const for_ = etterNokkel(forrige.eksepsjoner, eksepsjonNokkel)
  const etter = etterNokkel(ny.eksepsjoner, eksepsjonNokkel)
  const linjer: (Sammenligningslinje & { gruppe: 'EKSEPSJON' })[] = []
  for (const [nokkel, e] of etter) {
    if (!for_.has(nokkel)) linjer.push({ gruppe: 'EKSEPSJON', endring: 'NY', varenummer: e.varenummer, uke: e.uke, kode: e.kode })
  }
  for (const [nokkel, e] of for_) {
    if (!etter.has(nokkel)) linjer.push({ gruppe: 'EKSEPSJON', endring: 'BORTE', varenummer: e.varenummer, uke: e.uke, kode: e.kode })
  }
  const kodePlass = (kode: Eksepsjonskode): number => EKSEPSJONSKODER.indexOf(kode)
  return linjer.sort(
    (a, b) =>
      plassFor(plass, a.varenummer) - plassFor(plass, b.varenummer) ||
      ukeNummer(a.uke) - ukeNummer(b.uke) ||
      kodePlass(a.kode) - kodePlass(b.kode),
  )
}

function dellinjer(forrige: LagretKjoring, ny: LagretKjoring, plass: Map<string, number>): Sammenligningslinje[] {
  const for_ = new Set(forrige.deler.map((d) => d.varenummer))
  const etter = new Set(ny.deler.map((d) => d.varenummer))
  const linjer: (Sammenligningslinje & { gruppe: 'DEL' })[] = [
    ...ny.deler.filter((d) => !for_.has(d.varenummer)).map((d) => ({ gruppe: 'DEL' as const, endring: 'NY' as const, ...d })),
    ...forrige.deler.filter((d) => !etter.has(d.varenummer)).map((d) => ({ gruppe: 'DEL' as const, endring: 'FJERNET' as const, ...d })),
  ]
  return linjer.sort((a, b) => plassFor(plass, a.varenummer) - plassFor(plass, b.varenummer))
}
