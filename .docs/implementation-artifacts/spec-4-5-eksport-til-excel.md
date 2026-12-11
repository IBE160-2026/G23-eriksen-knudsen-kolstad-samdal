---
title: 'Story 4.5: Eksport til Excel'
type: 'feature'
created: '2026-12-03'
status: 'done'
baseline_commit: '21126c4'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/planning-artifacts/epics.md'
  - '{project-root}/.docs/implementation-artifacts/spec-4-3-endringer-pa-resultat.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Kari kan ikke ta vare på planen, dele den eller bruke den uten appen (FR-22). Er lagringen blokkert, sier appen at hun skal eksportere, men knappen finnes ikke. Arket Sammenligning (FR-23) og eksporten er siste del av minstekravet.

**Approach:** «Eksporter til Excel» i kjøringslinjen lager en `.xlsx` fra `Kjoring` i `excel/eksport.ts` og laster den ned direkte (AD-15). Arkene har de samme kolonnene som fasitfilene i `testdata/`, så fasittesten kan lese eksporten tilbake med de samme strenge tolkerne og sammenligne tallene med fasiten. SheetJS og eksporten lastes først når knappen trykkes.

## Åpne valg som gruppen må ta før koden skrives

| # | Valg | Forslag (brukt i koden) |
|---|---|---|
| X1 | **Arkene og kolonnene.** epics.md sier hva fila skal ha, men ikke hvordan | Samme oppbygging som fasitfilene: «Resultattabell» som arket Fasittabell (Varenummer, Rad, Uke 1 … Uke H, seks rader per del, tom rad mellom delene), «Bestillingsforslag» og «Eksepsjoner» som i fasitene, og «Sammenligning» som i fasit 03. Først et ark «Om kjøringen» med ferdigprodukt, varenummer, horisont, tidspunkt og filnavn. Da kan eksporten testes mot fasitene uten egen leser |
| X2 | Hvilken meldingstekst står i arket Eksepsjoner? Panelet har «Melding:» og «Hvorfor:» | «Melding:»-teksten, som i panelet. Det er den samme kolonnen som i fasitene |
| X3 | Tittelen på arket Sammenligning. Fasit 03 sier «Fra testeksempel 02 til 03 …» | «Før/etter-sammenligning: ‹forrige tidspunkt› → ‹nytt tidspunkt›». Er det ingen endringer, står «Ingen endringer …» under tittelen, og overskriften står likevel |
| X4 | Melding for en eksepsjon som er borte, og linjer for deler | Borte: typenavnet (utdraget har ingen melding, slik `typer.ts` sier). Del: beskrivelsen i Etter (Ny) eller Før (Fjernet) |
| X5 | Når forsvinner «Excel-filen er lastet ned.»? UX-DR29 sier «til neste handling» | Ved neste klikk eller tastetrykk på siden |
| X6 | Last SheetJS først ved klikk | Ja. Eksporten er en egen fil i bygget (cirka 330 kB), så hovedsiden ikke blir tyngre (NFR-5) |

## Boundaries & Constraints

**Always:**
- **Knappen** «Eksporter til Excel» står i kjøringslinjen (UX-DR13, UX-DR28) og laster ned direkte, uten dialog. Fila lages i nettleseren og lastes ned som `blob:`-adresse med `download` (ingen server, ingen datautgang, AD-17, CSP uendret).
- **Filnavnet** er «COSI-MRP ‹beskrivelse› ‹ÅÅÅÅ-MM-DD›.xlsx», med datoen for kjøringen.
- **Innholdet** (FR-22): resultattabellen per del og uke, bestillingsforslagene, eksepsjonene med meldingene fra `tekster/nb.ts`, og ferdigproduktets navn, horisont og tidspunkt. Tall lagres som tall. Alle delene og alle forslagene er med, uansett filtrene på skjermen (FR-16, FR-17).
- **Sammenligning** (FR-23): arket er med når kjøringen har en sammenligning, også når det ikke er noen endringer. Linjene står i rekkefølgen fra `sammenlign` (AD-11), med etikettene fra endringslisten.
- **Meldingene** (UX-DR29) står i kjøringslinjen og kunngjøres én gang: «Excel-filen er lastet ned.» til neste handling, eller «Excel-filen kunne ikke lages. Prøv Eksporter til Excel en gang til.» til neste eksport lykkes. En feil endrer ikke resultatet eller den lagrede kjøringen (NFR-9).
- Bare `src/excel/` bruker SheetJS (AD-15). `app/eksport.ts` laster `excel/eksport.ts` dynamisk og laster ned fila. Tekstene står i `tekster/nb.ts` (`eksport`).

**Ask First:**
- Andre ark eller kolonner enn i X1.

**Never:**
- Formler, formatering som endrer tallene, eller tekst i tallcellene.
- Endringer på `brukertest`-branchen.

## Rekkefølge og avhengigheter

4.5 trenger sammenligningen i `Kjoring` (4.3, #68), så branchen bygger på `story/4.3-endringer` og skal flettes etter #66, #67 og #68. Den trenger ikke 4.4 (#69).

## Tester (AD-16, AD-18: `test:e2e` kjøres, siden `ui/` og `app/` endres)

**Fasittest** (`tests/fasit/eksport.test.ts`): kjøringen for testeksempel 01 eksporteres og leses tilbake med tolkerne i `tests/hjelpere/fasit-leser.ts`. Resultattabellen (med tall som tall), bestillingsforslagene og eksepsjonene er identiske med fasit 01. Eksporten etter 02 og så 03 har et ark Sammenligning med linjene fra fasit 03. Samme fil mot seg selv gir arket uten linjer, med «Ingen endringer …». Filnavnet har riktig form.

**Playwright** (`e2e/eksport.spec.ts`): med filteret på laster knappen ned en `.xlsx` (zip som starter med «PK») med riktig filnavn, meldingen står i kjøringslinjen og statusregionen, og forsvinner ved neste klikk. En eksport som feiler, gir feilmeldingen, endrer ikke resultatet eller den lagrede kjøringen, og meldingen står til neste eksport lykkes.

**For hånd (NFR-11, AD-16), av gruppen:**
- Eksportfila for testeksempel 01 med sammenligning åpnes uten feilmeldinger i Excel for Windows (Sebastian og Oda) og Excel for macOS (Carmen og Idun).
- Testeksempel 01 og 02 åpnes og lagres på nytt i Excel for Windows og Excel for macOS av de samme personene, og legges inn som egne testfiler i `testdata/`. De skal gi samme `Inndata` og samme resultat som de opprinnelige filene. Testen for dem kommer når filene finnes.

## Spec Change Log

| Dato | Endring | Av |
|---|---|---|
| 2026-12-03 | Første utkast, med koden | Claude (for Idun) |
| 2026-12-04 | Sebastians gjennomgang av #70: X1–X6 godkjent av Sebastian og Idun (4. desember, D1 B) med to endringer. X3: «(FR-20)» er fjernet fra tittelen på arket Sammenligning. X2: «med tallet fra tabellen der det finnes» er strøket, siden «Melding:» aldri bruker det. Rettet direkte: meldingene kunngjøres med den felles hjelperen `app/kunngjoring.ts`, og statusregionen tømmes når «lastet ned» fjernes. Adressen til fila frigis etter 40 s. «Eksporter til Excel» er primærknapp. Propen `eksporter` er fjernet. Nye tester for Del-radene, Melding og tittelen i Sammenligning, eksakt filnavn, tastetrykk og kunngjøring av feil | Claude (for Idun) |
| 2026-12-04 | Status `ready-for-dev`, siden X1–X6 er godkjent (D1 B). `main` med 4.1–4.4 er hentet inn (`sider.css`: stilene for Lagrede kjøringer og eksporten er begge med) | Claude (for Idun) |
| 2026-12-07 | Status `done`: storyen er flettet til `main` (#70, 6.12). Tiltak T1 i retroen for Epic 4 (`epic-4-retro-2026-12-07.md`) | Claude (for Sebastian) |

</frozen-after-approval>
