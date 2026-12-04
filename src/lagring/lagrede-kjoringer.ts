// Den eneste fila som bruker localStorage (AD-10). Hver lesing og skriving står i try/catch,
// så appen virker også når lagringen er blokkert eller full.
//
// Nøklene: introduksjonssiden (Story 1.3), valget av lys eller mørk visning (Story 1.13) og siste kjøring per
// ferdigprodukt (`cosi-mrp:kjoring:<varenummer>`, Story 4.1).
//
// Unntak: `public/visning.js` leser `cosi-mrp:visning` før siden tegnes første gang, så siden ikke
// blinker i feil visning (AD-1, AD-10). Den bruker samme nøkkel, og tests/ui/visning.test.ts sjekker det.

import type { Eksepsjonskode, LagretKjoring, Lagringsstatus } from '../domene/typer.ts'

/** Den delen av `Storage` fila bruker. Testene setter inn sin egen lager. */
export type Lager = Pick<Storage, 'getItem' | 'setItem'>

export const NOKKEL_INTRO_SETT = 'cosi-mrp:intro-sett'
export const NOKKEL_VISNING = 'cosi-mrp:visning'
/** Prefikset for lagrede kjøringer. Siden Lagrede kjøringer (Story 4.4) går gjennom nøklene med det (AD-10). */
export const PREFIKS_KJORING = 'cosi-mrp:kjoring:'

/** Nøkkelen for siste kjøring for et ferdigprodukt (varenummeret på nivå 0). */
export function nokkelForKjoring(varenummer: string): string {
  return `${PREFIKS_KJORING}${varenummer}`
}

/** Svaret når en kjøring lagres. `IKKE_LAGRET_BARE_KAPASITET` settes i `app/kjoring.ts`, ikke her. */
export type Lagringssvar = Extract<Lagringsstatus, 'LAGRET' | 'IKKE_LAGRET_BLOKKERT' | 'IKKE_LAGRET_FULL'>

/** Lys eller mørk visning (AD-10). */
export type Visning = 'lys' | 'mork'

function nettleserensLager(): Lager | null {
  try {
    return globalThis.localStorage ?? null
  } catch {
    // Nettleseren kan kaste allerede når localStorage leses, når lagringen er blokkert.
    return null
  }
}

/** Om introduksjonssiden er vist i denne nettleseren. Blokkert lagring gir «ikke sett». */
export function lesIntroSett(lager: Lager | null = nettleserensLager()): boolean {
  if (!lager) return false
  try {
    return lager.getItem(NOKKEL_INTRO_SETT) !== null
  } catch {
    return false
  }
}

/** Husker at introduksjonssiden er vist. Feil i lagringen ignoreres. */
export function lagreIntroSett(lager: Lager | null = nettleserensLager()): void {
  if (!lager) return
  try {
    lager.setItem(NOKKEL_INTRO_SETT, 'ja')
  } catch {
    // Blokkert eller full lagring: introduksjonen vises igjen ved neste besøk (AD-10).
  }
}

/** Valgt visning. Mangler nøkkelen, har den en ukjent verdi eller er lagringen blokkert, er visningen lys (AD-10). */
export function lesVisning(lager: Lager | null = nettleserensLager()): Visning {
  if (!lager) return 'lys'
  try {
    return lager.getItem(NOKKEL_VISNING) === 'mork' ? 'mork' : 'lys'
  } catch {
    return 'lys'
  }
}

/** Husker valgt visning. Feil i lagringen ignoreres, og valget gjelder da til siden lukkes (AD-10). */
export function lagreVisning(visning: Visning, lager: Lager | null = nettleserensLager()): void {
  if (!lager) return
  try {
    lager.setItem(NOKKEL_VISNING, visning)
  } catch {
    // Blokkert eller full lagring: valget gjelder til siden lukkes. Det ligger i `data-visning` på <html>.
  }
}

/** Den delen av `Storage` lagringen av kjøringer bruker: skrive, og slette når skrivingen feiler. */
export type Kjoringslager = Pick<Storage, 'setItem' | 'removeItem'>

function nettleserensKjoringslager(): Kjoringslager | null {
  try {
    return globalThis.localStorage ?? null
  } catch {
    return null
  }
}

/**
 * Lagrer utdraget av en kjøring (Story 4.1, FR-19). Et nytt utdrag erstatter det gamle for samme ferdigprodukt, og
 * nøklene for andre ferdigprodukter røres ikke. Er lagringen full (`QuotaExceededError`), gir den `IKKE_LAGRET_FULL`.
 * Alle andre feil, og en nettleser uten lagring, gir `IKKE_LAGRET_BLOKKERT` (AD-10).
 *
 * Feiler skrivingen, slettes det forrige utdraget for ferdigproduktet (D2 i gjennomgangen av #66). Ellers ville neste
 * opplasting bli sammenlignet med en eldre kjøring enn den Kari så, mens meldingen sier at den ikke kan sammenlignes.
 */
export function lagreKjoring(utdrag: LagretKjoring, lager: Kjoringslager | null = nettleserensKjoringslager()): Lagringssvar {
  if (!lager) return 'IKKE_LAGRET_BLOKKERT'
  const nokkel = nokkelForKjoring(utdrag.ferdigprodukt.varenummer)
  try {
    lager.setItem(nokkel, JSON.stringify(utdrag))
    return 'LAGRET'
  } catch (feil) {
    slettLagretKjoring(utdrag.ferdigprodukt.varenummer, lager)
    return erFull(feil) ? 'IKKE_LAGRET_FULL' : 'IKKE_LAGRET_BLOKKERT'
  }
}

/**
 * Setter lagringen tilbake til slik den var før en kjøring (D1 i gjennomgangen av #66): det forrige utdraget skrives
 * tilbake, eller nøkkelen slettes hvis det ikke fantes et. Kaster ikke. Brukes når noe feiler etter at det nye utdraget er
 * lagret (AD-12).
 */
export function gjenopprettForrige(
  varenummer: string,
  forrige: LagretKjoring | null,
  lager: Kjoringslager | null = nettleserensKjoringslager(),
): void {
  if (forrige === null) slettLagretKjoring(varenummer, lager)
  else lagreKjoring(forrige, lager)
}

/** Sletter den lagrede kjøringen for ett ferdigprodukt (FR-21). Andre ferdigprodukter røres ikke. Gir false hvis det feilet. */
export function slettLagretKjoring(varenummer: string, lager: Pick<Storage, 'removeItem'> | null = nettleserensKjoringslager()): boolean {
  if (!lager) return false
  try {
    lager.removeItem(nokkelForKjoring(varenummer))
    return true
  } catch {
    return false
  }
}

/**
 * Siste lagrede kjøring for et ferdigprodukt, eller null. Et utdrag med ukjent `schemaVersjon`, ødelagt JSON eller
 * feil form regnes som om det ikke finnes, og blir erstattet ved neste vellykkede kjøring (AD-10).
 */
export function lesLagretKjoring(varenummer: string, lager: Pick<Storage, 'getItem'> | null = nettleserensLager()): LagretKjoring | null {
  if (!lager) return null
  let tekst: string | null
  try {
    tekst = lager.getItem(nokkelForKjoring(varenummer))
  } catch {
    return null
  }
  if (tekst === null) return null
  try {
    const data: unknown = JSON.parse(tekst)
    return erLagretKjoring(data) && data.ferdigprodukt.varenummer === varenummer ? data : null
  } catch {
    return null
  }
}

/** Firefox brukte tidligere et eget navn på feilen når lagringen er full. */
function erFull(feil: unknown): boolean {
  return feil instanceof Error && (feil.name === 'QuotaExceededError' || feil.name === 'NS_ERROR_DOM_QUOTA_REACHED')
}

/** Alle eksepsjonskodene. `satisfies` sørger for at lista er komplett (lagring/ kan bare bruke typer fra domene/). */
const EKSEPSJONSKODER: Record<Eksepsjonskode, true> = {
  LEDETID_OVERSKRIDER_HORISONT: true,
  BESTILLING_FORSINKET: true,
  BRUK_AV_SIKKERHETSLAGER: true,
  MOTTAK_FORSINKET: true,
  KANSELLER_MOTTAK: true,
}
const erEksepsjonskode = (verdi: unknown): boolean => typeof verdi === 'string' && Object.hasOwn(EKSEPSJONSKODER, verdi)

const erObjekt = (verdi: unknown): verdi is Record<string, unknown> => typeof verdi === 'object' && verdi !== null
const erTekst = (verdi: unknown): verdi is string => typeof verdi === 'string'
const erTall = (verdi: unknown): verdi is number => typeof verdi === 'number' && Number.isFinite(verdi)
const erDelNavn = (verdi: unknown): boolean => erObjekt(verdi) && erTekst(verdi.varenummer) && erTekst(verdi.beskrivelse)

/** Om dataene har formen til `LagretKjoring` med `schemaVersjon` 1, og koden til hver eksepsjon er en kjent kode. */
function erLagretKjoring(data: unknown): data is LagretKjoring {
  if (!erObjekt(data) || data.schemaVersjon !== 1 || !erDelNavn(data.ferdigprodukt) || !erTekst(data.tidspunkt)) return false
  const { deler, bestillingsforslag, eksepsjoner } = data
  return (
    Array.isArray(deler) &&
    deler.every(erDelNavn) &&
    Array.isArray(bestillingsforslag) &&
    bestillingsforslag.every((f) => erObjekt(f) && erTekst(f.varenummer) && erTall(f.frigivelsesuke) && erTall(f.mengde)) &&
    Array.isArray(eksepsjoner) &&
    eksepsjoner.every((e) => erObjekt(e) && erTekst(e.varenummer) && (e.uke === null || erTall(e.uke)) && erEksepsjonskode(e.kode))
  )
}

/** Den delen av `Storage` siden Lagrede kjøringer bruker: gå gjennom nøklene, lese og slette (Story 4.4). */
export type Listelager = Pick<Storage, 'getItem' | 'removeItem' | 'key' | 'length'>

function nettleserensListelager(): Listelager | null {
  try {
    return globalThis.localStorage ?? null
  } catch {
    return null
  }
}

/**
 * Alle lagrede kjøringer, én per ferdigprodukt, funnet ved å gå gjennom nøklene med prefikset (AD-10). Et utdrag appen ikke
 * forstår, er ikke med (det regnes som om det ikke finnes). Rekkefølgen er nøklenes.
 *
 * Blokkert lagring gir `null`, så siden kan si at nettleseren ikke tillater lagring, i stedet for at det ikke finnes noen
 * lagrede kjøringer (L4 i Story 4.4, Carmens kontroll). Lagringen regnes som blokkert når den ikke finnes, eller når lesing
 * eller gjennomgang av nøklene kaster.
 */
export function lesAlleLagredeKjoringer(lager: Listelager | null = nettleserensListelager()): LagretKjoring[] | null {
  if (!lager) return null
  try {
    // Prøvelesing: noen nettlesere lar nøklene gås gjennom, men kaster ved lesing.
    lager.getItem(PREFIKS_KJORING)
    const varenumre: string[] = []
    for (let i = 0; i < lager.length; i++) {
      const nokkel = lager.key(i)
      if (nokkel !== null && nokkel.startsWith(PREFIKS_KJORING)) varenumre.push(nokkel.slice(PREFIKS_KJORING.length))
    }
    return varenumre.map((v) => lesLagretKjoring(v, lager)).filter((k): k is LagretKjoring => k !== null)
  } catch {
    return null
  }
}
