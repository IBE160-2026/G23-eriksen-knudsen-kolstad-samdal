// Seksjonen Kritiske deler (Story 2.10, FR-16, UX-DR17): hvilken celle et hopp lander i, setningene i vanlig språk
// og HTML-en med eksempeldata fra testeksempel 01. Hoppet, fokus og rulling testes i nettleseren
// (e2e/kritiske-deler.spec.ts, venter på Story 2.5).

import { createElement, isValidElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { Kjorer } from '../../src/app/kjoring.ts'
import { startTilstand, Tilstandskontekst } from '../../src/app/tilstand-handlinger.ts'
import type { Bestillingsforslag, Eksepsjon, Kjoring, Resultat as ResultatData } from '../../src/domene/typer.ts'
import { eksepsjoner as eksTekster } from '../../src/tekster/nb.ts'
import { Linje } from '../../src/ui/resultat/KritiskeDeler.tsx'
import { Resultat } from '../../src/ui/resultat/Resultat.tsx'
import { hoppEksepsjon, hoppPlass } from '../../src/ui/resultat/tabell-modell.ts'
import { EKSEPSJONER_01, KANSELLER_MOTTAK_02 } from '../domene/typer-eksempler.ts'
import { KJORING_TABELL, RESULTAT_TABELL } from './resultattabell-eksempel.ts'

const KJORER: Kjorer = { kjor: () => Promise.resolve({ type: 'OPPTATT' }), pagar: () => false }

function tegn(resultat: ResultatData = RESULTAT_TABELL): string {
  const kjoring: Kjoring = { ...KJORING_TABELL, resultat }
  const verdi = { tilstand: { ...startTilstand, kjoring }, send: () => {}, kjorer: KJORER }
  return renderToStaticMarkup(createElement(Tilstandskontekst, { value: verdi }, createElement(Resultat)))
}

function seksjon(html: string): string {
  return /<section class="resultat-seksjon"[^>]*>[\s\S]*?<\/section>/.exec(html)?.[0] ?? ''
}

function tekst(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

const forslag = (varenummer: string, uke: number, mengde: number, forfalt = 0): Bestillingsforslag => ({
  varenummer,
  beskrivelse: varenummer,
  frigivelsesuke: uke,
  mengde,
  forfaltMengde: forfalt,
  art: 'INNKJOP',
})

describe('hoppPlass: cellen med delens første eksepsjon som har en celle (UX-DR17, K2/V1)', () => {
  it('Bestilling forsinket: Nettobehov i uke 1 (rad 3, kolonne 2)', () => {
    expect(hoppPlass(EKSEPSJONER_01, '300-003')).toEqual({ varenummer: '300-003', r: 3, k: 2 })
  })

  it('Mottak forsinket for 300-005 Gassfjær: Nettobehov i uke 3', () => {
    expect(hoppPlass(EKSEPSJONER_01, '300-005')).toEqual({ varenummer: '300-005', r: 3, k: 4 })
  })

  it('Ledetid overskrider horisont for 300-006 Stolfot: delens felt', () => {
    expect(hoppPlass(EKSEPSJONER_01, '300-006')).toEqual({ varenummer: '300-006', r: 0, k: 0 })
  })

  it('Kanseller mottak: Planlagte mottak i mottaksuka', () => {
    expect(hoppPlass([KANSELLER_MOTTAK_02], '300-005')).toEqual({ varenummer: '300-005', r: 1, k: 6 })
  })

  it('har delen Ledetid overskrider horisont (hele delen, står først) og en eksepsjon med celle, lander hoppet i cellen (K2/V1)', () => {
    const horisont = EKSEPSJONER_01[3] as Eksepsjon
    const bestilling = { ...(EKSEPSJONER_01[0] as Eksepsjon), varenummer: '300-006' }
    // Som 300-022 Skruesett M8 i testeksempel 04: Bestilling forsinket i Nettobehov skal få fokus, ikke delens felt.
    expect(hoppPlass([horisont, bestilling], '300-006')).toEqual({ varenummer: '300-006', r: 3, k: 2 })
    expect(hoppPlass([bestilling, horisont], '300-006')).toEqual({ varenummer: '300-006', r: 3, k: 2 })
  })

  it('har delen bare eksepsjoner som gjelder hele delen, lander hoppet i delens felt', () => {
    const horisont = EKSEPSJONER_01[3] as Eksepsjon
    expect(hoppPlass([horisont], '300-006')).toEqual({ varenummer: '300-006', r: 0, k: 0 })
  })

  it('har delen flere eksepsjoner med celle, gjelder den første i den sorterte listen', () => {
    const forst = EKSEPSJONER_01[0] as Eksepsjon
    const senere = { ...(EKSEPSJONER_01[2] as Eksepsjon), varenummer: '300-003' }
    expect(hoppPlass([forst, senere], '300-003')).toEqual({ varenummer: '300-003', r: 3, k: 2 })
  })

  it('en del uten eksepsjoner gir null', () => {
    expect(hoppPlass(EKSEPSJONER_01, '300-001')).toBeNull()
  })
})

describe('setning i vanlig språk (EXPERIENCE.md › Eksepsjonsmeldinger)', () => {
  const [bestilling, sikkerhet, mottak, ledetid] = EKSEPSJONER_01 as [Eksepsjon, Eksepsjon, Eksepsjon, Eksepsjon]

  it('har en setning for hver eksepsjon, og den er aldri bare typenavnet', () => {
    expect(eksTekster.setning(bestilling)).toBe('Bestillingen skulle vært sendt før uke 1.')
    expect(eksTekster.setning(sikkerhet)).toBe('Bestillingen skulle vært sendt før uke 1, så sikkerhetslageret brukes.')
    expect(eksTekster.setning(mottak)).toBe('Mottaket i uke 4 trengs allerede i uke 3.')
    expect(eksTekster.setning(ledetid)).toBe('Planen er for kort til å vise alt som må bestilles nå.')
    expect(eksTekster.setning(KANSELLER_MOTTAK_02)).toBe('Mottaket i uke 5 trengs ikke innenfor horisonten.')
  })

  it('for en del som produseres selv, står det produksjonen og ikke bestillingen', () => {
    const produksjon = { ...bestilling, delstype: 'PRODUSERES_SELV' } as Eksepsjon
    expect(eksTekster.setning(produksjon)).toBe('Produksjonen skulle vært startet før uke 1.')
    expect(eksTekster.setning({ ...sikkerhet, delstype: 'FERDIGVARE' } as Eksepsjon)).toBe(
      'Produksjonen skulle vært startet før uke 1, så sikkerhetslageret brukes.',
    )
  })

  it('bruker «før uke 1» og aldri «uke 0», «frigitt» eller «før horisonten»', () => {
    for (const e of [...EKSEPSJONER_01, KANSELLER_MOTTAK_02]) {
      expect(eksTekster.setning(e as Eksepsjon)).not.toMatch(/uke 0|frigitt|før horisonten/)
    }
  })
})

describe('Kritiske deler: linjene (FR-16, UX-DR17)', () => {
  const html = tegn()
  const del = seksjon(html)
  const linjer = [...del.matchAll(/<li><button[\s\S]*?<\/button><\/li>/g)].map((m) => m[0])

  it('har h2 «Kritiske deler» og én linje per kritisk del i stykklisterekkefølge, før bestillingsforslagene', () => {
    expect(del).toContain('<h2 id="seksjon-kritiskeDeler" tabindex="-1">Kritiske deler</h2>')
    expect(linjer).toHaveLength(4)
    expect(linjer.map((l) => /kritisk-linje-varenummer">([^<]+)</.exec(l)?.[1])).toEqual([
      '300-003',
      '300-004',
      '300-005',
      '300-006',
    ])
    expect(html.indexOf('seksjon-kritiskeDeler')).toBeLessThan(html.indexOf('seksjon-bestillingsforslag'))
  })

  it('hele linjen er én knapp med tilgjengelig navn fra EXPERIENCE.md', () => {
    expect(linjer[0]).toMatch(/^<li><button type="button" class="kritisk-linje[^"]*"/)
    expect(linjer[0]).toContain(
      'aria-label="300-003 Hjul, Bestilling forsinket, uke 1. Bestillingen skulle vært sendt før uke 1. Se forklaring"',
    )
    expect(linjer[0]!.match(/<button/g)).toHaveLength(1)
  })

  it('viser varenummer, beskrivelse, type og nivå, merket med typenavn og uke, setningen og «Se forklaring →»', () => {
    const t = tekst(linjer[0] ?? '')
    expect(t).toContain('300-003 Hjul Komponent (Kjøpes inn) · nivå .1')
    expect(t).toContain('! Bestilling forsinket · uke 1 Bestillingen skulle vært sendt før uke 1.')
    expect(t).toContain('Se forklaring →')
  })

  it('viser første bestillingsforslag med forfalt mengde og antall forslag for denne delen, ikke for hele planen', () => {
    const resultat: ResultatData = {
      ...RESULTAT_TABELL,
      // Forslaget for 300-004 skal ikke telles med for Hjul.
      bestillingsforslag: [forslag('300-003', 1, 175, 50), forslag('300-004', 2, 60), forslag('300-003', 4, 150), forslag('300-003', 6, 125)],
    }
    const hjul = seksjon(tegn(resultat))
    expect(tekst(hjul)).toContain('Første bestillingsforslag: 175 i uke 1, 50 forfalt · 3 forslag for denne delen')
  })

  it('uten forfalt mengde står ikke «forfalt», og en del uten forslag sier det', () => {
    const t = tekst(del)
    expect(t).toContain('Første bestillingsforslag: 60 i uke 1, 10 forfalt · 1 forslag for denne delen') // 300-004 Armlene
    // Eksempeldataene har bare de første forslagene, så tallene her er ikke fasitens. Fasitens tekster står i e2e-testen.
    expect(tekst(linjer[3] ?? '')).toContain('Ingen bestillingsforslag') // 300-006 Stolfot
    const utenForfalt = tegn({ ...RESULTAT_TABELL, bestillingsforslag: [forslag('300-004', 2, 60)] })
    expect(tekst(seksjon(utenForfalt))).toContain('Første bestillingsforslag: 60 i uke 2 · 1 forslag for denne delen')
  })

  it('Ledetid overskrider horisont står som «hele delen», og venstrekanten har eksepsjonens farge', () => {
    expect(tekst(linjer[3] ?? '')).toContain('⧗ Ledetid overskrider horisont · hele delen')
    expect(linjer[3]).toContain('kant-eks-horisont')
    expect(linjer[0]).toContain('kant-eks-kritisk')
    expect(linjer[1]).toContain('kant-eks-sikkerhetslager')
    expect(linjer[2]).toContain('kant-eks-mottak')
  })

  it('en del med flere eksepsjoner viser alle, og kanten har fargen til eksepsjonen hoppet lander på (første med celle, Story 3.3)', () => {
    const horisont = { ...(EKSEPSJONER_01[3] as Eksepsjon), varenummer: '300-003' }
    const resultat = { ...RESULTAT_TABELL, eksepsjoner: [horisont, ...EKSEPSJONER_01.filter((e) => e.varenummer !== '300-006')] }
    const linje = [...seksjon(tegn(resultat)).matchAll(/<li><button[\s\S]*?<\/button><\/li>/g)].map((m) => m[0])[0] ?? ''
    expect(linje.match(/class="kritisk-eksepsjon"/g)).toHaveLength(2)
    // Ledetid gjelder hele delen og står først, men hoppet lander på Bestilling forsinket, så kanten er den kritiske fargen.
    expect(linje).toContain('kant-eks-kritisk')
    expect(linje).not.toContain('kant-eks-horisont')
    expect(linje).toContain('aria-label="300-003 Hjul, Ledetid overskrider horisont, hele delen, Bestilling forsinket, uke 1.')
  })

  it('har ikke farge alene: hvert merke har symbol og typenavn', () => {
    for (const linje of linjer) expect(linje).toMatch(/<span class="markor [^"]+" aria-hidden="true">[^<]+<\/span><span class="kritisk-eksepsjon-navn">/)
  })
})

describe('Kritiske deler uten kritiske deler (FR-16)', () => {
  const uten: ResultatData = {
    ...RESULTAT_TABELL,
    deler: RESULTAT_TABELL.deler.map((d) => ({ ...d, kritisk: false })),
    eksepsjoner: [],
    kritiskeDeler: [],
  }
  const html = tegn(uten)

  it('står bare «Ingen kritiske deler. Planen går opp for alle delene.» i en informasjonsboks, uten overskrift og liste', () => {
    expect(html).not.toMatch(/<h2[^>]*>Kritiske deler<\/h2>/)
    expect(html).not.toContain('class="kritiske-deler"')
    const boks = /<div class="informasjonsboks" id="seksjon-kritiskeDeler"[\s\S]*?<\/div>/.exec(html)?.[0] ?? ''
    expect(tekst(boks)).toBe('Ingen kritiske deler. Planen går opp for alle delene.')
  })

  it('meldingen har id-en og kan få fokus, så knappen og tallboksen for kritiske deler fører hit', () => {
    expect(html).toContain('id="seksjon-kritiskeDeler" tabindex="-1"')
    expect(html).toMatch(/<button[^>]*>Kritiske deler<span[^>]*>0<\/span><\/button>/)
  })

  it('seksjonen har ingen aria-labelledby til en overskrift som ikke finnes', () => {
    expect(html).not.toContain('aria-labelledby="seksjon-kritiskeDeler"')
  })

  it('filteret i tabellen er skjult', () => {
    expect(html).not.toContain('Vis bare kritiske deler')
  })
})

describe('Linje: unike React-nøkler (som Story 2.7)', () => {
  /** Nøklene til eksepsjonsspennene. React advarer om like nøkler først ved DOM-oppdatering, så testen går gjennom elementtreet. */
  function nokler(node: unknown, funnet: string[] = []): string[] {
    if (Array.isArray(node)) node.forEach((n) => nokler(n, funnet))
    else if (isValidElement(node)) {
      const element = node as ReactElement<{ children?: unknown; className?: string }>
      if (element.props.className === 'kritisk-eksepsjon' && element.key !== null) funnet.push(String(element.key))
      nokler(element.props.children, funnet)
    }
    return funnet
  }

  it('to Mottak forsinket i samme uke (300-028 i testeksempel 04) får hver sin nøkkel', () => {
    const base = EKSEPSJONER_01[1] as Eksepsjon
    const to: Eksepsjon[] = [
      { ...base, kode: 'MOTTAK_FORSINKET', uke: 2, mottaksuke: 3 } as Eksepsjon,
      { ...base, kode: 'MOTTAK_FORSINKET', uke: 2, mottaksuke: 5 } as Eksepsjon,
    ]
    const del = RESULTAT_TABELL.deler[0]!
    const tre = Linje({ del, eksepsjoner: to, resultat: RESULTAT_TABELL, onHopp: () => {} })
    const liste = nokler(tre)
    expect(liste).toHaveLength(2)
    expect(new Set(liste).size).toBe(2)
  })
})

describe('Kantfargen følger samme regel som hoppet (Story 3.3, K2/V1, Carmen)', () => {
  it('en del med Ledetid overskrider horisont (hele delen, står først) og Bestilling forsinket får fargen til Bestilling forsinket', () => {
    const horisont = { ...(EKSEPSJONER_01[3] as Eksepsjon), varenummer: '300-003' } as Eksepsjon
    const bestilling = EKSEPSJONER_01[0] as Eksepsjon
    const resultat: ResultatData = { ...RESULTAT_TABELL, eksepsjoner: [horisont, bestilling, ...EKSEPSJONER_01.slice(1, 3)] }
    const linje = (seksjon(tegn(resultat)).match(/<li>[\s\S]*?<\/li>/g) ?? [])[0] ?? ''
    expect(linje).toContain('300-003')
    expect(linje).toContain('kant-eks-kritisk')
    expect(linje).not.toContain('kant-eks-horisont')
  })

  it('en del som bare har Ledetid får lilla kant, som hoppet lander i delens felt', () => {
    const horisont = EKSEPSJONER_01[3] as Eksepsjon
    const resultat: ResultatData = { ...RESULTAT_TABELL, eksepsjoner: [horisont] }
    const linjer = seksjon(tegn(resultat)).match(/<li>[\s\S]*?<\/li>/g) ?? []
    expect(linjer.some((l) => l.includes('300-006') && l.includes('kant-eks-horisont'))).toBe(true)
  })

  it('hoppEksepsjon: første med celle, ellers første', () => {
    const horisont = EKSEPSJONER_01[3] as Eksepsjon
    const bestilling = EKSEPSJONER_01[0] as Eksepsjon
    expect(hoppEksepsjon([horisont, bestilling])).toBe(bestilling)
    expect(hoppEksepsjon([horisont])).toBe(horisont)
    expect(hoppEksepsjon([])).toBeUndefined()
  })
})
