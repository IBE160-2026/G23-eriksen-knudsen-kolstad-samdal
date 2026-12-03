// Eksport av den viste kjøringen til Excel (Story 4.5, FR-22, FR-23, AD-15, NFR-11).
//
// Arbeidsboka bygges fra `Kjoring`, med de samme arkene og kolonnene som fasitfilene i testdata/: Resultattabell (som arket
// Fasittabell), Bestillingsforslag, Eksepsjoner og, når det finnes en sammenligning, Sammenligning (som i fasit 03). I tillegg
// står ferdigproduktet, horisonten og tidspunktet i arket «Om kjøringen». Tallene lagres som tall, ikke tekst.
//
// Filtrene på skjermen («Vis bare kritiske deler» og ukefilteret) påvirker ikke eksporten: alle delene og alle forslagene er med.
// Fila lastes bare når Kari trykker «Eksporter til Excel» (dynamisk import i app/eksport.ts), så SheetJS ikke gjør
// hovedsiden tyngre.

import { utils, write } from 'xlsx'
import type { Kjoring, Resultat, Sammenligning, Sammenligningslinje } from '../domene/typer.ts'
import { eksepsjoner as eksepsjonstekster, eksport as t, formaterTidspunkt, resultat as resultattekster } from '../tekster/nb.ts'

type Celle = string | number | null
type Rader = Celle[][]

const RADER = [
  'bruttobehov',
  'planlagteMottak',
  'forventetLagerbeholdning',
  'nettobehov',
  'planlagteOrdremottak',
  'planlagteOrdrefrigivelser',
] as const

/** Filnavnet for kjøringen, med datoen i lokal tid. */
export function filnavnFor(kjoring: Kjoring): string {
  const d = new Date(kjoring.tidspunkt)
  const to = (n: number) => String(n).padStart(2, '0')
  return t.filnavn(kjoring.ferdigprodukt.beskrivelse, `${d.getFullYear()}-${to(d.getMonth() + 1)}-${to(d.getDate())}`)
}

/** Radene i hvert ark, i rekkefølge. Ren funksjon, så testene kan se innholdet uten å lese en fil. */
export function lagArk(kjoring: Kjoring): [navn: string, rader: Rader][] {
  const ark: [string, Rader][] = [[t.ark.om, omKjoringen(kjoring)]]
  if (kjoring.resultat !== null) {
    ark.push([t.ark.tabell, resultattabell(kjoring.resultat, kjoring.horisont)])
    ark.push([t.ark.forslag, bestillingsforslag(kjoring.resultat)])
    ark.push([t.ark.eksepsjoner, eksepsjoner(kjoring.resultat)])
  }
  if (kjoring.sammenligning !== null && kjoring.resultat !== null) {
    ark.push([t.ark.sammenligning, sammenligning(kjoring.sammenligning, kjoring.tidspunkt, kjoring.resultat)])
  }
  return ark
}

/** Arbeidsboka som `.xlsx`. Kaster hvis SheetJS feiler, og app/eksport.ts gjør det om til meldingen om at eksporten feilet. */
export function lagEksport(kjoring: Kjoring): Uint8Array {
  const bok = utils.book_new()
  for (const [navn, rader] of lagArk(kjoring)) utils.book_append_sheet(bok, utils.aoa_to_sheet(rader), navn)
  return write(bok, { type: 'array', bookType: 'xlsx' }) as Uint8Array
}

function omKjoringen(kjoring: Kjoring): Rader {
  return [
    [t.om.tittel],
    [],
    [t.om.ferdigprodukt, kjoring.ferdigprodukt.beskrivelse],
    [t.om.varenummer, kjoring.ferdigprodukt.varenummer],
    [t.om.horisont, kjoring.horisont],
    [t.om.kjort, formaterTidspunkt(kjoring.tidspunkt)],
    [t.om.fil, kjoring.filnavn],
  ]
}

/** Som arket Fasittabell: Varenummer, Rad, Uke 1 … Uke H, seks rader per del og en tom rad mellom delene. */
function resultattabell(resultat: Resultat, horisont: number): Rader {
  const rader: Rader = [[t.tabellKolonner.varenummer, t.tabellKolonner.rad, ...Array.from({ length: horisont }, (_, i) => t.tabellKolonner.uke(i + 1))]]
  resultat.deler.forEach((del, i) => {
    if (i > 0) rader.push([])
    for (const rad of RADER) rader.push([del.del.varenummer, resultattekster.tabell.rader[rad], ...del[rad]])
  })
  return rader
}

/** Som arket Bestillingsforslag i fasitene. Forfalt mengde står tom når den er 0. */
function bestillingsforslag(resultat: Resultat): Rader {
  return [
    [...t.forslagKolonner],
    ...resultat.bestillingsforslag.map((f): Celle[] => [
      f.varenummer,
      f.beskrivelse,
      f.frigivelsesuke,
      f.mengde,
      resultattekster.bestillingsforslag.art[f.art],
      f.forfaltMengde > 0 ? f.forfaltMengde : null,
    ]),
  ]
}

/** Meldingen («Melding:»-teksten) for en eksepsjon, med tallet fra tabellen der det finnes (som i panelet). */
function meldingFor(resultat: Resultat, e: Resultat['eksepsjoner'][number]): string {
  const del = resultat.deler.find((d) => d.del.varenummer === e.varenummer)
  const tabellverdi = e.uke === null ? undefined : del?.forventetLagerbeholdning[e.uke - 1]
  return eksepsjonstekster.melding(e, tabellverdi).melding
}

/** Som arket Eksepsjoner i fasitene: Varenummer, Uke («–» for hele delen), Eksepsjonstype og Melding. */
function eksepsjoner(resultat: Resultat): Rader {
  return [
    [...t.eksepsjonKolonner],
    ...resultat.eksepsjoner.map((e): Celle[] => [
      e.varenummer,
      e.uke ?? t.heleDelen,
      eksepsjonstekster.typenavn[e.kode],
      meldingFor(resultat, e),
    ]),
  ]
}

/**
 * Som arket Sammenligning i fasit 03: en tittel, overskriften og én rad per linje, i rekkefølgen fra `sammenlign` (AD-11).
 * For et forslag er Før og Etter mengdene, for en eksepsjon typenavnet, og for en del beskrivelsen. Uten linjer står
 * meldingen om ingen endringer i tittelområdet, og overskriften står likevel (FR-23).
 */
function sammenligning(s: Sammenligning, tidspunkt: string, resultat: Resultat): Rader {
  const rader: Rader = [[t.sammenligningTittel(formaterTidspunkt(s.forrigeTidspunkt), formaterTidspunkt(tidspunkt))]]
  if (s.linjer.length === 0) rader.push([resultattekster.endringer.ingen(s.forrigeTidspunkt)])
  rader.push([], [...t.sammenligningKolonner])
  for (const linje of s.linjer) rader.push(sammenligningsrad(linje, resultat))
  return rader
}

function sammenligningsrad(linje: Sammenligningslinje, resultat: Resultat): Celle[] {
  const etiketter = resultattekster.endringer.etikett
  if (linje.gruppe === 'BESTILLINGSFORSLAG') {
    const etikett = etiketter.BESTILLINGSFORSLAG[linje.endring]
    const for_ = linje.endring === 'NY' ? null : linje.mengdeFor
    const etter = linje.endring === 'FJERNET' ? null : linje.mengdeEtter
    return [t.hva.BESTILLINGSFORSLAG, etikett, linje.varenummer, linje.uke, for_, etter, '']
  }
  if (linje.gruppe === 'EKSEPSJON') {
    const typenavn = eksepsjonstekster.typenavn[linje.kode]
    const uke = linje.uke ?? t.heleDelen
    if (linje.endring === 'NY') {
      const e = resultat.eksepsjoner.find((x) => x.varenummer === linje.varenummer && x.uke === linje.uke && x.kode === linje.kode)
      return [t.hva.EKSEPSJON, etiketter.EKSEPSJON.NY, linje.varenummer, uke, null, typenavn, e === undefined ? typenavn : meldingFor(resultat, e)]
    }
    // Utdraget har ingen melding for en eksepsjon som er borte, så Melding er typenavnet (typer.ts › Sammenligningslinje).
    return [t.hva.EKSEPSJON, etiketter.EKSEPSJON.BORTE, linje.varenummer, uke, typenavn, null, typenavn]
  }
  const etikett = etiketter.DEL[linje.endring]
  return linje.endring === 'NY'
    ? [t.hva.DEL, etikett, linje.varenummer, null, null, linje.beskrivelse, '']
    : [t.hva.DEL, etikett, linje.varenummer, null, linje.beskrivelse, null, '']
}
