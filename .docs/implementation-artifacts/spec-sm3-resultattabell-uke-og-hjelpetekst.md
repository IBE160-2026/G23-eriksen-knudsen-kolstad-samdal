---
title: 'SM-3: «Uke» i hjørnet og hjelpetekst over resultattabellen'
type: 'feature'
created: '2026-12-11'
status: 'done'
route: 'dispatch'
baseline_commit: '54d39e6db3d70a003f8b36bd8683527fe8f87fcb'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/planning-artifacts/sprint-change-proposal-2026-12-11.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Tre av seks testpersoner feilet oppgave 3 i brukertesten (SM-3). De gikk fra Bestillingsforslag til resultattabellen og leste Bruttobehov eller Planlagte ordremottak i stedet for Planlagte ordrefrigivelser. Ordet «Uke» er skjult for øyet i ukeoverskriften.

**Approach:** Forslag 1 og 2 i `sprint-change-proposal-2026-12-11.md`, med dokumentene i forslag 4, i én PR til `main`: «Uke» synlig i det tomme hjørnet, og én hjelpetekst over verktøylinja. I tillegg føres ansvarlige og planen fra #114 inn i del 5 i forslaget.

**Beslutninger (Sebastian, 11.12):**
- Hjelpeteksten bruker «**Planlagte ordremottak** viser når varene fra forslagene kommer.» til Carmen har svart på funn 1 (#114, issuecomment-7632647690). Hele teksten: «**Planlagte ordrefrigivelser** viser hvor mye du må bestille eller sette i produksjon, og i hvilken uke, som i Bestillingsforslag. **Planlagte ordremottak** viser når varene fra forslagene kommer. **Bruttobehov** viser det som trengs i uka, før lager og planlagte mottak trekkes fra.»
- AK om skjermleseren formuleres som i funn 2: hjelpeteksten er knyttet til tabellen med `aria-describedby`, og det er prøvd i NVDA. AK lover ikke når den leses.
- Del 5: Sebastian utvikler (forslag 1, 2 og 4 i én PR, klar senest lørdag 12.12 kveld). Oda gjennomgår og gjør den visuelle kontrollen, med Idun som reserve (AD-18). Carmen skriver avsnitt 11 som egen PR, med Idun som gjennomgåer. Fletting senest søndag 13.12 kveld. Godkjent av gruppen 11.12 (issuecomment-7633249072). Oda tar NVDA-kontrollen på forhåndsvisningen i stedet for Carmen, som jobber på Mac (bekreftet av Oda 11.12, issuecomment-7634689585).

## Boundaries & Constraints

**Always:** Radnavnene i hjelpeteksten hentes fra `tabell.rader` i `nb.ts`. Hjelpeteksten står ett sted i `nb.ts`. Hver ukeoverskrift er fortsatt `<th scope="col">` med navnet «Uke 1» … «Uke H». Hjørnet er ikke et tabulator- eller piltaststopp. Uketallene, kolonnebreddene (gh-51) og det låste hjørnet ved rulling er uendret. Nye AK-ledd i Story 2.7 merkes «(lagt til etter brukertesten, SM-3, `sprint-change-proposal-2026-12-11.md`)».

**Never:** Ingen nye radnavn, ingen farge eller merke på rader, ingen lenke til Bestillingsforslag, ingen ny skriftstørrelse. Avsnitt 11 i `brukertest-resultat.md` (forslag 3) hører ikke til denne PR-en. Forslag 2 og 4 i forslaget skrives ikke om. Avvikene står i del 5.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|---|---|---|---|
| Resultat vises | Testeksempel 01 | Hjelpeteksten står på egen linje over tegnforklaringen og filteret, de tre radnavnene i fet, «Uke» i hjørnet til høyre | N/A |
| Filter på | «Vis bare kritiske deler» | Hjelpeteksten og «Uke» står som før | N/A |
| Virtualisert tabell | Over 100 deler | Hjørnet har «Uke», ukeoverskriftene har `min-width` som før | N/A |
| Skjermleser | Fokus i rutenettet | Ukeoverskriften heter «Uke 3», ikke «Uke Uke 3». Tabellen har `aria-describedby` til hjelpeteksten | N/A |

</frozen-after-approval>

## Code Map

- `src/ui/resultat/Resultattabell.tsx` -- `<td className="tabellhjorne" colSpan={2} />` (l. 539) og `.tabellverktoy` (l. 506). `BILDETEKST_ID` (l. 69) er mønsteret for en fast id. `aria-describedby` settes på `<table role="grid">`.
- `src/tekster/nb.ts` -- `resultat.tabell` (l. 828): `ukeOrd`, `rader`. Ny `hjelp` som liste av `{ rad, tekst }`, der `rad` er en nøkkel i `rader`.
- `src/ui/felles/sider.css` -- `.tabellhjorne` er allerede høyrejustert i samme stil som `thead th`. `.forslag-hjelp` (l. 1082: 14 px, `ink-secondary`, `max-width: 80ch`) er stilen som følges, men uten `max-width` (full bredde).
- `tests/ui/resultattabell.test.ts` -- l. 121–126 forventer «Uke 1 … Uke 10» for hele `<thead>`.
- `e2e/*` -- flere tester måler layouten under `thead` (forklaringspanel, hopp, ytelse, tastatur, kritiske deler). Bare `.tabellhjorne` og `thead th` brukes, og hjørnet er en `<td>`.
- `.docs/planning-artifacts/epics.md` (Story 2.7, l. 1071; plan l. 358), `ux-designs/ux-COSI - MRP-2026-11-22/DESIGN.md` (l. 389), `EXPERIENCE.md` (l. 163), `sprint-change-proposal-2026-12-11.md` (beslutning 1 og 6, del 5).

## Tasks & Acceptance

**Execution:**
- [x] `src/tekster/nb.ts` -- legg til `tabell.hjelp` med teksten fra beslutningen.
- [x] `src/ui/resultat/Resultattabell.tsx` -- `<p id=… className="tabell-hjelp">` over `.tabellverktoy` med `<strong>` for radnavnene. `<span aria-hidden="true">{t.ukeOrd}</span>` i hjørnet. `aria-describedby` på tabellen.
- [x] `src/ui/felles/sider.css` -- `.tabell-hjelp`: `margin: 0`, 14 px, `ink-secondary`.
- [x] `tests/ui/resultattabell.test.ts` -- ukeoverskriften: 10 × `<th scope="col">` med «Uke n», «Uke» i hjørnet er `aria-hidden`. Ny test: hjelpeteksten ordrett, tre `<strong>` med radnavnene, `aria-describedby` peker på den.
- [x] `epics.md` -- to nye AK-ledd i Story 2.7 og henvisning i planen (forslag 4), med AK-en fra funn 2 og teksten fra beslutningen. `updated`.
- [x] `DESIGN.md`, `EXPERIENCE.md` -- som i forslag 4, med teksten fra beslutningen. `updated`.
- [x] `sprint-change-proposal-2026-12-11.md` -- del 5: ansvarlige og planen, og en merknad om den midlertidige teksten og AK-en etter funn 1 og 2. Beslutning 1 og 6 merkes som besluttet 11.12. Status og `updated`.

**Acceptance Criteria:**
- Gitt seksjonen Resultattabell, når den vises, så står hjelpeteksten ordrett på egen linje i full bredde over verktøylinja, uten å dekke eller klemme den.
- Gitt 1366 × 630 og 1366 × 768, når Resultattabell velges i seksjonsmenyen, så er minst én hel del (seks rader) synlig under ukeoverskriften.
- Gitt hele e2e-suiten i Chromium og Firefox, når den kjøres, så er den grønn.

## Implementation Notes

- Implementert direkte i hovedøkten (ingen implementeringsagent). Hjelpeteksten er `tabell.hjelp` i `nb.ts`, en liste av `{ rad, tekst }`. `as const` på `resultat` gjør `rad` til en nøkkel i `rader`, så et feil radnavn gir typefeil.
- E2e-testen for SM-3 i `e2e/resultattabell.spec.ts` dekker kriteriet for bestått visuell kontroll i begge vinduene, filter på, `aria-describedby` og navnet «Uke 3».
- Første kjøring av hele e2e-suiten: 432 av 434 besto. `hopp-til-forklaringen.spec.ts:473` feilet i Firefox for 300-022 og 300-005: `del-markert` (1,6 s) var borte før kontrollen under full last. Filen besto alene i Firefox (36 av 36). Testen er ikke endret i denne PR-en.
- `.tabellomrade` `max-height` er endret fra `- 120px` til `- 170px` etter gjennomgangen (se triage). Målt i Chromium etter hopp fra seksjonsmenyen: bunnen av området sto 12 px over vinduet før endringen, 39 px under med hjelpeteksten (43 px høy), og i vinduet med 170 px.
- Etter PR-en: Carmen hadde allerede godkjent hjelpeteksten 11.12 kl. 21:17 (issuecomment-7633402631), og ba Oda ta NVDA-kontrollen fordi hun jobber på Mac. Kommentaren i `nb.ts` og del 5 er rettet. Teksten er uendret.
- Etter rettelsene: `tsc -b`, lint, 1622 enhetstester og hele e2e-suiten (434 av 434 i Chromium og Firefox) er grønne.
- Skjermbilder i Chromium og Firefox, 1366 × 630 og 1366 × 768: hjelpeteksten står på to linjer i full bredde, «Uke» står til høyre i hjørnet, og hele 100-002 med seks rader er synlig.

## Spec Change Log

## Review Triage Log

| Kilde | Funn | Vurdering | Begrunnelse | Rute |
|---|---|---|---|---|
| verification-gap, edge | Testen «står ordrett» bytter tagger med mellomrom, så manglende mellomrom rundt `<strong>` oppdages ikke | medium | `tekst()` bytter hver tag med mellomrom. Teksten er hovedtiltaket i SM-3 | patch: taggene fjernes uten mellomrom |
| edge | `tabellomrade` går under vinduet etter hopp, fordi 120 px ikke regner med hjelpeteksten | medium | Målt: bunnen sto 669 px i et vindu på 630 px (før endringen 618 px). Bunnen av tabellen og den vannrette rullefeltet lå utenfor vinduet | patch: 170 px og en e2e-kontroll av at bunnen er i vinduet |
| edge | Ukeoverskriften sammenlignes ikke med kjøringslinjen | low | Det måles bare mot `thead`. Billig kontroll | patch |
| edge | `not.toContain('tabIndex')` skiller mellom store og små bokstaver | low | Den eksakte `toBe` på linjen over vokter allerede, men kontrollen bør tåle begge skrivemåter | patch: `/tabindex/i` |
| blind | Ingen frist for svaret på funn 1 | low | Fristen (lørdag formiddag) sto bare i #114 | patch: i del 5 |
| blind | Teksten er midlertidig ett sted, men «ordrett» i AK og EXPERIENCE.md | low | Del 5 sier at AK, EXPERIENCE.md og testene endres sammen med `nb.ts`. Ellers må det legges merknader på flere steder | avvist |
| blind | NVDA-kontrollen har ingen reserve | low | Planen er besluttet av gruppen. Tas med som åpent punkt, ikke som kode | avvist (åpent punkt) |
| blind | Teksten nevner ikke Planlagte mottak og bruker «forslagene» | false | Teksten er besluttet av mennesker (forslag 2 og beslutningen i Intent) | avvist |
| blind | «lager» alene bryter ordbanken | false | Ordbanken forbyr «forventet lager», ikke «lager» (Felles del bruker «Lager») | avvist |
| blind, edge | Ingen test for at piltastene hopper over hjørnet | false | `plassFra` og `flytt` bruker bare `[data-k]`. Hjørnet var en `<td>` uten `data-k` før endringen også | avvist |
| blind | «Uten å klemme verktøylinja» er ikke testet | low | Hjelpeteksten er en egen blokk og endrer ikke bredden til verktøylinja. Skjermbildene viser den uendret | avvist |
| blind | Dokumentene plasserer hjelpeteksten ulikt | false | Verktøylinja inneholder tegnforklaringen, og begge står over tabellen. Det er samme sted | avvist |
| blind | Uklart om forslaget er godkjent | false | Teksten sier bare at ansvarlige og planen er godkjent, og status er «utkast» | avvist |
| blind | Planen har datoer og ID-er uten lenker | low | Samme stil som i resten av forslaget og loggene | avvist |
| blind | Spesifikasjonen er ikke med i diffen | false | Den er holdt utenfor med vilje (claims-fila) | avvist |
| blind | Virtualisert tabell ikke testet med hjelpeteksten | false | `ytelse.spec.ts` (ytelse-1000.xlsx) besto i begge nettlesere i hele suiten | avvist |
| edge | Den visuelle kontrollen er ikke testet med panelet åpent eller filteret på | low | Kriteriet i del 5 gjelder hopp fra seksjonsmenyen. Filter på er dekket av synlighetstesten. Med panelet åpent blir det i verste fall én linje til (cirka 20 px), og med 170 px er det fortsatt plass til en del | avvist |

## Verification

**Commands:**
- `npx tsc -b` -- ingen feil
- `npm run lint` -- ingen feil
- `npm test` -- alle grønne
- `npm run test:e2e` -- Chromium og Firefox grønne

**Manual checks:**
- Skjermbilder av resultattabellen i 1366 × 630 og 1366 × 768 (testeksempel 01) etter kriteriet for bestått visuell kontroll i del 5.
- NVDA på forhåndsvisningen (Oda): tabellen har beskrivelsen. Godkjent 12.12 (kommentar i PR #120).
