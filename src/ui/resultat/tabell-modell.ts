// Modellen bak resultattabellen (Story 2.7, FR-14–FR-16, UX-DR21–UX-DR24): radene, hvilken celle en eksepsjon
// markeres i, innrykk og filteret for kritiske deler. Ren logikk uten React, så den kan testes alene.

import type { DelResultat, Eksepsjon, Nivaa, Resultat } from '../../domene/typer.ts'

/** De seks radene i en del, i rekkefølgen fra FR-14. Nøklene er feltene i `DelResultat`. */
export const RADER = [
  'bruttobehov',
  'planlagteMottak',
  'forventetLagerbeholdning',
  'nettobehov',
  'planlagteOrdremottak',
  'planlagteOrdrefrigivelser',
] as const
export type RadId = (typeof RADER)[number]

/** Cellen en eksepsjon markeres i, ifølge tabellen i EXPERIENCE.md (Eksepsjonsmarkør: hvilken celle). */
export type Markorplass = { type: 'DEL' } | { type: 'CELLE'; rad: RadId; uke: number }

export function markorplass(eksepsjon: Eksepsjon): Markorplass {
  switch (eksepsjon.kode) {
    case 'LEDETID_OVERSKRIDER_HORISONT':
      return { type: 'DEL' }
    case 'KANSELLER_MOTTAK':
      return { type: 'CELLE', rad: 'planlagteMottak', uke: eksepsjon.uke }
    case 'BESTILLING_FORSINKET':
    case 'BRUK_AV_SIKKERHETSLAGER':
    case 'MOTTAK_FORSINKET':
      return { type: 'CELLE', rad: 'nettobehov', uke: eksepsjon.uke }
  }
}

/** Eksepsjonene til én del, delt i dem som står ved delens felt og dem som står i en celle. */
export type DelensMarkorer = {
  /** Ledetid overskrider horisont. */
  ved: Eksepsjon[]
  /** Nøkkel: `radnøkkel(rad, uke)`. Flere eksepsjoner i samme celle står side om side, i den sorterte rekkefølgen. */
  celler: Map<string, Eksepsjon[]>
}

export function celleNokkel(rad: RadId, uke: number): string {
  return `${rad}:${uke}`
}

const TOM: DelensMarkorer = { ved: [], celler: new Map() }

/**
 * Eksepsjonene gruppert per varenummer. En del uten eksepsjoner får ikke egen oppføring (se `markorerFor`),
 * og objektene er stabile mellom tegninger så lenge `eksepsjoner` er det, slik at en memoisert del ikke tegnes på nytt.
 */
export function grupperMarkorer(eksepsjoner: readonly Eksepsjon[]): Map<string, DelensMarkorer> {
  const per = new Map<string, DelensMarkorer>()
  for (const eksepsjon of eksepsjoner) {
    const markorer = per.get(eksepsjon.varenummer) ?? { ved: [], celler: new Map<string, Eksepsjon[]>() }
    per.set(eksepsjon.varenummer, markorer)
    const plass = markorplass(eksepsjon)
    if (plass.type === 'DEL') {
      markorer.ved.push(eksepsjon)
    } else {
      const nokkel = celleNokkel(plass.rad, plass.uke)
      markorer.celler.set(nokkel, [...(markorer.celler.get(nokkel) ?? []), eksepsjon])
    }
  }
  return per
}

export function markorerFor(per: ReadonlyMap<string, DelensMarkorer>, varenummer: string): DelensMarkorer {
  return per.get(varenummer) ?? TOM
}

/** Innrykket i delens felt: 12 px per nivå (UX-DR21). Nivå `0` er 0, `.1` er 1 og `..2` er 2. */
export function innrykkNivaa(nivaa: Nivaa): number {
  return nivaa.length - nivaa.replace(/\./g, '').length
}

/** Delene som vises. Filteret skjuler bare delene uten eksepsjon, og stykklisterekkefølgen beholdes (FR-16). */
export function synligeDeler(resultat: Resultat, bareKritiske: boolean): DelResultat[] {
  return bareKritiske ? resultat.deler.filter((del) => del.kritisk) : resultat.deler
}

/** Valgt celle. Beholdes til en annen velges (UX-DR24, FR-18). */
export type ValgtCelle = { varenummer: string; rad: RadId; uke: number }

/**
 * Er den valgte cellen (eller forklaringsmålet, Story 3.2) i en del som fortsatt vises? Ellers nullstilles det.
 * Generisk over alt som peker på en del, med samme oppførsel som før for `ValgtCelle`.
 */
export function valgEtterFilter<T extends { varenummer: string }>(valgt: T | null, synlige: readonly DelResultat[]): T | null {
  if (valgt === null) return null
  return synlige.some((del) => del.del.varenummer === valgt.varenummer) ? valgt : null
}

// ---------------------------------------------------------------------------
// Tastaturstyringen: WAI-ARIA grid på den ekte <table> (Story 2.9, UX-DR22)
// ---------------------------------------------------------------------------

/** Kolonnene i rutenettet: delens felt, radnavnet og så ukene. Uke u står i kolonne u + 1. */
export const KOLONNE_FELT = 0
export const KOLONNE_RADNAVN = 1
export const KOLONNE_FORSTE_UKE = 2

/**
 * Cellen med fokus. `r` er raden i delen (0–5 i `RADER`). Delens felt spenner over alle seks radene, men
 * husker raden Kari kom fra, så høyre pil går tilbake til samme rad.
 */
export type Rutenettplass = { varenummer: string; r: number; k: number }

export function sisteKolonne(uker: number): number {
  return uker + 1
}

/** Cellen tabulatorstoppet står på til Kari har flyttet seg: første uke i første rad i første del som vises. */
export function forstePlass(varenumre: readonly string[]): Rutenettplass | null {
  const varenummer = varenumre[0]
  return varenummer === undefined ? null : { varenummer, r: 0, k: KOLONNE_FORSTE_UKE }
}

export const NAVIGASJONSTASTER = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'] as const

/**
 * Hvor fokus går ved et tastetrykk, eller null hvis tasten ikke flytter fokus i rutenettet. Ved kanten blir fokus stående.
 *
 * - Piltastene flytter én celle. Venstre fra første uke går til radnavnet, og videre til delens felt.
 *   Opp og ned fra delens felt går til forrige og neste del.
 * - Home og End går til første og siste uke i raden. Ctrl+Home og Ctrl+End går til første uke i første rad i første
 *   del og siste uke i siste rad i siste del.
 * - PgUp og PgDn går til samme rad og kolonne i forrige og neste del.
 *
 * @param varenumre delene som vises, i stykklisterekkefølge (filteret skjuler noen)
 */
export function flytt(
  plass: Rutenettplass,
  tast: string,
  ctrl: boolean,
  varenumre: readonly string[],
  uker: number,
): Rutenettplass | null {
  const indeks = varenumre.indexOf(plass.varenummer)
  if (indeks < 0) return null
  const siste = sisteKolonne(uker)
  const sisteRad = RADER.length - 1
  const iDel = (i: number, endring: Partial<Rutenettplass> = {}): Rutenettplass => {
    const varenummer = varenumre[i]
    return varenummer === undefined ? plass : { ...plass, ...endring, varenummer }
  }
  const forrige = indeks - 1
  const neste = indeks + 1
  const harForrige = forrige >= 0
  const harNeste = neste < varenumre.length

  switch (tast) {
    case 'ArrowRight':
      return { ...plass, k: Math.min(plass.k + 1, siste) }
    case 'ArrowLeft':
      return { ...plass, k: Math.max(plass.k - 1, KOLONNE_FELT) }
    case 'ArrowDown':
      if (plass.k === KOLONNE_FELT) return harNeste ? iDel(neste) : plass
      if (plass.r < sisteRad) return { ...plass, r: plass.r + 1 }
      return harNeste ? iDel(neste, { r: 0 }) : plass
    case 'ArrowUp':
      if (plass.k === KOLONNE_FELT) return harForrige ? iDel(forrige) : plass
      if (plass.r > 0) return { ...plass, r: plass.r - 1 }
      return harForrige ? iDel(forrige, { r: sisteRad }) : plass
    case 'Home':
      return ctrl
        ? { varenummer: varenumre[0] ?? plass.varenummer, r: 0, k: KOLONNE_FORSTE_UKE }
        : { ...plass, k: KOLONNE_FORSTE_UKE }
    case 'End':
      return ctrl
        ? { varenummer: varenumre[varenumre.length - 1] ?? plass.varenummer, r: sisteRad, k: siste }
        : { ...plass, k: siste }
    case 'PageUp':
      return harForrige ? iDel(forrige) : plass
    case 'PageDown':
      return harNeste ? iDel(neste) : plass
    default:
      return null
  }
}

export function erLik(a: Rutenettplass | null, b: Rutenettplass | null): boolean {
  return a === b || (a !== null && b !== null && a.varenummer === b.varenummer && a.r === b.r && a.k === b.k)
}

/**
 * Cellen et hopp fra kritiske deler og «! forfalt» lander i (Story 2.10, UX-DR17, endret i Story 3.3, K2/V1): cellen med delens
 * første eksepsjon **som har en celle**. Eksepsjonene er sortert på stykklisterekkefølge, uke (hele delen først) og type
 * (arkitektur kap. 4), men «Ledetid overskrider horisont» gjelder hele delen og har ingen celle, og den står først i listen.
 * Landet hoppet på den, ville Bestilling forsinket i Nettobehov, som Kari faktisk må gjøre noe med, verken fått fokus eller
 * markering (300-022 i testeksempel 04). Har delen bare eksepsjoner som gjelder hele delen (Stolfot), lander hoppet i delens
 * felt. Null når delen ikke har eksepsjoner.
 */
export function hoppPlass(eksepsjoner: readonly Eksepsjon[], varenummer: string): Rutenettplass | null {
  const eksepsjon = hoppEksepsjon(eksepsjoner.filter((e) => e.varenummer === varenummer))
  if (eksepsjon === undefined) return null
  const plass = markorplass(eksepsjon)
  return plass.type === 'CELLE'
    ? { varenummer, r: RADER.indexOf(plass.rad), k: plass.uke + 1 }
    : { varenummer, r: 0, k: KOLONNE_FELT }
}

/**
 * Eksepsjonen et hopp lander på, blant en dels eksepsjoner i sortert rekkefølge: den første som har en celle, ellers den første
 * (som da gjelder hele delen). Kantfargen på linjen i kritiske deler følger samme regel, så fargen er fargen til eksepsjonen
 * Kari kommer til (Story 3.3, K2/V1). Ledetid overskrider horisont gjelder hele delen, står først i listen og ville ellers gitt
 * linjen lilla kant (300-022 i testeksempel 04) mens hoppet lander på Bestilling forsinket.
 */
export function hoppEksepsjon(delens: readonly Eksepsjon[]): Eksepsjon | undefined {
  return delens.find((e) => markorplass(e).type === 'CELLE') ?? delens[0]
}

// ---------------------------------------------------------------------------
// Virtualisering av tabellen: tiltak 2 i UX-DR35 (GitHub #51, NFR-5, arkitektur kap. 12)
// ---------------------------------------------------------------------------

/** Over så mange synlige deler tegnes bare delene i rulleområdet og en buffer. Under det tegnes alle, som før. */
export const VIRTUALISER_OVER_DELER = 100

/** Antall deler som tegnes over og under det som vises, så en rask rulling ikke viser tomt. */
export const BUFFER_DELER = 3

/** Radhøyden i tabellen (UX-DR21), i px. Seks rader gir høyden en del regnes med før noen del er målt. */
export const RADHOYDE = 32

/**
 * Høyden til hver del, i px. Målte deler har sin målte høyde. De andre får `estimat`, eller seks radhøyder før første
 * måling. Estimatet settes én gang (snittet av første måling, se `snitt`), så nye målinger ikke endrer høyden på
 * hundrevis av ikke målte deler og fyllet over vinduet.
 */
export function delhoyder(varenumre: readonly string[], maalte: ReadonlyMap<string, number>, estimat: number | null): number[] {
  const ukjent = estimat !== null && Number.isFinite(estimat) && estimat > 0 ? estimat : RADER.length * RADHOYDE
  return varenumre.map((varenummer) => maalte.get(varenummer) ?? ukjent)
}

/** Snittet av de målte høydene, eller null når ingen er målt. */
export function snitt(maalte: ReadonlyMap<string, number>): number | null {
  if (maalte.size === 0) return null
  let sum = 0
  for (const hoyde of maalte.values()) sum += hoyde
  return sum / maalte.size
}

/**
 * Delene som tegnes, som indekser i stigende rekkefølge, og høyden på de tomme fyllradene rundt dem. `fyll[i]` står foran
 * `deler[i]`, og `fyll[deler.length]` står etter den siste.
 */
export type Delvindu = { deler: number[]; fyll: number[] }

/** Et endelig, ikke-negativt tall, ellers 0. */
function gyldig(tall: number): number {
  return Number.isFinite(tall) && tall > 0 ? tall : 0
}

/**
 * Hvilke deler som tegnes (GitHub #51). Over `VIRTUALISER_OVER_DELER` deler tegnes delene som ligger i rulleområdet, pluss
 * `BUFFER_DELER` over og under, og delen med tabulatorstoppet, også når den ligger utenfor (så fokus aldri forsvinner).
 * Resten blir fyllrader med samme høyde. Under grensen tegnes alle, uten fyll. Ugyldige tall klemmes til gyldige indekser.
 *
 * @param hoyder høyden til hver synlige del, i px (se `delhoyder`)
 * @param rullTopp rulleposisjonen i tabellkroppen: hvor langt under toppen av første del området viser
 * @param omraadehoyde høyden på rulleområdet
 * @param plass indeksen til delen med tabulatorstoppet, eller null
 */
export function delvindu(hoyder: readonly number[], rullTopp: number, omraadehoyde: number, plass: number | null): Delvindu {
  const antall = hoyder.length
  if (antall <= VIRTUALISER_OVER_DELER) {
    return { deler: Array.from({ length: antall }, (_, i) => i), fyll: Array.from({ length: antall + 1 }, () => 0) }
  }
  const h = hoyder.map(gyldig)
  const topp = gyldig(rullTopp)
  const bunn = topp + gyldig(omraadehoyde)

  // Første del som når ned i området, og siste del som starter over bunnen av det.
  let forste = -1
  let siste = -1
  let y = 0
  for (let i = 0; i < antall; i++) {
    const neste = y + (h[i] ?? 0)
    if (forste < 0 && neste > topp) forste = i
    if (y < bunn) siste = i
    y = neste
  }
  if (forste < 0) forste = antall - 1 // Rullet forbi slutten.
  siste = Math.max(siste, forste)

  const fra = Math.max(0, forste - BUFFER_DELER)
  const til = Math.min(antall, siste + 1 + BUFFER_DELER)
  const deler = Array.from({ length: til - fra }, (_, i) => fra + i)
  if (plass !== null && Number.isInteger(plass) && plass >= 0 && plass < antall) {
    if (plass < fra) deler.unshift(plass)
    else if (plass >= til) deler.push(plass)
  }

  const fyll: number[] = []
  let forrige = 0
  for (const indeks of deler) {
    let sum = 0
    for (let i = forrige; i < indeks; i++) sum += h[i] ?? 0
    fyll.push(sum)
    forrige = indeks + 1
  }
  let etter = 0
  for (let i = forrige; i < antall; i++) etter += h[i] ?? 0
  fyll.push(etter)
  return { deler, fyll }
}

/** Tegner to vinduer de samme delene? Da er fyllet også likt så lenge høydene er det. */
export function sammeDeler(a: Delvindu, b: Delvindu): boolean {
  return a.deler.length === b.deler.length && a.deler.every((indeks, i) => indeks === b.deler[i])
}

// ---------------------------------------------------------------------------
// Faste ukekolonner i en virtualisert tabell (GitHub #51, Carmens funn i PR #54)
// ---------------------------------------------------------------------------

/** Bredden en markør tar i en celle: 20 px firkant og 4 px mellomrom (`.markor`, `.celle-innhold`), i px. */
export const MARKORBREDDE = 24

/** Det bredeste innholdet i én ukekolonne: flest tegn i et tall og flest markører i én celle. */
export type Ukeinnhold = { tegn: number; markorer: number }

/**
 * Det bredeste innholdet i hver ukekolonne over alle delene, ikke bare dem som er tegnet. En auto-tabell gjør hver kolonne
 * like bred som det bredeste innholdet i radene som står i DOM-en. I en virtualisert tabell bytter radene ved rulling, og
 * da endrer kolonnene bredde, så cellen med fokus kan havne utenfor høyre kant. Med en minstebredde ut fra alle delene er
 * breddene de samme hvor man enn står. Lengde H, plass i er uke i + 1.
 *
 * @param formater samme formatering som cellene (`formaterTall`), så antall tegn stemmer
 */
export function ukeinnhold(
  deler: readonly DelResultat[],
  markorer: ReadonlyMap<string, DelensMarkorer>,
  horisont: number,
  formater: (verdi: number) => string,
): Ukeinnhold[] {
  const bredest = Array.from({ length: Math.max(0, horisont) }, () => ({ tegn: 1, markorer: 0 }))
  for (const del of deler) {
    const celler = markorer.get(del.del.varenummer)?.celler
    for (const rad of RADER) {
      const serie = del[rad]
      for (let i = 0; i < bredest.length; i++) {
        const kolonne = bredest[i]
        if (kolonne === undefined) continue
        kolonne.tegn = Math.max(kolonne.tegn, formater(serie[i] ?? 0).length)
        kolonne.markorer = Math.max(kolonne.markorer, celler?.get(celleNokkel(rad, i + 1))?.length ?? 0)
      }
    }
  }
  return bredest
}

/**
 * Minstebredden til en ukekolonne som CSS. `ch` er bredden av «0» i tabellens skrift, og alle sifrene er like brede
 * (`tabular-nums`). Fet skrift i raden Planlagte ordrefrigivelser er litt bredere, så hvert tegn regnes som 1,15 ch.
 * Tabellen bruker `box-sizing: border-box`, så bredden tar med luften i cellen (10 px på hver side) og 4 px margin: 24 px.
 * Kolonnen blir aldri smalere enn 56 px, som er minstebredden til ukeoverskriften i CSS-en (`thead th`).
 */
export function ukebredde({ tegn, markorer }: Ukeinnhold): string {
  return `max(56px, calc(${(tegn * 1.15).toFixed(2)}ch + ${markorer * MARKORBREDDE + 24}px))`
}

// ---------------------------------------------------------------------------
// Forklaringspanelet (Story 3.2, FR-18, UX-DR26)
// ---------------------------------------------------------------------------

/**
 * Det panelet forklarer: en celle, et radnavn (raden) eller delens felt (hele delen). Lokal tilstand i Resultattabell
 * (AD-13), ved siden av `valgt`. `null` betyr at panelet er lukket.
 */
export type Forklaringsmal =
  | { type: 'CELLE'; varenummer: string; rad: RadId; uke: number }
  | { type: 'RAD'; varenummer: string; rad: RadId }
  | { type: 'DEL'; varenummer: string }

/** Målet for cellen med fokus: delens felt gir DEL, radnavnet RAD og en ukecelle CELLE. */
export function malFraPlass(plass: Rutenettplass): Forklaringsmal | null {
  const { varenummer } = plass
  if (plass.k === KOLONNE_FELT) return { type: 'DEL', varenummer }
  const rad = RADER[plass.r]
  if (rad === undefined) return null
  if (plass.k === KOLONNE_RADNAVN) return { type: 'RAD', varenummer, rad }
  return { type: 'CELLE', varenummer, rad, uke: plass.k - 1 }
}

/**
 * Cellen i rutenettet målet står på, så fokus kan settes tilbake dit når panelet lukkes. Delens felt husker raden
 * Kari kom fra når fokus står i samme del (som `plassFra` i Resultattabell).
 */
export function plassFraMal(mal: Forklaringsmal, plass: Rutenettplass | null): Rutenettplass {
  switch (mal.type) {
    case 'CELLE':
      return { varenummer: mal.varenummer, r: RADER.indexOf(mal.rad), k: mal.uke + 1 }
    case 'RAD':
      return { varenummer: mal.varenummer, r: RADER.indexOf(mal.rad), k: KOLONNE_RADNAVN }
    case 'DEL':
      return { varenummer: mal.varenummer, r: plass?.varenummer === mal.varenummer ? plass.r : 0, k: KOLONNE_FELT }
  }
}

/** Cellen en henvisning i lag 3 peker på (Story 3.1: `{ varenummer, rad, uke }`, samme form som `ValgtCelle`). */
export function henvisningsplass(henvisning: ValgtCelle): Rutenettplass {
  return { varenummer: henvisning.varenummer, r: RADER.indexOf(henvisning.rad), k: henvisning.uke + 1 }
}

/**
 * Eksepsjonene panelet viser øverst (FR-15), i den sorterte rekkefølgen: for en celle de som er markert i cellen
 * (`markorplass`), for delens felt alle delens, og for et radnavn ingen.
 */
export function eksepsjonerFor(mal: Forklaringsmal, eksepsjoner: readonly Eksepsjon[]): Eksepsjon[] {
  if (mal.type === 'RAD') return []
  const delens = eksepsjoner.filter((e) => e.varenummer === mal.varenummer)
  if (mal.type === 'DEL') return delens
  return delens.filter((e) => {
    const plass = markorplass(e)
    return plass.type === 'CELLE' && plass.rad === mal.rad && plass.uke === mal.uke
  })
}

/**
 * De andre eksepsjonene i delen (Story 3.3, UX-DR26): for en celle alle delens eksepsjoner som ikke er markert i cellen selv.
 * Panelet viser dem som linjen «Hjul har 1 eksepsjon: … → Vis» når cellen ikke har noen, og «har også 1 annen eksepsjon:» når
 * den har (for eksempel Ledetid overskrider horisont når hoppet landet på Bestilling forsinket, K2/V1). Bare celler får linjen
 * (Carmen, V3). Tom for delens felt, som alt viser alle delens eksepsjoner, for et radnavn og for en del uten andre eksepsjoner.
 */
export function andreEksepsjoner(mal: Forklaringsmal, eksepsjoner: readonly Eksepsjon[]): Eksepsjon[] {
  if (mal.type !== 'CELLE') return []
  const egne = new Set(eksepsjonerFor(mal, eksepsjoner))
  return eksepsjoner.filter((e) => e.varenummer === mal.varenummer && !egne.has(e))
}

/**
 * Cellen «Vis» flytter målet til for en eksepsjon: delens felt for en eksepsjon som gjelder hele delen (Ledetid overskrider
 * horisont), ellers cellen eksepsjonen er markert i. Samme sted som et hopp fra kritiske deler lander (`hoppPlass`).
 */
export function eksepsjonsplass(e: Eksepsjon): Rutenettplass {
  const plass = markorplass(e)
  return plass.type === 'DEL'
    ? { varenummer: e.varenummer, r: 0, k: KOLONNE_FELT }
    : henvisningsplass({ varenummer: e.varenummer, rad: plass.rad, uke: plass.uke })
}
