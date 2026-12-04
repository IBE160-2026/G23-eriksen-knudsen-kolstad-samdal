// Forklaringstekstene (Story 3.1, FR-18, UX-DR26, AD-8, AD-9): hvordan et tall i resultattabellen er regnet ut.
//
// To rene funksjoner. `forklarCelle` gir fire lag for én celle: (1) svaret i én setning, (2) utregningen som steg med tallene
// satt inn, (3) tallene som ga resultatet, hver med en henvisning til cellen sin, og (4) regelen i én setning.
// `forklarRad` gir en kort forklaring av selve raden. Ingenting regnes her: tekstene bruker bare tallene i `Utregning` og
// seriene i `DelResultat`, og regnestykket for forventet lagerbeholdning er kjernens egen regel skrevet med tallene fra cellene.
//
// Spec: .docs/implementation-artifacts/spec-3-1-forklaringstekster.md. Panelet (Story 3.2) importerer herfra.

import type { DelResultat, Utregning } from '../domene/typer.ts'
import { formaterTall, tabellforklaring } from './nb.ts'

/** De seks radene i resultattabellen (FR-14). Samme verdier som `RadId` i `ui/resultat/tabell-modell.ts`. */
export type Forklaringsrad =
  | 'bruttobehov'
  | 'planlagteMottak'
  | 'forventetLagerbeholdning'
  | 'nettobehov'
  | 'planlagteOrdremottak'
  | 'planlagteOrdrefrigivelser'

/** En celle i tabellen. 3.2 gjør den om til en lenke som flytter valgt celle. */
export type Henvisning = { varenummer: string; rad: Forklaringsrad; uke: number }

/** De fire lagene (UX-DR26). `henvisning` er `null` når tallet ikke kommer fra en celle (for eksempel lagerbeholdningen fra malen). */
export type Forklaring = {
  svar: string
  steg: string[]
  tall: { tekst: string; henvisning: Henvisning | null }[]
  regel: string
}

const tall = (verdi: number): string => formaterTall(verdi)

/**
 * Delnavnet midt i en setning: første bokstav liten, som «50 hjul» og «100 kontorstol Basic» (EXPERIENCE.md, Odas funn i #53).
 * Et navn som starter med en forkortelse (to store bokstaver, som «USB-kabel»), står uendret.
 */
export function iSetning(navn: string): string {
  const [forste, andre] = navn
  if (forste === undefined || (andre !== undefined && andre !== andre.toLowerCase())) return navn
  return forste.toLowerCase() + navn.slice(1)
}
/** Et tall i et regnestykke: negative tall står i parentes, som i «30 − (−20)». */
const par = (verdi: number): string => (verdi < 0 ? `(${tall(verdi)})` : tall(verdi))
const celle = (varenummer: string, rad: Forklaringsrad, uke: number): Henvisning => ({ varenummer, rad, uke })

type Fremskyndet = { mottaksuke: number; antall: number; excelRad: number; fraUke: number }

/** Alle fremskyndede mottak som er regnet med fra uke `t` eller tidligere, med uken de er regnet med fra. */
function fremskyndedeTilOgMed(del: DelResultat, t: number): Fremskyndet[] {
  const funnet: Fremskyndet[] = []
  for (let s = 1; s <= t; s++) {
    for (const m of del.utregning[s - 1]?.fremskyndedeMottak ?? []) funnet.push({ ...m, fraUke: s })
  }
  return funnet
}

/**
 * Teksten om fremskyndede mottak (EXPERIENCE.md › Forklaringspanel, Sebastian 30.11). Sier at mottaket er *regnet med* fra en
 * tidligere uke, aldri at det kommer da. Siste ledd følger nettobehovet i uka, og «under …» står bare når lageret er lavere
 * enn sikkerhetslageret.
 */
function fremskyndetTekst(del: DelResultat, mottak: readonly Fremskyndet[], uke: number): string {
  const u = del.utregning[uke - 1]
  if (u === undefined || mottak.length === 0) return ''
  const slikt = mottak.map((m) => `Mottaket på ${tall(m.antall)} står i uke ${m.mottaksuke}, men er regnet med fra uke ${m.fraUke}.`)
  const lager = del.forventetLagerbeholdning[uke - 1] ?? 0
  const ss = u.sikkerhetslager
  const produseres = del.del.type !== 'KJOPES_INN'
  const bestilling = produseres ? 'produksjonsordre' : 'bestilling'
  const under = lager < 0 ? 'under 0' : lager < ss ? `under sikkerhetslageret på ${tall(ss)}` : null
  const siste =
    u.nettobehov === 0 ? `det trengs ingen ny ${bestilling}` : `det trengs likevel en ${bestilling} på ${tall(u.nettobehov)}`
  const derfor =
    under === null
      ? `Derfor er forventet lagerbeholdning ${tall(lager)} i uke ${uke}, og ${siste}.`
      : `Derfor er forventet lagerbeholdning ${tall(lager)} i uke ${uke}, ${under}, ${u.nettobehov === 0 ? 'men' : 'og'} ${siste}.`
  const forutsetning = produseres ? 'at produksjonen kan være ferdig tidligere' : 'at leverandøren kan levere tidligere'
  return `${slikt.join(' ')} ${derfor} Det forutsetter ${forutsetning}.`
}

/** Mottak som er regnet med fra en tidligere uke enn mottaksuka, gruppert på uken de er regnet med fra. */
function perFraUke(mottak: readonly Fremskyndet[]): Fremskyndet[][] {
  const grupper = new Map<number, Fremskyndet[]>()
  for (const m of mottak) grupper.set(m.fraUke, [...(grupper.get(m.fraUke) ?? []), m])
  return [...grupper.values()]
}

// ---------------------------------------------------------------------------
// Radforklaringene
// ---------------------------------------------------------------------------

const RADFORKLARING: Record<Forklaringsrad, { svar: string; regel: string }> = {
  bruttobehov: {
    svar: 'Bruttobehov er hvor mye av delen som trengs i uken.',
    regel:
      'For ferdigproduktet er bruttobehovet de prognostiserte behovene. For andre deler er det frigivelsene til delene over, ganget med antall per enhet.',
  },
  planlagteMottak: {
    svar: 'Planlagte mottak er det som allerede er bestilt og kommer i uken.',
    regel: 'Mottakene er lagt inn i arket Planlagte mottak. Et mottak som dekker et behov tidligere, regnes med fra den uken.',
  },
  forventetLagerbeholdning: {
    svar: 'Forventet lagerbeholdning er hvor mye som er på lager ved slutten av uken, hvis alt går etter planen.',
    regel: 'Lager forrige uke + planlagte mottak − bruttobehov + planlagte ordremottak.',
  },
  nettobehov: {
    svar: 'Nettobehov er det som mangler for å holde sikkerhetslageret.',
    regel: 'Nettobehov = maks(0, sikkerhetslager − disponibel beholdning). Mottak som kommer senere, regnes med først hvis behovet ellers ikke er dekket.',
  },
  planlagteOrdremottak: {
    svar: 'Planlagte ordremottak er det som må komme i uken, utover det som allerede er bestilt.',
    regel: 'Lot-for-lot: ordremottaket er lik nettobehovet.',
  },
  planlagteOrdrefrigivelser: {
    svar: 'Planlagte ordrefrigivelser sier når du må bestille eller starte produksjonen, så varene kommer i tide.',
    regel: 'Frigivelsen er ordremottaket ledetiden tidligere. Frigivelser som skulle vært gjort før uke 1, legges i uke 1.',
  },
}

/** Forklaringen av selve raden (FR-18): hvordan den er beregnet. */
export function forklarRad(rad: Forklaringsrad): { svar: string; regel: string } {
  return RADFORKLARING[rad]
}

// ---------------------------------------------------------------------------
// Celleforklaringene
// ---------------------------------------------------------------------------

type Kontekst = {
  del: DelResultat
  deler: readonly DelResultat[]
  u: Utregning
  /** Uken, fra 1. */
  t: number
  /** Beskrivelsen slik den står i Excel, med liten forbokstav, siden den står midt i setningen (`iSetning`). Bøyes ikke. */
  navn: string
  varenummer: string
  ledetid: number
  horisont: number
  produseres: boolean
}

function bruttobehov(k: Kontekst): Forklaring {
  const { u, t, navn } = k
  if (u.prognostiserteBehov !== null) {
    return {
      svar: `Prognostiserte behov (arket MPS) er ${tall(u.prognostiserteBehov)} i uke ${t}.`,
      steg: [`Bruttobehov = prognostiserte behov = ${tall(u.bruttobehov)}`],
      tall: [{ tekst: `Prognostiserte behov i uke ${t}: ${tall(u.prognostiserteBehov)} (arket MPS)`, henvisning: null }],
      regel: RADFORKLARING.bruttobehov.regel,
    }
  }
  const linjer = u.bruttobehovFra.map((f) => {
    const forelder = k.deler.find((d) => d.del.varenummer === f.varenummer)?.del.beskrivelse ?? f.varenummer
    return { forelder, f, tekst: `${forelder}: ${tall(f.frigivelse)} × ${tall(f.antall)} = ${tall(f.frigivelse * f.antall)}` }
  })
  const steg = linjer.map((l) => l.tekst)
  if (linjer.length > 1) {
    steg.push(`Bruttobehov = ${linjer.map((l) => tall(l.f.frigivelse * l.f.antall)).join(' + ')} = ${tall(u.bruttobehov)}`)
  } else if (linjer.length === 0) {
    steg.push(`Bruttobehov = ${tall(u.bruttobehov)}`)
  }
  return {
    svar: u.bruttobehov === 0 ? `I uke ${t} trengs det ingen ${navn}.` : `I uke ${t} trengs det ${tall(u.bruttobehov)} ${navn}.`,
    steg,
    tall: linjer.map((l) => ({ tekst: l.tekst, henvisning: celle(l.f.varenummer, 'planlagteOrdrefrigivelser', t) })),
    regel: 'Bruttobehovet er frigivelsene til delene over, ganget med antall per enhet. En felles del har én linje per overordnet del.',
  }
}

function planlagteMottak(k: Kontekst): Forklaring {
  const { del, u, t, navn } = k
  const mottak = del.planlagteMottak[t - 1] ?? 0
  const kommerNaa = fremskyndedeTilOgMed(del, t).filter((m) => m.mottaksuke === t)
  const steg = [`Planlagte mottak = ${tall(mottak)} (fra arket Planlagte mottak)`]
  const tallene: Forklaring['tall'] = [{ tekst: `Planlagte mottak i uke ${t}: ${tall(mottak)}`, henvisning: null }]
  let svar =
    mottak === 0 ? `Det kommer ingen planlagte mottak av ${navn} i uke ${t}.` : `I uke ${t} kommer det ${tall(mottak)} ${navn} som allerede er bestilt.`
  if (kommerNaa.length > 0) {
    svar = perFraUke(kommerNaa)
      .map((gruppe) => fremskyndetTekst(del, gruppe, gruppe[0]?.fraUke ?? t))
      .join(' ')
    for (const m of kommerNaa) {
      steg.push(`Mottaket på ${tall(m.antall)} er regnet med fra uke ${m.fraUke} (rad ${m.excelRad} i arket Planlagte mottak)`)
      tallene.push({ tekst: `Mottaket på ${tall(m.antall)} er regnet med i uke ${m.fraUke} (nettobehov i uke ${m.fraUke}: ${tall(del.nettobehov[m.fraUke - 1] ?? 0)})`, henvisning: celle(k.varenummer, 'nettobehov', m.fraUke) })
    }
  }
  for (const m of u.fremskyndedeMottak) {
    tallene.push({
      tekst: `Mottaket på ${tall(m.antall)} i uke ${m.mottaksuke} (rad ${m.excelRad} i arket Planlagte mottak) er regnet med fra uke ${t}`,
      henvisning: celle(k.varenummer, 'planlagteMottak', m.mottaksuke),
    })
  }
  return { svar, steg, tall: tallene, regel: RADFORKLARING.planlagteMottak.regel }
}

function forventetLagerbeholdning(k: Kontekst): Forklaring {
  const { del, u, t } = k
  const lager = del.forventetLagerbeholdning[t - 1] ?? 0
  const forrige = t === 1 ? del.del.lagerbeholdning : (del.forventetLagerbeholdning[t - 2] ?? 0)
  const mottak = del.planlagteMottak[t - 1] ?? 0
  const ordremottak = del.planlagteOrdremottak[t - 1] ?? 0
  const forklaring: Forklaring = {
    svar: `Lageret er ${tall(lager)} ved slutten av uke ${t}.`,
    steg: [
      'Forventet lagerbeholdning = lager forrige uke + planlagte mottak − bruttobehov + planlagt ordremottak',
      `Forventet lagerbeholdning = ${tall(forrige)} + ${tall(mottak)} − ${tall(u.bruttobehov)} + ${tall(ordremottak)} = ${tall(lager)}`,
    ],
    tall: [
      {
        tekst: t === 1 ? `Lagerbeholdningen fra malen: ${tall(forrige)}` : `Lager forrige uke: ${tall(forrige)}`,
        henvisning: t === 1 ? null : celle(k.varenummer, 'forventetLagerbeholdning', t - 1),
      },
      { tekst: `Planlagte mottak: ${tall(mottak)}`, henvisning: celle(k.varenummer, 'planlagteMottak', t) },
      { tekst: `Bruttobehov: ${tall(u.bruttobehov)}`, henvisning: celle(k.varenummer, 'bruttobehov', t) },
      { tekst: `Planlagt ordremottak: ${tall(ordremottak)}`, henvisning: celle(k.varenummer, 'planlagteOrdremottak', t) },
    ],
    regel: RADFORKLARING.forventetLagerbeholdning.regel,
  }
  const igjen = fremskyndedeTilOgMed(del, t).filter((m) => m.mottaksuke > t)
  if (igjen.length > 0) forklaring.svar = `${forklaring.svar} ${fremskyndetTekst(del, igjen, t)}`
  if (u.forfaltMengde > 0) {
    forklaring.svar = `${forklaring.svar} ${tabellforklaring(t, u.disponibelEtterFremskynding, u.forfaltMengde, lager)} Se eksepsjonen.`
  }
  return forklaring
}

function nettobehov(k: Kontekst): Forklaring {
  const { del, u, t, navn } = k
  const ss = u.sikkerhetslager
  const tidligere = t === 1 ? [] : fremskyndedeTilOgMed(del, t - 1).filter((m) => m.mottaksuke >= t)
  const alleredeRegnet = tidligere.filter((m) => m.mottaksuke === t)
  const igjenFraForrige = tidligere.reduce((s, m) => s + m.antall, 0)
  const forrigeCelle = t === 1 ? del.del.lagerbeholdning : (del.forventetLagerbeholdning[t - 2] ?? 0)

  // Lag 2: disponibel beholdning med kjernens tall, så fremskyndingen steg for steg, så nettobehovet.
  const forrigeTekst = igjenFraForrige > 0 ? `(${tall(forrigeCelle)} + ${tall(igjenFraForrige)} regnet med fra uke ${[...new Set(tidligere.map((m) => m.fraUke))].join(' og ')})` : tall(u.beholdningForrigeUke)
  const steg = [
    `Disponibel beholdning = ${forrigeTekst} + ${tall(u.planlagteMottak)} − ${tall(u.bruttobehov)} = ${tall(u.disponibelForFremskynding)}`,
  ]
  let lopende = u.disponibelForFremskynding
  for (const m of u.fremskyndedeMottak) {
    steg.push(`Med mottaket fra uke ${m.mottaksuke}: ${tall(lopende)} + ${tall(m.antall)} = ${tall(lopende + m.antall)}`)
    lopende += m.antall
  }
  steg.push(`Nettobehov = maks(0, ${tall(ss)} − ${par(u.disponibelEtterFremskynding)}) = ${tall(u.nettobehov)}`)

  // Lag 3: tall som avviker fra cellene de lenker til, skrives delt opp.
  const tallene: Forklaring['tall'] = [
    t === 1
      ? { tekst: `Lagerbeholdningen fra malen: ${tall(del.del.lagerbeholdning)}`, henvisning: null }
      : { tekst: `Lager forrige uke: ${tall(forrigeCelle)}`, henvisning: celle(k.varenummer, 'forventetLagerbeholdning', t - 1) },
  ]
  for (const m of tidligere) {
    tallene.push({
      tekst: `Mottaket på ${tall(m.antall)} som er regnet med fra uke ${m.fraUke}`,
      henvisning: celle(k.varenummer, 'planlagteMottak', m.mottaksuke),
    })
  }
  const mottakIRaden = del.planlagteMottak[t - 1] ?? 0
  const regnetAllerede = alleredeRegnet.reduce((s, m) => s + m.antall, 0)
  tallene.push({
    tekst:
      regnetAllerede > 0 && mottakIRaden !== u.planlagteMottak
        ? `Planlagte mottak: ${tall(u.planlagteMottak)} (mottaket på ${tall(regnetAllerede)} er alt regnet med fra uke ${alleredeRegnet[0]?.fraUke ?? t})`
        : `Planlagte mottak: ${tall(u.planlagteMottak)}`,
    henvisning: celle(k.varenummer, 'planlagteMottak', t),
  })
  tallene.push({ tekst: `Bruttobehov: ${tall(u.bruttobehov)}`, henvisning: celle(k.varenummer, 'bruttobehov', t) })
  tallene.push({ tekst: `Sikkerhetslager: ${tall(ss)}`, henvisning: null })
  for (const m of u.fremskyndedeMottak) {
    tallene.push({
      tekst: `Mottaket på ${tall(m.antall)} i uke ${m.mottaksuke} er regnet med fra uke ${t}`,
      henvisning: celle(k.varenummer, 'planlagteMottak', m.mottaksuke),
    })
  }

  const igjen = fremskyndedeTilOgMed(del, t).filter((m) => m.mottaksuke > t)
  const svar =
    igjen.length > 0
      ? fremskyndetTekst(del, igjen, t)
      : u.nettobehov > 0
        ? `I uke ${t} mangler det ${tall(u.nettobehov)} ${navn} for å holde sikkerhetslageret på ${tall(ss)}.`
        : `I uke ${t} mangler det ingenting: disponibel beholdning er ${tall(u.disponibelEtterFremskynding)}, som holder sikkerhetslageret på ${tall(ss)}.`
  return { svar, steg, tall: tallene, regel: RADFORKLARING.nettobehov.regel }
}

function planlagteOrdremottak(k: Kontekst): Forklaring {
  const { del, u, t, navn } = k
  const antall = del.planlagteOrdremottak[t - 1] ?? 0
  let svar =
    antall === 0
      ? `Det trengs ingen ordremottak av ${navn} i uke ${t}.`
      : `I uke ${t} må ${tall(antall)} ${navn} ${k.produseres ? 'være ferdige' : 'komme'}.`
  if (u.forfaltMengde > 0) {
    svar = `${svar} De ${tall(u.forfaltMengde)} er regnet med i uke ${t}, men ${k.produseres ? 'er ferdige' : 'kommer'} tidligst i uke ${1 + k.ledetid}. Se eksepsjonen.`
  }
  return {
    svar,
    steg: [`Planlagt ordremottak = nettobehov = ${tall(antall)}`],
    tall: [{ tekst: `Nettobehov i uke ${t}: ${tall(u.nettobehov)}`, henvisning: celle(k.varenummer, 'nettobehov', t) }],
    regel: RADFORKLARING.planlagteOrdremottak.regel,
  }
}

function planlagteOrdrefrigivelser(k: Kontekst): Forklaring {
  const { del, t, navn, ledetid } = k
  const frigivelse = del.planlagteOrdrefrigivelser[t - 1] ?? 0
  // Ordremottakene som gir frigivelsen: i uke t er det ordremottaket i uke t + L. I uke 1 kommer også de forfalte, fra
  // ordremottak i ukene 1 til L.
  const fra = t === 1 ? 1 : t + ledetid
  const til = t === 1 ? 1 + ledetid : t + ledetid
  const deler: { uke: number; mengde: number; forfalt: boolean }[] = []
  for (let s = fra; s <= Math.min(til, k.horisont); s++) {
    const mengde = del.planlagteOrdremottak[s - 1] ?? 0
    if (mengde > 0) deler.push({ uke: s, mengde, forfalt: (del.utregning[s - 1]?.forfaltMengde ?? 0) > 0 })
  }
  const forfalt = deler.filter((d) => d.forfalt).reduce((s, d) => s + d.mengde, 0)
  const kommer = ledetid === 0 ? 'i samme uke' : `i uke ${t + ledetid}`
  let svar: string
  if (frigivelse === 0) svar = `Ingen ${k.produseres ? 'produksjonsordre skal startes' : 'bestilling skal sendes'} i uke ${t}.`
  else if (k.produseres) {
    svar = `Start produksjonen av ${tall(frigivelse)} ${navn} i uke ${t}, så de er ferdige ${kommer}.`
  } else {
    svar = `Bestill ${tall(frigivelse)} ${navn} i uke ${t}, så de kommer ${kommer}.`
  }
  if (forfalt > 0) {
    svar = `${svar} ${tall(forfalt)} av dem skulle vært ${k.produseres ? 'satt i produksjon' : 'bestilt'} før uke 1, så de ${k.produseres ? 'er ferdige' : 'kommer'} tidligst i uke ${1 + ledetid}.`
  }
  const deltekst = deler.map((d) => `${tall(d.mengde)}${d.forfalt ? ' forfalt' : ''} (ordremottak i uke ${d.uke})`)
  return {
    svar,
    steg:
      deler.length === 0
        ? [`Frigivelse i uke ${t} = 0`]
        : t === 1
          ? [`Frigivelse i uke 1 = ${deltekst.join(' + ')} = ${tall(frigivelse)}`]
          : [`Frigivelse i uke ${t} = ordremottak i uke ${t + ledetid} = ${tall(frigivelse)} (ledetid ${tall(ledetid)})`],
    tall: deler.map((d) => ({
      tekst: `Ordremottak i uke ${d.uke}: ${tall(d.mengde)}${d.forfalt ? ' (forfalt)' : ''}`,
      henvisning: celle(k.varenummer, 'planlagteOrdremottak', d.uke),
    })),
    regel: RADFORKLARING.planlagteOrdrefrigivelser.regel,
  }
}

/**
 * Forklaringen av én celle (FR-18): del, rad og uke (fra 1). `deler` er alle delene i resultatet og trengs bare for å skrive
 * navnet på de overordnede delene i bruttobehovet. Kaster hvis uken ikke finnes.
 */
export function forklarCelle(del: DelResultat, rad: Forklaringsrad, uke: number, deler: readonly DelResultat[] = []): Forklaring {
  const u = del.utregning[uke - 1]
  if (u === undefined) throw new Error(`Ingen utregning for ${del.del.varenummer} i uke ${uke}`)
  const k: Kontekst = {
    del,
    deler,
    u,
    t: uke,
    navn: iSetning(del.del.beskrivelse),
    varenummer: del.del.varenummer,
    ledetid: del.del.ledetid,
    horisont: del.utregning.length,
    produseres: del.del.type !== 'KJOPES_INN',
  }
  switch (rad) {
    case 'bruttobehov':
      return bruttobehov(k)
    case 'planlagteMottak':
      return planlagteMottak(k)
    case 'forventetLagerbeholdning':
      return forventetLagerbeholdning(k)
    case 'nettobehov':
      return nettobehov(k)
    case 'planlagteOrdremottak':
      return planlagteOrdremottak(k)
    case 'planlagteOrdrefrigivelser':
      return planlagteOrdrefrigivelser(k)
  }
}
