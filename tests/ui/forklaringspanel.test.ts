// Forklaringspanelet (Story 3.2, FR-18, UX-DR26): modellen bak målet og HTML-en til panelet.
//
// Dataene kommer gjennom den ekte kjeden (AD-16): les → valider → lagBestillingsplan (beregning og eksepsjoner, som i
// worker-en), med testeksempel 01 og 04. Klikk, tastatur, fokus, kunngjøringen over tid og arket på smal skjerm testes i e2e/forklaringspanel.spec.ts.

import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { DelResultat, Resultat } from '../../src/domene/typer.ts'
import { valider } from '../../src/domene/valider.ts'
import { les } from '../../src/excel/les.ts'
import { resultat as tekster } from '../../src/tekster/nb.ts'
import { Forklaringspanel } from '../../src/ui/forklaringspanel/Forklaringspanel.tsx'
import { lagBestillingsplan } from '../../src/worker/kjor.ts'
import {
  andreEksepsjoner,
  eksepsjonerFor,
  eksepsjonsplass,
  henvisningsplass,
  hoppPlass,
  KOLONNE_FELT,
  KOLONNE_RADNAVN,
  malFraPlass,
  markorplass,
  plassFraMal,
  RADER,
  valgEtterFilter,
  type Forklaringsmal,
  type RadId,
} from '../../src/ui/resultat/tabell-modell.ts'
import { testeksempelSti } from '../hjelpere/fasit-leser.ts'

function beregn(nr: string): Resultat {
  const filnavn = `testeksempel-${nr}.xlsx`
  const lest = les(readFileSync(testeksempelSti(nr)), filnavn)
  if (!lest.ok) throw new Error(`${filnavn}: ${lest.feil.kode}`)
  const validert = valider(lest.verdi)
  if (!validert.ok) throw new Error(`${filnavn}: ugyldig fil`)
  // Samme vei som worker-en: beregningen og så eksepsjonene og de kritiske delene.
  return lagBestillingsplan(validert.verdi)
}

const R01 = beregn('01')
const R04 = beregn('04')

const del = (resultat: Resultat, varenummer: string): DelResultat => {
  const d = resultat.deler.find((x) => x.del.varenummer === varenummer)
  if (d === undefined) throw new Error(`Fant ikke ${varenummer}`)
  return d
}

const alle = (resultat: Resultat) => new Set(resultat.deler.map((d) => d.del.varenummer))

function tegn(resultat: Resultat, mal: Forklaringsmal, synlige = alle(resultat)): string {
  return renderToStaticMarkup(
    createElement(Forklaringspanel, {
      mal,
      del: del(resultat, mal.varenummer),
      deler: resultat.deler,
      eksepsjoner: eksepsjonerFor(mal, resultat.eksepsjoner),
      andre: andreEksepsjoner(mal, resultat.eksepsjoner),
      synlige,
      onLukk: () => {},
      onHenvisning: () => {},
      onVis: () => {},
    }),
  )
}

/** Teksten uten tagger, med enkle mellomrom. */
const tekst = (html: string): string => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

const HJUL_NETTOBEHOV_1: Forklaringsmal = { type: 'CELLE', varenummer: '300-003', rad: 'nettobehov', uke: 1 }

describe('Forklaringsmålet (tabell-modell.ts)', () => {
  it('delens felt gir DEL, radnavnet RAD og en ukecelle CELLE med uke = kolonne − 1', () => {
    expect(malFraPlass({ varenummer: '300-003', r: 3, k: KOLONNE_FELT })).toEqual({ type: 'DEL', varenummer: '300-003' })
    expect(malFraPlass({ varenummer: '300-003', r: 3, k: KOLONNE_RADNAVN })).toEqual({ type: 'RAD', varenummer: '300-003', rad: 'nettobehov' })
    expect(malFraPlass({ varenummer: '300-003', r: 3, k: 2 })).toEqual(HJUL_NETTOBEHOV_1)
    expect(malFraPlass({ varenummer: '300-003', r: 5, k: 11 })).toEqual({ type: 'CELLE', varenummer: '300-003', rad: 'planlagteOrdrefrigivelser', uke: 10 })
    expect(malFraPlass({ varenummer: '300-003', r: 9, k: 2 })).toBeNull()
  })

  it('plassFraMal går tilbake til cellen, og delens felt beholder raden når fokus står i samme del', () => {
    expect(plassFraMal(HJUL_NETTOBEHOV_1, null)).toEqual({ varenummer: '300-003', r: 3, k: 2 })
    expect(plassFraMal({ type: 'RAD', varenummer: '300-003', rad: 'bruttobehov' }, null)).toEqual({ varenummer: '300-003', r: 0, k: KOLONNE_RADNAVN })
    const delmal: Forklaringsmal = { type: 'DEL', varenummer: '300-003' }
    expect(plassFraMal(delmal, { varenummer: '300-003', r: 4, k: KOLONNE_FELT })).toEqual({ varenummer: '300-003', r: 4, k: KOLONNE_FELT })
    expect(plassFraMal(delmal, { varenummer: '300-004', r: 4, k: 2 })).toEqual({ varenummer: '300-003', r: 0, k: KOLONNE_FELT })
    // Fram og tilbake gir samme celle.
    for (const plass of [
      { varenummer: '300-001', r: 0, k: 2 },
      { varenummer: '300-001', r: 2, k: KOLONNE_RADNAVN },
      { varenummer: '300-001', r: 5, k: 11 },
    ]) {
      expect(plassFraMal(malFraPlass(plass)!, plass)).toEqual(plass)
    }
  })

  it('en henvisning fra 3.1 blir cellen den peker på', () => {
    expect(henvisningsplass({ varenummer: '100-002', rad: 'planlagteOrdrefrigivelser', uke: 1 })).toEqual({ varenummer: '100-002', r: 5, k: 2 })
  })

  it('eksepsjonerFor: cellen gir eksepsjonene som er markert der, delens felt alle delens, og radnavnet ingen', () => {
    expect(eksepsjonerFor(HJUL_NETTOBEHOV_1, R01.eksepsjoner).map((e) => e.kode)).toEqual(['BESTILLING_FORSINKET'])
    expect(eksepsjonerFor({ ...HJUL_NETTOBEHOV_1, uke: 2 }, R01.eksepsjoner)).toEqual([])
    expect(eksepsjonerFor({ type: 'RAD', varenummer: '300-003', rad: 'nettobehov' }, R01.eksepsjoner)).toEqual([])
    expect(eksepsjonerFor({ type: 'DEL', varenummer: '300-006' }, R01.eksepsjoner).map((e) => e.kode)).toEqual(['LEDETID_OVERSKRIDER_HORISONT'])
    expect(eksepsjonerFor({ type: 'DEL', varenummer: '300-001' }, R01.eksepsjoner)).toEqual([])
    // Hver eksepsjon i 01 og 04 hører til nøyaktig én celle eller delens felt, i den sorterte rekkefølgen.
    for (const resultat of [R01, R04]) {
      for (const e of resultat.eksepsjoner) {
        const plass = markorplass(e)
        const mal: Forklaringsmal = plass.type === 'DEL' ? { type: 'DEL', varenummer: e.varenummer } : { ...plass, varenummer: e.varenummer }
        const funnet = eksepsjonerFor(mal, resultat.eksepsjoner)
        expect(funnet).toContain(e)
        expect(funnet).toEqual(resultat.eksepsjoner.filter((x) => funnet.includes(x)))
      }
    }
  })

  it('valgEtterFilter lukker panelet når delen med målet skjules, og beholder det ellers', () => {
    const kritiske = R01.deler.filter((d) => d.kritisk)
    expect(valgEtterFilter<Forklaringsmal>({ type: 'DEL', varenummer: '300-001' }, kritiske)).toBeNull()
    expect(valgEtterFilter<Forklaringsmal>(HJUL_NETTOBEHOV_1, kritiske)).toEqual(HJUL_NETTOBEHOV_1)
  })
})

describe('Panelet (Forklaringspanel.tsx) med testeksempel 01', () => {
  it('Hjul, Nettobehov uke 1: <aside> med navn, h3, Bestilling forsinket øverst og så de fire lagene', () => {
    const html = tegn(R01, HJUL_NETTOBEHOV_1)
    expect(html).toMatch(/^<aside class="forklaringspanel" aria-label="Forklaring">/)
    expect(html).not.toContain('aria-live="assertive"')
    expect(html).toContain('<h3 class="forklaringspanel-overskrift" id="forklaringspanel-overskrift" tabindex="-1">300-003 Hjul – Nettobehov, uke 1</h3>')
    const t = tekst(html)
    // Rekkefølgen: overskrift, verdien, Lukk, eksepsjonen, lag 1, utregningen, tallene og regelen.
    const rekkefolge = [
      '300-003 Hjul – Nettobehov, uke 1',
      '50',
      'Lukk',
      'Bestilling forsinket · uke 1',
      'Bestillingen skulle vært sendt før uke 1.',
      'Melding:',
      'Hvorfor:',
      'I uke 1 mangler det 50 hjul for å holde sikkerhetslageret på 30.',
      'Utregning',
      'Tallene',
      'Regelen',
    ].map((s) => t.indexOf(s))
    expect(rekkefolge.every((i) => i >= 0)).toBe(true)
    expect([...rekkefolge].sort((a, b) => a - b)).toEqual(rekkefolge)
    expect(html.match(/class="eksepsjonskort /g)).toHaveLength(1)
    expect(html).toContain('<h4>Utregning</h4>')
    // Utregningen som tabell, og siste steg er resultatet.
    expect(html).toContain('<tr class="forklaring-resultat"><th scope="row">Nettobehov</th><td>= maks(0, 30 − (−20)) = 50</td></tr>')
    // Kunngjøringen står tom når panelet tegnes første gang.
    expect(html).toContain('<p class="skjult-visuelt forklaring-kunngjoring" aria-live="polite"></p>')
    expect(html).toContain('<p class="forklaringspanel-verdi">50</p>')
  })

  it('bruttobehovet: henvisningen er en knapp når delen vises, og ren tekst når filteret skjuler den (G1)', () => {
    const mal: Forklaringsmal = { type: 'CELLE', varenummer: '300-003', rad: 'bruttobehov', uke: 1 }
    expect(tegn(R01, mal)).toContain('<button type="button" class="lenkeknapp">Kontorstol Basic: 20 × 5 = 100</button>')
    const bareKritiske = new Set(R01.deler.filter((d) => d.kritisk).map((d) => d.del.varenummer))
    const skjult = tegn(R01, mal, bareKritiske)
    expect(skjult).not.toContain('<button type="button" class="lenkeknapp">Kontorstol Basic')
    expect(tekst(skjult)).toContain('Kontorstol Basic: 20 × 5 = 100 (skjult av filteret)')
  })

  it('en henvisning uten celle (lagerbeholdningen fra malen) er ren tekst', () => {
    const html = tegn(R01, { type: 'CELLE', varenummer: '300-003', rad: 'forventetLagerbeholdning', uke: 1 })
    expect(html).toContain('<li>Lagerbeholdningen fra malen: 80</li>')
  })

  it('radnavnet gir radforklaringen fra 3.1, uten eksepsjoner og uten verdi', () => {
    const html = tegn(R01, { type: 'RAD', varenummer: '300-003', rad: 'nettobehov' })
    const t = tekst(html)
    expect(t).toContain('300-003 Hjul – Nettobehov')
    expect(t).toContain('Nettobehov er det som mangler for å holde sikkerhetslageret.')
    expect(html).not.toContain('eksepsjonskort')
    expect(html).not.toContain('forklaringspanel-verdi')
    expect(html).toContain('<h4>Regelen</h4>')
  })

  it('delens felt med eksepsjon viser den, og uten eksepsjon «Ingen eksepsjoner» og delens fakta', () => {
    expect(tekst(tegn(R01, { type: 'DEL', varenummer: '300-006' }))).toContain('Ledetid overskrider horisont · hele delen')
    const sete = tegn(R01, { type: 'DEL', varenummer: '300-001' })
    const t = tekst(sete)
    expect(t).toContain('300-001 Sete')
    expect(t).toContain(tekster.panel.ingenEksepsjoner)
    expect(sete).toContain('class="forklaring-delfakta"')
    expect(t).toContain('Komponent')
  })

  // Testen tegner panelet for hvert mål i testeksempel 01 og 04 (hver del, rad og celle). Alene tar den under 1 s, men i hele
  // suiten, med en worker per testfil, har den brukt 4–7 s og gått over standardgrensen på 5 s. Derfor egen tidsgrense.
  it('ingen tekst i panelet inneholder undefined, NaN eller null, for alle mål i testeksempel 01 og 04', { timeout: 30_000 }, () => {
    for (const resultat of [R01, R04]) {
      for (const d of resultat.deler) {
        const v = d.del.varenummer
        const mal: Forklaringsmal[] = [
          { type: 'DEL', varenummer: v },
          ...RADER.map((rad): Forklaringsmal => ({ type: 'RAD', varenummer: v, rad })),
          ...d.utregning.flatMap((_, i) => RADER.map((rad): Forklaringsmal => ({ type: 'CELLE', varenummer: v, rad, uke: i + 1 }))),
        ]
        for (const m of mal) expect(tekst(tegn(resultat, m)), JSON.stringify(m)).not.toMatch(/\bundefined\b|\bNaN\b|\bnull\b/)
      }
    }
  })
})

describe('Panelet med testeksempel 04', () => {
  it('en celle med to eksepsjoner viser begge øverst, i den sorterte rekkefølgen', () => {
    const celler = new Map<string, number>()
    for (const e of R04.eksepsjoner) {
      const p = markorplass(e)
      if (p.type === 'CELLE') celler.set(`${e.varenummer}|${p.rad}|${p.uke}`, (celler.get(`${e.varenummer}|${p.rad}|${p.uke}`) ?? 0) + 1)
    }
    const [nokkel] = [...celler].find(([, n]) => n >= 2) ?? []
    expect(nokkel).toBeDefined()
    const [varenummer, rad, uke] = nokkel!.split('|') as [string, RadId, string]
    const mal: Forklaringsmal = { type: 'CELLE', varenummer, rad, uke: Number(uke) }
    const html = tegn(R04, mal)
    const forventet = eksepsjonerFor(mal, R04.eksepsjoner).map((e) => tekster.tabell.eksepsjonsnavn[e.kode])
    expect(forventet.length).toBeGreaterThanOrEqual(2)
    const merker = [...html.matchAll(/class="eksepsjonskort-merke">.*?<span>([^<]+)<\/span>/g)].map((m) => m[1]!.split(' · ')[0])
    expect(merker).toEqual(forventet)
  })
})

describe('Tekstene i resultat.panel', () => {
  it('overskriftene for celle, rad og del', () => {
    expect(tekster.panel.overskrift.celle('300-003', 'Hjul', 'Nettobehov', 1)).toBe('300-003 Hjul – Nettobehov, uke 1')
    expect(tekster.panel.overskrift.rad('300-003', 'Hjul', 'Nettobehov')).toBe('300-003 Hjul – Nettobehov')
    expect(tekster.panel.overskrift.del('300-003', 'Hjul')).toBe('300-003 Hjul')
    expect(tekster.panel.kunngjoring('300-003 Hjul', 'Ingen eksepsjoner')).toBe('300-003 Hjul. Ingen eksepsjoner')
  })
})

describe('De andre eksepsjonene i delen (Story 3.3, UX-DR26)', () => {
  const HJUL_BRUTTOBEHOV_3: Forklaringsmal = { type: 'CELLE', varenummer: '300-003', rad: 'bruttobehov', uke: 3 }

  it('en celle uten eksepsjon i en del med eksepsjoner gir delens eksepsjoner, men et radnavn gir ingen (V3, Carmen)', () => {
    const e = andreEksepsjoner(HJUL_BRUTTOBEHOV_3, R01.eksepsjoner)
    expect(e.map((x) => x.kode)).toEqual(['BESTILLING_FORSINKET'])
    expect(andreEksepsjoner({ type: 'RAD', varenummer: '300-003', rad: 'nettobehov' }, R01.eksepsjoner)).toEqual([])
  })

  it('ikke for en celle som selv har eksepsjon, ikke for delens felt og ikke for en del uten eksepsjoner', () => {
    expect(andreEksepsjoner(HJUL_NETTOBEHOV_1, R01.eksepsjoner)).toEqual([])
    expect(andreEksepsjoner({ type: 'DEL', varenummer: '300-003' }, R01.eksepsjoner)).toEqual([])
    const utenEksepsjon = R01.deler.find((d) => !R01.eksepsjoner.some((e) => e.varenummer === d.del.varenummer))!
    expect(andreEksepsjoner({ type: 'RAD', varenummer: utenEksepsjon.del.varenummer, rad: 'nettobehov' }, R01.eksepsjoner)).toEqual([])
  })

  it('«Vis» flytter til cellen eksepsjonen er markert i, og til delens felt for Ledetid overskrider horisont', () => {
    const hjul = R01.eksepsjoner.find((e) => e.varenummer === '300-003')!
    expect(eksepsjonsplass(hjul)).toEqual({ varenummer: '300-003', r: RADER.indexOf('nettobehov'), k: 2 })
    const stolfot = R01.eksepsjoner.find((e) => e.kode === 'LEDETID_OVERSKRIDER_HORISONT')!
    expect(eksepsjonsplass(stolfot)).toEqual({ varenummer: stolfot.varenummer, r: 0, k: KOLONNE_FELT })
  })

  it('«Vis» går til samme celle som et hopp fra kritiske deler, når delen har én eksepsjon', () => {
    const hjul = R01.eksepsjoner.find((e) => e.varenummer === '300-003')!
    expect(eksepsjonsplass(hjul)).toEqual(hoppPlass(R01.eksepsjoner, '300-003'))
  })

  it('HTML: «Hjul har 1 eksepsjon:» med navn og «Vis», og ingenting for en celle med egen eksepsjon', () => {
    const html = tegn(R01, HJUL_BRUTTOBEHOV_3)
    expect(tekst(html)).toContain('Hjul har 1 eksepsjon: Bestilling forsinket, uke 1 → Vis')
    expect(html).toContain('aria-label="Vis Bestilling forsinket, uke 1. Bestillingen skulle vært sendt før uke 1."')
    expect(html).toContain('class="andre-eksepsjoner"')
    expect(tegn(R01, HJUL_NETTOBEHOV_1)).not.toContain('andre-eksepsjoner')
    expect(tegn(R01, { type: 'DEL', varenummer: '300-003' })).not.toContain('andre-eksepsjoner')
  })

  it('verdien står under overskriften i toppen, til venstre for «Lukk», og over «Hjul har 1 eksepsjon:» (#87)', () => {
    const html = tegn(R01, HJUL_BRUTTOBEHOV_3)
    expect(html).toMatch(
      /<div class="forklaringspanel-topp"><div class="forklaringspanel-tittel"><h3 [^>]*>300-003 Hjul – Bruttobehov, uke 3<\/h3><p class="forklaringspanel-verdi">[^<]+<\/p><\/div><button type="button" class="knapp">Lukk<\/button><\/div>/,
    )
    expect(html.indexOf('forklaringspanel-verdi')).toBeLessThan(html.indexOf('andre-eksepsjoner'))
    expect(tegn(R01, HJUL_NETTOBEHOV_1)).toContain(
      '<div class="forklaringspanel-tittel"><h3 class="forklaringspanel-overskrift" id="forklaringspanel-overskrift" tabindex="-1">300-003 Hjul – Nettobehov, uke 1</h3><p class="forklaringspanel-verdi">50</p></div>',
    )
    // Uten verdi (radnavn) står bare overskriften i kolonnen, uten et tomt element.
    expect(tegn(R01, { type: 'RAD', varenummer: '300-003', rad: 'nettobehov' })).toMatch(
      /<div class="forklaringspanel-tittel"><h3 [^>]*>300-003 Hjul – Nettobehov<\/h3><\/div>/,
    )
  })

  it('HTML: Ledetid overskrider horisont står som «hele delen»', () => {
    const stolfot = R01.eksepsjoner.find((e) => e.kode === 'LEDETID_OVERSKRIDER_HORISONT')!
    const html = tegn(R01, { type: 'CELLE', varenummer: stolfot.varenummer, rad: 'bruttobehov', uke: 1 })
    expect(tekst(html)).toContain(`${stolfot.beskrivelse} har 1 eksepsjon: Ledetid overskrider horisont, hele delen → Vis`)
  })

  it('HTML: en del med flere eksepsjoner får én «Vis» per eksepsjon, og flertall i innledningen (testeksempel 04)', () => {
    const per = new Map<string, number>()
    for (const e of R04.eksepsjoner) per.set(e.varenummer, (per.get(e.varenummer) ?? 0) + 1)
    const [varenummer, antall] = [...per.entries()].find(([, n]) => n >= 2)!
    const html = tegn(R04, { type: 'CELLE', varenummer, rad: 'bruttobehov', uke: 1 })
    expect(tekst(html)).toContain(`har ${antall} eksepsjoner:`)
    expect(html.match(/aria-label="Vis /g)).toHaveLength(antall)
  })

  it('overskriften har en fast id og tabindex -1, så «Gå til forklaringen» kan flytte fokus dit', () => {
    const html = tegn(R01, HJUL_NETTOBEHOV_1)
    expect(html).toMatch(/<h3 class="forklaringspanel-overskrift" id="forklaringspanel-overskrift" tabindex="-1">/)
  })

  it('teksten: «1 eksepsjon» og «2 eksepsjoner», «Vis» og «Gå til forklaringen»', () => {
    const t = tekster.panel
    expect(t.andreEksepsjoner.innledning('Hjul', 1)).toBe('Hjul har 1 eksepsjon:')
    expect(t.andreEksepsjoner.innledning('Hodestøtte', 2)).toBe('Hodestøtte har 2 eksepsjoner:')
    expect(t.andreEksepsjoner.visNavn('Bestilling forsinket, uke 1', 'Bestillingen skulle vært sendt før uke 1.')).toBe(
      'Vis Bestilling forsinket, uke 1. Bestillingen skulle vært sendt før uke 1.',
    )
    expect(t.gaTilForklaringen).toBe('Gå til forklaringen')
  })
})

describe('Unike navn på «Vis»-knappene (Story 3.3, V4, Carmen)', () => {
  const navnPaVisknapper = (html: string): string[] => [...html.matchAll(/aria-label="(Vis [^"]*)"/g)].map((m) => m[1]!)

  it('i alle deler med flere eksepsjoner i testeksempel 01 og 04 har hver «Vis» et eget navn, også to Mottak forsinket i samme uke', () => {
    for (const resultat of [R01, R04]) {
      const per = new Map<string, number>()
      for (const e of resultat.eksepsjoner) per.set(e.varenummer, (per.get(e.varenummer) ?? 0) + 1)
      for (const [varenummer, antall] of per) {
        if (antall < 2) continue
        const navn = navnPaVisknapper(tegn(resultat, { type: 'CELLE', varenummer, rad: 'bruttobehov', uke: 1 }))
        expect(navn, varenummer).toHaveLength(antall)
        expect(new Set(navn).size, `${varenummer}: ${navn.join(' | ')}`).toBe(antall)
      }
    }
  })

  it('300-028 Hodestøtte i testeksempel 04 har to Mottak forsinket i uke 2, med ulike navn', () => {
    const navn = navnPaVisknapper(tegn(R04, { type: 'CELLE', varenummer: '300-028', rad: 'bruttobehov', uke: 1 }))
    const mottak = navn.filter((n) => n.startsWith('Vis Mottak forsinket, uke 2'))
    expect(mottak.length).toBeGreaterThanOrEqual(2)
    expect(new Set(mottak).size).toBe(mottak.length)
  })
})

describe('Bare celler får linjen (V3) og delens felt og radnavn gir ingen (Story 3.3)', () => {
  it('ingen del i testeksempel 01–04 gir linjen for et radnavn eller delens felt', () => {
    for (const r of [R01, R04]) {
      for (const d of r.deler) {
        expect(andreEksepsjoner({ type: 'RAD', varenummer: d.del.varenummer, rad: 'bruttobehov' }, r.eksepsjoner)).toEqual([])
        expect(andreEksepsjoner({ type: 'DEL', varenummer: d.del.varenummer }, r.eksepsjoner)).toEqual([])
      }
    }
  })
})

describe('«har også»: eksepsjonene i delen utenom cellens egne (Story 3.3, K2/V1)', () => {
  /** 300-022 Skruesett M8 i testeksempel 04: Ledetid overskrider horisont og Bestilling forsinket. */
  const M8 = '300-022'
  const egne = R04.eksepsjoner.filter((e) => e.varenummer === M8)

  it('300-022 har Ledetid overskrider horisont og en eksepsjon med celle', () => {
    expect(egne.map((e) => e.kode)).toContain('LEDETID_OVERSKRIDER_HORISONT')
    expect(egne.some((e) => markorplass(e).type === 'CELLE')).toBe(true)
  })

  it('cellen med Bestilling forsinket får Ledetid som «andre», og ikke seg selv', () => {
    const celle = egne.map((e) => markorplass(e)).find((p) => p.type === 'CELLE')!
    if (celle.type !== 'CELLE') throw new Error('forventet en celle')
    const mal: Forklaringsmal = { type: 'CELLE', varenummer: M8, rad: celle.rad, uke: celle.uke }
    const andre = andreEksepsjoner(mal, R04.eksepsjoner)
    expect(andre.map((e) => e.kode)).toContain('LEDETID_OVERSKRIDER_HORISONT')
    expect(andre.length).toBe(egne.length - eksepsjonerFor(mal, R04.eksepsjoner).length)
    const html = tegn(R04, mal)
    expect(tekst(html)).toMatch(/har også \d+ (annen eksepsjon|andre eksepsjoner):/)
    expect(tekst(html)).toContain('Ledetid overskrider horisont, hele delen')
    // Cellens egne eksepsjoner står som kort, og er ikke med blant «andre».
    expect(html).toContain('eksepsjonskort')
  })

  it('«har også» står under cellens egne eksepsjonskort, ikke over (Carmen, #57)', () => {
    const celle = egne.map((e) => markorplass(e)).find((p) => p.type === 'CELLE')!
    if (celle.type !== 'CELLE') throw new Error('forventet en celle')
    const html = tegn(R04, { type: 'CELLE', varenummer: M8, rad: celle.rad, uke: celle.uke })
    const kort = html.indexOf('eksepsjonskort-liste')
    const andre = html.indexOf('andre-eksepsjoner')
    expect(kort).toBeGreaterThan(-1)
    expect(andre).toBeGreaterThan(kort)
  })

  it('en celle uten eksepsjon i samme del får «har», ikke «har også»', () => {
    const html = tegn(R04, { type: 'CELLE', varenummer: M8, rad: 'bruttobehov', uke: 1 })
    expect(tekst(html)).toMatch(/Skruesett M8 har \d+ eksepsjoner?:/)
    expect(tekst(html)).not.toContain('har også')
  })

  it('teksten: «har også 1 annen eksepsjon:» og «har også 2 andre eksepsjoner:»', () => {
    const t = tekster.panel.andreEksepsjoner
    expect(t.innledning('Skruesett M8', 1, true)).toBe('Skruesett M8 har også 1 annen eksepsjon:')
    expect(t.innledning('Skruesett M8', 2, true)).toBe('Skruesett M8 har også 2 andre eksepsjoner:')
    expect(t.innledning('Hjul', 1)).toBe('Hjul har 1 eksepsjon:')
  })
})
