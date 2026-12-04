// Forklaringstekstene (Story 3.1, FR-18, UX-DR26, AD-8, AD-9, AD-16).
//
// Testene kjører samme vei som appen: les → valider → byggStruktur → beregnBestillingsplan, for testeksempel 01–05. Ordlyden
// sammenlignes ikke ord for ord med fasiten. Testene kontrollerer at tallene i teksten stemmer med cellene i tabellen, at
// henvisningene peker på celler som finnes, at ordlyden om fremskyndede mottak og forfalte frigivelser aldri sier at en
// levering kommer i tide, og at eksemplene fra EXPERIENCE.md kommer ut slik de står der.

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { beregnBestillingsplan } from '../../src/domene/beregn.ts'
import { byggStruktur } from '../../src/domene/struktur.ts'
import type { DelResultat, Resultat } from '../../src/domene/typer.ts'
import { valider } from '../../src/domene/valider.ts'
import { les } from '../../src/excel/les.ts'
import { forklarCelle, forklarRad, iSetning, type Forklaring, type Forklaringsrad } from '../../src/tekster/forklaring.ts'
import { formaterTall } from '../../src/tekster/nb.ts'
import { testeksempelSti } from '../hjelpere/fasit-leser.ts'

const RADER: Forklaringsrad[] = [
  'bruttobehov',
  'planlagteMottak',
  'forventetLagerbeholdning',
  'nettobehov',
  'planlagteOrdremottak',
  'planlagteOrdrefrigivelser',
]

function beregn(nr: string): Resultat {
  const filnavn = `testeksempel-${nr}.xlsx`
  const lest = les(readFileSync(testeksempelSti(nr)), filnavn)
  if (!lest.ok) throw new Error(`${filnavn}: ${lest.feil.kode}`)
  const validert = valider(lest.verdi)
  if (!validert.ok) throw new Error(`${filnavn}: ugyldig fil`)
  return beregnBestillingsplan(validert.verdi, byggStruktur(validert.verdi.stykkliste))
}

const EKSEMPLER = ['01', '02', '03', '04', '05'] as const
const RESULTAT = Object.fromEntries(EKSEMPLER.map((nr) => [nr, beregn(nr)])) as Record<(typeof EKSEMPLER)[number], Resultat>

const del = (nr: (typeof EKSEMPLER)[number], varenummer: string): DelResultat => {
  const d = RESULTAT[nr].deler.find((x) => x.del.varenummer === varenummer)
  if (d === undefined) throw new Error(`Fant ikke ${varenummer} i testeksempel ${nr}`)
  return d
}

const forklar = (nr: (typeof EKSEMPLER)[number], varenummer: string, rad: Forklaringsrad, uke: number): Forklaring =>
  forklarCelle(del(nr, varenummer), rad, uke, RESULTAT[nr].deler)

const alt = (f: Forklaring): string => [f.svar, ...f.steg, ...f.tall.map((t) => t.tekst), f.regel].join('\n')
const t = (n: number): string => formaterTall(n)

/** Cellens verdi i tabellen, slik den står i serien. */
const verdi = (d: DelResultat, rad: Forklaringsrad, uke: number): number => (d[rad] as number[])[uke - 1] ?? 0

describe('Hjul uke 1 i testeksempel 01 (FR-18, EXPERIENCE.md › Forklaringspanel)', () => {
  it('nettobehovet: lagerbeholdning 80, mottak 0, bruttobehov 100, disponibel −20, SS 30 og nettobehov 50', () => {
    const f = forklar('01', '300-003', 'nettobehov', 1)
    expect(f.svar).toBe('I uke 1 mangler det 50 hjul for å holde sikkerhetslageret på 30.')
    expect(f.steg).toEqual(['Disponibel beholdning = 80 + 0 − 100 = −20', `Nettobehov = maks(0, 30 − (−20)) = 50`.replace('−20', t(-20)).replace('(−20)', `(${t(-20)})`)])
    expect(f.tall.map((x) => x.tekst)).toEqual([
      'Lagerbeholdningen fra malen: 80',
      'Planlagte mottak: 0',
      'Bruttobehov: 100',
      'Sikkerhetslager: 30',
    ])
    expect(f.tall[0]?.henvisning).toBeNull()
    expect(f.tall[1]?.henvisning).toEqual({ varenummer: '300-003', rad: 'planlagteMottak', uke: 1 })
  })

  it('bruttobehovet viser den overordnede delen med frigivelse × antall', () => {
    const f = forklar('01', '300-003', 'bruttobehov', 1)
    expect(f.svar).toBe('I uke 1 trengs det 100 hjul.')
    expect(f.steg).toHaveLength(1)
    expect(f.steg[0]).toMatch(/: 20 × 5 = 100$/)
    expect(f.tall[0]?.henvisning).toEqual({ varenummer: '100-002', rad: 'planlagteOrdrefrigivelser', uke: 1 })
  })

  it('forventet lagerbeholdning: 80 + 0 − 100 + 50 = 30, og forfalt frigivelse forklares ut fra at tabellen regner med at de 50 kommer i tide', () => {
    const f = forklar('01', '300-003', 'forventetLagerbeholdning', 1)
    expect(f.svar).toContain('Lageret er 30 ved slutten av uke 1.')
    expect(f.steg[1]).toBe('Forventet lagerbeholdning = 80 + 0 − 100 + 50 = 30')
    expect(f.svar).toContain('Tabellen viser 30')
    expect(f.svar).toContain('Se eksepsjonen.')
    expect(f.tall[0]?.henvisning).toBeNull()
  })

  it('planlagt ordremottak med forfalt frigivelse: «kommer tidligst i uke 2. Se eksepsjonen.»', () => {
    const f = forklar('01', '300-003', 'planlagteOrdremottak', 1)
    expect(f.svar).toBe('I uke 1 må 50 hjul komme. De 50 er regnet med i uke 1, men kommer tidligst i uke 2. Se eksepsjonen.')
  })

  it('planlagt ordrefrigivelse i uke 1: 175 = 50 forfalt (ordremottak i uke 1) + 125 (ordremottak i uke 2)', () => {
    const f = forklar('01', '300-003', 'planlagteOrdrefrigivelser', 1)
    expect(f.steg).toEqual(['Frigivelse i uke 1 = 50 forfalt (ordremottak i uke 1) + 125 (ordremottak i uke 2) = 175'])
    expect(f.svar).toContain('Bestill 175 hjul i uke 1')
    expect(f.svar).toContain('50 av dem skulle vært bestilt før uke 1')
    expect(f.svar).toContain('så de kommer tidligst i uke 2')
    expect(f.tall.map((x) => x.henvisning?.uke)).toEqual([1, 2])
  })
})

describe('Fremskyndet mottak: Gassfjær (300-005) i testeksempel 01', () => {
  it('uke 3: EXPERIENCE-teksten ordrett, med «Det forutsetter at leverandøren kan levere tidligere.»', () => {
    const f = forklar('01', '300-005', 'forventetLagerbeholdning', 3)
    expect(f.svar).toBe(
      'Lageret er 0 ved slutten av uke 3. Mottaket på 100 står i uke 4, men er regnet med fra uke 3. ' +
        'Derfor er forventet lagerbeholdning 0 i uke 3, under sikkerhetslageret på 10, men det trengs ingen ny bestilling. ' +
        'Det forutsetter at leverandøren kan levere tidligere.',
    )
    expect(f.steg[1]).toBe('Forventet lagerbeholdning = 30 + 0 − 30 + 0 = 0')
  })

  it('uke 3, nettobehov: steget skrives ut med mottaket, og nettobehovet er 0', () => {
    const f = forklar('01', '300-005', 'nettobehov', 3)
    expect(f.steg).toEqual([
      'Disponibel beholdning = 30 + 0 − 30 = 0',
      'Med mottaket fra uke 4: 0 + 100 = 100',
      'Nettobehov = maks(0, 10 − 100) = 0',
    ].map((s) => s.replace('− 100) = 0', `− ${t(100)}) = 0`)))
    expect(f.svar).toContain('men er regnet med fra uke 3')
  })

  it('uke 4: lag 2 og 3 deler opp tallene som avviker fra cellene', () => {
    const f = forklar('01', '300-005', 'nettobehov', 4)
    expect(f.steg[0]).toBe('Disponibel beholdning = (0 + 100 regnet med fra uke 3) + 0 − 20 = 80')
    const mottak = f.tall.find((x) => x.tekst.startsWith('Planlagte mottak'))
    expect(mottak?.tekst).toBe('Planlagte mottak: 0 (mottaket på 100 er alt regnet med fra uke 3)')
    expect(mottak?.henvisning).toEqual({ varenummer: '300-005', rad: 'planlagteMottak', uke: 4 })
    expect(f.tall.some((x) => x.tekst === 'Mottaket på 100 som er regnet med fra uke 3')).toBe(true)
  })

  it('mottaksuka (uke 4): planlagte mottak sier at mottaket står her, men er regnet med fra uke 3', () => {
    const f = forklar('01', '300-005', 'planlagteMottak', 4)
    expect(f.svar).toContain('Mottaket på 100 står i uke 4, men er regnet med fra uke 3.')
    expect(f.steg[1]).toContain('rad ')
    expect(f.svar).toContain('Det forutsetter at leverandøren kan levere tidligere.')
  })
})

describe('Testeksempel 04: uker der nettobehovet er over 0 eller sikkerhetslageret er 0', () => {
  it('300-026 Låseskive uke 1: «under 0, og det trengs likevel en bestilling på 10»', () => {
    const f = forklar('04', '300-026', 'forventetLagerbeholdning', 1)
    expect(f.svar).toContain('under 0, og det trengs likevel en bestilling på 10.')
    expect(f.svar).not.toContain('under sikkerhetslageret på 0')
    expect(f.svar).not.toContain('men det trengs ingen ny bestilling')
  })

  it('300-026 Låseskive uke 1: forfalt og fremskyndet i samme uke, så tabellen viser lavere enn disponibel (tabellforklaring)', () => {
    const d = del('04', '300-026')
    const u = d.utregning[0]!
    expect(d.forventetLagerbeholdning[0]).toBeLessThan(u.disponibelEtterFremskynding)
    const f = forklar('04', '300-026', 'forventetLagerbeholdning', 1)
    expect(f.svar).toContain(`Tabellen viser ${t(d.forventetLagerbeholdning[0]!)} i uke 1, lavere enn ${t(u.disponibelEtterFremskynding)}.`)
    expect(f.svar).toContain('Se eksepsjonen.')
  })

  it('300-026 Låseskive uke 2: mottaket er ennå ikke kommet, og nettobehovet er over 0', () => {
    const d = del('04', '300-026')
    const n = d.utregning[1]!.nettobehov
    expect(n).toBeGreaterThan(0)
    const f = forklar('04', '300-026', 'nettobehov', 2)
    expect(f.svar).toContain(`og det trengs likevel en`)
    expect(f.svar).toContain(`på ${t(n)}.`)
  })

  it('300-028 Hodestøtte uke 4: nettobehov over 0 mens et mottak ikke er kommet', () => {
    const d = del('04', '300-028')
    expect(d.utregning[3]!.nettobehov).toBeGreaterThan(0)
    const f = forklar('04', '300-028', 'nettobehov', 4)
    expect(f.svar).toContain('likevel en')
    expect(f.svar).toContain('på 30.')
    expect(f.svar).toContain('under 0')
  })

  it('300-028 Hodestøtte uke 2: to mottak er fremskyndet til samme uke, og teksten har én setning per mottak', () => {
    const f = forklar('04', '300-028', 'nettobehov', 2)
    const antallMottak = f.svar.match(/Mottaket på/g)?.length ?? 0
    expect(antallMottak).toBe(del('04', '300-028').utregning[1]!.fremskyndedeMottak.length)
    expect(antallMottak).toBe(2)
    expect(f.steg.filter((s) => s.startsWith('Med mottaket fra uke'))).toHaveLength(2)
  })
})

describe('Del som produseres selv: ordene følger delstypen (EXPERIENCE.md › Voice and Tone)', () => {
  it('200-002 i testeksempel 02 uke 3: «produksjonsordre» og «produksjonen kan være ferdig tidligere», ikke leverandør', () => {
    const f = forklar('02', '200-002', 'forventetLagerbeholdning', 3)
    expect(f.svar).toContain('men det trengs ingen ny produksjonsordre.')
    expect(f.svar).toContain('Det forutsetter at produksjonen kan være ferdig tidligere.')
    expect(f.svar).not.toContain('leverandør')
  })

  it('en ferdigvare med forfalt frigivelse: «Start produksjonen av …» og «ferdige tidligst i uke»', () => {
    const f = forklar('02', '100-001', 'planlagteOrdrefrigivelser', 1)
    expect(f.svar).toContain('Start produksjonen av')
    expect(f.svar).toContain('er ferdige tidligst i uke')
    expect(f.svar).not.toContain('Bestill')
  })
})

describe('Felles del og ferdigprodukt', () => {
  it('skruesett M6 i testeksempel 02: bruttobehovet viser bidraget fra både sete og rygg, én linje per overordnet del', () => {
    const d = RESULTAT['02'].deler.find((x) => x.del.beskrivelse.includes('Skruesett') && x.del.overordnede.length >= 2)
    expect(d).toBeDefined()
    const uke = d!.utregning.findIndex((u) => u.bruttobehovFra.filter((f) => f.frigivelse > 0).length >= 2) + 1
    expect(uke).toBeGreaterThan(0)
    const f = forklarCelle(d!, 'bruttobehov', uke, RESULTAT['02'].deler)
    const linjer = f.steg.filter((s) => s.includes(' × '))
    expect(linjer.length).toBeGreaterThanOrEqual(2)
    expect(f.steg.at(-1)).toMatch(/^Bruttobehov = .* \+ .* = /)
    expect(new Set(f.tall.map((x) => x.henvisning?.varenummer)).size).toBeGreaterThanOrEqual(2)
  })

  it('ferdigproduktet bruker prognostiserte behov fra arket MPS', () => {
    const ferdig = RESULTAT['01'].deler[0]!
    const f = forklarCelle(ferdig, 'bruttobehov', 1, RESULTAT['01'].deler)
    expect(f.svar).toMatch(/^Prognostiserte behov \(arket MPS\) er \d+ i uke 1\.$/)
    expect(f.tall[0]?.henvisning).toBeNull()
  })
})

describe.each(EKSEMPLER)('testeksempel %s: alle celler', (nr) => {
  const resultat = RESULTAT[nr]

  it('alle seks radtyper har både radforklaring og celleforklaring for alle deler og uker, uten tomme lag', () => {
    for (const rad of RADER) {
      const r = forklarRad(rad)
      expect(r.svar.length).toBeGreaterThan(10)
      expect(r.regel.length).toBeGreaterThan(10)
    }
    for (const d of resultat.deler) {
      for (let uke = 1; uke <= d.utregning.length; uke++) {
        for (const rad of RADER) {
          const f = forklarCelle(d, rad, uke, resultat.deler)
          const sted = `${d.del.varenummer} ${rad} uke ${uke}`
          expect(f.svar.length, sted).toBeGreaterThan(5)
          expect(f.steg.length, sted).toBeGreaterThan(0)
          expect(f.regel.length, sted).toBeGreaterThan(5)
          expect(f.steg.every((s) => s.length > 0), sted).toBe(true)
        }
      }
    }
  })

  it('ingen tekst inneholder undefined, NaN eller null, og samme inndata gir samme tekst (FR-8)', () => {
    for (const d of resultat.deler) {
      for (let uke = 1; uke <= d.utregning.length; uke++) {
        for (const rad of RADER) {
          const a = alt(forklarCelle(d, rad, uke, resultat.deler))
          expect(a, `${d.del.varenummer} ${rad} uke ${uke}`).not.toMatch(/undefined|NaN|\bnull\b/)
          expect(alt(forklarCelle(d, rad, uke, resultat.deler))).toBe(a)
        }
      }
    }
  })

  it('hver henvisning peker på en celle som finnes, og teksten har cellens tall', () => {
    for (const d of resultat.deler) {
      for (let uke = 1; uke <= d.utregning.length; uke++) {
        for (const rad of RADER) {
          const f = forklarCelle(d, rad, uke, resultat.deler)
          for (const x of f.tall) {
            if (x.henvisning === null) continue
            const mal = resultat.deler.find((y) => y.del.varenummer === x.henvisning!.varenummer)
            const sted = `${d.del.varenummer} ${rad} uke ${uke}: «${x.tekst}»`
            expect(mal, sted).toBeDefined()
            expect(x.henvisning.uke, sted).toBeGreaterThanOrEqual(1)
            expect(x.henvisning.uke, sted).toBeLessThanOrEqual(mal!.utregning.length)
            expect(x.tekst, sted).toContain(t(verdi(mal!, x.henvisning.rad, x.henvisning.uke)))
          }
        }
      }
    }
  })

  it('forventet lagerbeholdning: regnestykket i lag 2 gir nøyaktig cellens tall, også med fremskynding', () => {
    for (const d of resultat.deler) {
      for (let uke = 1; uke <= d.utregning.length; uke++) {
        const f = forklarCelle(d, 'forventetLagerbeholdning', uke, resultat.deler)
        const forrige = uke === 1 ? d.del.lagerbeholdning : d.forventetLagerbeholdning[uke - 2]!
        const regnet = forrige + d.planlagteMottak[uke - 1]! - d.utregning[uke - 1]!.bruttobehov + d.planlagteOrdremottak[uke - 1]!
        expect(regnet, `${d.del.varenummer} uke ${uke}`).toBe(d.forventetLagerbeholdning[uke - 1])
        expect(f.steg[1]).toBe(
          `Forventet lagerbeholdning = ${t(forrige)} + ${t(d.planlagteMottak[uke - 1]!)} − ${t(d.utregning[uke - 1]!.bruttobehov)} + ${t(d.planlagteOrdremottak[uke - 1]!)} = ${t(regnet)}`,
        )
      }
    }
  })

  it('nettobehov: siste steg gir cellens tall, og disponibel beholdning er kjernens tall', () => {
    for (const d of resultat.deler) {
      for (let uke = 1; uke <= d.utregning.length; uke++) {
        const f = forklarCelle(d, 'nettobehov', uke, resultat.deler)
        expect(f.steg.at(-1), `${d.del.varenummer} uke ${uke}`).toMatch(new RegExp(`= ${t(d.nettobehov[uke - 1]!)}$`))
        expect(f.steg[0], `${d.del.varenummer} uke ${uke}`).toContain(`= ${t(d.utregning[uke - 1]!.disponibelForFremskynding)}`)
      }
    }
  })

  it('planlagte ordrefrigivelser: delene i lag 2 summerer til cellens tall', () => {
    for (const d of resultat.deler) {
      for (let uke = 1; uke <= d.utregning.length; uke++) {
        const f = forklarCelle(d, 'planlagteOrdrefrigivelser', uke, resultat.deler)
        const frigivelse = d.planlagteOrdrefrigivelser[uke - 1]!
        const sum = f.tall.reduce((s, x) => s + (x.henvisning === null ? 0 : (d.planlagteOrdremottak[x.henvisning.uke - 1] ?? 0)), 0)
        expect(sum, `${d.del.varenummer} uke ${uke}`).toBe(frigivelse)
      }
    }
  })

  it('bruttobehov: linjene summerer til cellens tall', () => {
    for (const d of resultat.deler) {
      for (let uke = 1; uke <= d.utregning.length; uke++) {
        const u = d.utregning[uke - 1]!
        if (u.prognostiserteBehov !== null) continue
        expect(u.bruttobehovFra.reduce((s, f) => s + f.frigivelse * f.antall, 0), `${d.del.varenummer} uke ${uke}`).toBe(u.bruttobehov)
      }
    }
  })

  it('ordlyden om fremskyndede mottak og forfalt frigivelse sier aldri at leveringen kommer i tide (Carmen)', () => {
    for (const d of resultat.deler) {
      for (let uke = 1; uke <= d.utregning.length; uke++) {
        const u = d.utregning[uke - 1]!
        for (const m of u.fremskyndedeMottak) {
          // Mottaket er regnet med fra uke `uke`. Cellene fra uke `uke` til mottaksuka sier det med ord.
          for (const rad of ['forventetLagerbeholdning', 'nettobehov'] as const) {
            const f = forklarCelle(d, rad, uke, resultat.deler)
            const sted = `${d.del.varenummer} ${rad} uke ${uke}`
            expect(f.svar, sted).toContain(`Mottaket på ${t(m.antall)} står i uke ${m.mottaksuke}, men er regnet med fra uke ${uke}.`)
            expect(f.svar, sted).toMatch(
              d.del.type === 'KJOPES_INN'
                ? /Det forutsetter at leverandøren kan levere tidligere./
                : /Det forutsetter at produksjonen kan være ferdig tidligere./,
            )
            expect(f.svar, sted).not.toMatch(new RegExp(`kommer (i|før) uke ${uke}\\b`))
            // Siste ledd følger nettobehovet i uka.
            if (u.nettobehov === 0) expect(f.svar, sted).toContain('ingen ny')
            else expect(f.svar, sted).toContain(`på ${t(u.nettobehov)}`)
            if ((d.forventetLagerbeholdning[uke - 1] ?? 0) < 0) expect(f.svar, sted).toContain('under 0')
          }
          const mot = forklarCelle(d, 'planlagteMottak', m.mottaksuke, resultat.deler)
          expect(mot.svar, `${d.del.varenummer} mottaksuke`).toContain(`Mottaket på ${t(m.antall)} står i uke ${m.mottaksuke}`)
        }
        if (u.forfaltMengde > 0) {
          const f = forklarCelle(d, 'planlagteOrdremottak', uke, resultat.deler)
          expect(f.svar).toContain(`${d.del.type === 'KJOPES_INN' ? 'kommer' : 'er ferdige'} tidligst i uke ${1 + d.del.ledetid}`)
          expect(f.svar).toContain('Se eksepsjonen.')
          expect(f.svar).not.toMatch(/kommer i tide/)
        }
      }
    }
  })
})

describe('forklarCelle: feil og kanter', () => {
  it('kaster når uken ikke finnes', () => {
    expect(() => forklarCelle(del('01', '300-003'), 'nettobehov', 99, RESULTAT['01'].deler)).toThrow()
    expect(() => forklarCelle(del('01', '300-003'), 'nettobehov', 0, RESULTAT['01'].deler)).toThrow()
  })

  it('uten listen over deler brukes varenummeret som navn på den overordnede delen', () => {
    const f = forklarCelle(del('01', '300-003'), 'bruttobehov', 1)
    expect(f.steg[0]).toMatch(/^100-\d+: /)
  })

  it('tusenskille og ekte minus i tallene', () => {
    expect(t(1200)).toBe('1 200')
    expect(t(-20)).toBe('−20')
  })
})

describe('delnavnet midt i setningen (Odas funn i #53)', () => {
  it('første bokstav blir liten, og en forkortelse står uendret', () => {
    expect(iSetning('Hjul')).toBe('hjul')
    expect(iSetning('Kontorstol Basic')).toBe('kontorstol Basic')
    expect(iSetning('Skruesett M8')).toBe('skruesett M8')
    expect(iSetning('USB-kabel')).toBe('USB-kabel')
    expect(iSetning('')).toBe('')
  })
})
