// Endringer på Resultat (Story 4.3, FR-20, UX-DR14–UX-DR16, UX-DR20, UX-DR27): seksjonen, seksjonsmenyen, den femte
// tallboksen, «Slik leser du resultatet», informasjonsboksen ved første kjøring og tekstene i endringslisten.

import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { Kjorer } from '../../src/app/kjoring.ts'
import { startTilstand, Tilstandskontekst } from '../../src/app/tilstand-handlinger.ts'
import type { Kjoring, Sammenligning } from '../../src/domene/typer.ts'
import { resultat as tekster } from '../../src/tekster/nb.ts'
import { Resultat } from '../../src/ui/resultat/Resultat.tsx'
import { antallForSeksjon, synligeSeksjoner, tell } from '../../src/ui/resultat/seksjoner.ts'
import { KJORING_01, RESULTAT_01 } from '../domene/typer-eksempler.ts'

const KJORER: Kjorer = { kjor: () => Promise.resolve({ type: 'OPPTATT' }), pagar: () => false }

function tegn(kjoring: Kjoring): string {
  const verdi = { tilstand: { ...startTilstand, kjoring }, send: () => {}, kjorer: KJORER }
  return renderToStaticMarkup(createElement(Tilstandskontekst, { value: verdi }, createElement(Resultat)))
}

function tekst(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

const FORRIGE = '2026-11-23T06:31:00.000Z'

/** Linjer for 300-003 Hjul, som er den eneste delen i RESULTAT_01, og en eksepsjon som finnes i resultatet. */
const SAMMENLIGNING: Sammenligning = {
  forrigeTidspunkt: FORRIGE,
  linjer: [
    { gruppe: 'BESTILLINGSFORSLAG', endring: 'ENDRET_MENGDE', varenummer: '300-003', uke: 1, mengdeFor: 130, mengdeEtter: 205 },
    { gruppe: 'BESTILLINGSFORSLAG', endring: 'FJERNET', varenummer: '300-003', uke: 2, mengdeFor: 40 },
    { gruppe: 'EKSEPSJON', endring: 'NY', varenummer: '300-003', uke: 1, kode: 'BESTILLING_FORSINKET' },
    { gruppe: 'EKSEPSJON', endring: 'BORTE', varenummer: '300-003', uke: 3, kode: 'MOTTAK_FORSINKET' },
  ],
}

const MED: Kjoring = { ...KJORING_01, resultat: RESULTAT_01, sammenligning: SAMMENLIGNING }
const FORSTE: Kjoring = { ...KJORING_01, resultat: RESULTAT_01, sammenligning: null, lagring: 'LAGRET' }

describe('seksjonene (UX-DR14, UX-DR27)', () => {
  it('Endringer står etter Bestillingsforslag og bare når det finnes en sammenligning', () => {
    expect(synligeSeksjoner(tell(RESULTAT_01))).toEqual(['kritiskeDeler', 'bestillingsforslag', 'resultattabell'])
    expect(synligeSeksjoner(tell(RESULTAT_01, SAMMENLIGNING))).toEqual(['kritiskeDeler', 'bestillingsforslag', 'endringer', 'resultattabell'])
  })

  it('antallet i seksjonsmenyen er antall linjer', () => {
    expect(antallForSeksjon('endringer', tell(RESULTAT_01, SAMMENLIGNING))).toBe(4)
  })
})

describe('første kjøring og blokkert lagring (UX-DR27)', () => {
  it('første kjøring: informasjonsboksen, men ingen seksjon, knapp eller tallboks for Endringer', () => {
    const html = tegn(FORSTE)
    expect(html).toContain('Første kjøring for Kontorstol Basic. Det finnes ingen tidligere kjøring å sammenligne med.')
    expect(html).not.toContain('id="seksjon-endringer"')
    expect(tekst(html)).not.toMatch(/Endringer \d/)
  })

  it('blokkert lagring: verken informasjonsboksen eller Endringer', () => {
    const html = tegn({ ...FORSTE, lagring: 'IKKE_LAGRET_BLOKKERT' })
    expect(html).not.toContain('Første kjøring for')
    expect(html).not.toContain('id="seksjon-endringer"')
  })
})

describe('Endringer med en sammenligning (UX-DR20)', () => {
  const html = tegn(MED)

  it('seksjonen, knappen i seksjonsmenyen, den femte tallboksen og linjen i «Slik leser du resultatet»', () => {
    expect(html).toContain('<h2 id="seksjon-endringer" tabindex="-1">Endringer</h2>')
    expect(html).toMatch(/<button[^>]*class="seksjonsknapp"[^>]*>Endringer<span class="seksjonsknapp-antall">4<\/span>/)
    expect(tekst(html)).toContain('4 Endringer Siden forrige kjøring for samme ferdigprodukt.')
    expect(html).toContain(tekster.slikLeserDu.endringer)
    expect(html).not.toContain('Første kjøring for')
  })

  it('overskriften sier hvilke to kjøringer som sammenlignes', () => {
    expect(html).toContain(tekster.endringer.overskrift(FORRIGE, KJORING_01.tidspunkt))
  })

  it('gruppene i fast rekkefølge med antall, og «ingen endringer» i en tom gruppe', () => {
    const t = tekst(html)
    expect(t).toContain('Bestillingsforslag (2)')
    expect(t).toContain('Eksepsjoner (2)')
    expect(t).toContain('Deler (0) ingen endringer')
    expect(t.indexOf('Bestillingsforslag (2)')).toBeLessThan(t.indexOf('Eksepsjoner (2)'))
  })

  it('Endret mengde skrives «130 → 205 (+75)» og kan velges', () => {
    expect(html).toContain('aria-label="Endret mengde: 300-003 Hjul, uke 1, 130 → 205 (+75). Se forklaring"')
    expect(html).toContain('<span class="endringsmerke endringsmerke-endret">Endret mengde</span>')
  })

  it('Ny eksepsjon kan velges, mens Fjernet og Borte er gjennomstreket tekst uten knapp', () => {
    expect(html).toContain('aria-label="Ny: 300-003 Hjul – Bestilling forsinket, uke 1. Se forklaring"')
    expect(html).toContain('<span class="endringsmerke endringsmerke-fjernet">Fjernet</span>')
    expect(html).toContain('<span class="endringslinje-tekst endringslinje-borte">300-003 Hjul – Mottak forsinket, uke 3</span>')
    expect(html.match(/class="endringslinje-knapp"/g)).toHaveLength(2)
  })

  it('ingen endringer: teksten med tidspunktet for forrige kjøring', () => {
    const tom = tegn({ ...MED, sammenligning: { forrigeTidspunkt: FORRIGE, linjer: [] } })
    expect(tom).toContain(tekster.endringer.ingen(FORRIGE))
    expect(tekster.endringer.ingen(FORRIGE)).toMatch(/^Ingen endringer i bestillingsforslag, eksepsjoner eller deler siden forrige kjøring \(\d\d\.\d\d kl\. \d\d:\d\d\)\. Andre tall kan ha endret seg\.$/)
    expect(tekst(tom)).toContain('0 Endringer Ingenting er endret i forslag, eksepsjoner eller deler.')
  })
})

describe('tekstene i endringslisten', () => {
  it('endret mengde med fortegn, også ned', () => {
    expect(tekster.endringer.endretMengde(130, 205)).toBe('130 → 205 (+75)')
    expect(tekster.endringer.endretMengde(205, 130)).toBe('205 → 130 (−75)')
  })

  it('overskriften med ett tidspunkt per dag', () => {
    expect(tekster.endringer.overskrift('2026-11-13T06:31:00.000Z', '2026-11-13T07:04:00.000Z')).toMatch(/^\d\d\.\d\d kl\. \d\d:\d\d → \d\d:\d\d$/)
    expect(tekster.endringer.overskrift('2026-11-12T12:00:00.000Z', '2026-11-14T12:00:00.000Z')).toMatch(/^\d\d\.\d\d kl\. \d\d:\d\d → \d\d\.\d\d kl\. \d\d:\d\d$/)
  })

  it('en eksepsjon for hele delen, og en del som ikke er i den nye kjøringen', () => {
    expect(tekster.endringer.eksepsjon('300-006', 'Stolfot', 'LEDETID_OVERSKRIDER_HORISONT', null)).toBe('300-006 Stolfot – Ledetid overskrider horisont, hele delen')
    expect(tekster.endringer.forslag('300-009', null, 2)).toBe('300-009, uke 2')
  })
})
