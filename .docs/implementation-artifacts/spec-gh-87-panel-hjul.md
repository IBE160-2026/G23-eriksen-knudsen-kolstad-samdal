---
title: 'GitHub #87: hele meldingen for Hjul synlig i forklaringspanelet uten rulling'
type: 'bugfix'
created: '2026-12-05'
status: 'done'
route: 'dispatch'
baseline_commit: '72a727dde481c851670ad10dc22485d12d7525b6'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Når forklaringspanelet åpnes fra kritiske deler på 300-003 Hjul (testeksempel 01), synes ikke hele eksepsjonskortet uten at man ruller i panelet (funn 1 i forhåndsprøven, #87). Kravet gjelder vinduet 1366 × 630 (EXPERIENCE.md › Forklaringspanel og DESIGN.md › Layout & Spacing: «Alle krav om ‹uten rulling› gjelder det vinduet»). Der er kortet 457 px høyt, mens panelet har 432 px innhold, og kortet starter 83 px ned. Det mangler 108 px i både Chromium og Firefox. E2e-testen sjekker bare 1366 × 768 og fanger det derfor ikke.

**Approach:** Bare layout. Tekstene endres ikke. Toppen av panelet gjøres lavere, verdien flyttes opp ved overskriften, eksepsjonskortet blir tettere, og panelet blir bredere. E2e-testen flyttes til 1366 × 630 og sjekker at kortet står helt innenfor panelet uten rulling.

**Beslutning (Sebastian, 5.12):** alternativ A. Panelet blir 380 px bredt (`spacing.panel-width`, i dag 340 px), og eksepsjonskortet får linjehøyde 1,4 og polstring 10 px. Toppen av panelet står 16 px under kjøringslinjen (i dag 32 px), og verdien står under overskriften, til venstre for «Lukk». Målt i 1366 × 630 er det da 33 px til overs i Chromium og Firefox, og tabellen blir 40 px smalere. Den nye bredden føres inn i DESIGN.md og godkjennes i PR-en (Oda for UX). Alternativ B (340 px og mindre luft, 7 px til overs) og C (kortere «Hvorfor:») er valgt bort.

## Boundaries & Constraints

**Always:** Tekstene i `tekster/` og `eksepsjoner.melding` står urørt. Overskriften beholder `id`, `tabIndex={-1}` og nivå h3 (Story 3.3). Kunngjøringen endres ikke. Panelet skyver fortsatt tabellen til side og legger seg ikke over den. Arket under 1200 px er uendret. Rettelsen må kunne overføres til `brukertest` (`37d2d7e`) med cherry-pick. Panelfilene er like på `37d2d7e` og `main`, bortsett fra andre deler av `sider.css`.

**Never:** Ingen endring i rekkefølgen i panelet (eksepsjonen først, FR-15), ingen ny skriftstørrelse, og ingen fletting til `brukertest` i denne oppgaven (det skjer etter prøvetesten 5.12, før 7.12). Push bare når PR-en lages (byggegrensen i Vercel).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|---|---|---|---|
| Hjul fra kritiske deler | 1366 × 630, testeksempel 01, linjen for Hjul i kritiske deler | Hele eksepsjonskortet står innenfor panelets innhold, `scrollTop` 0 | N/A |
| Klikk i tabellen | 1366 × 630, Hjul Nettobehov uke 1 | Samme som over | N/A |
| Celle uten eksepsjon | Hjul Bruttobehov uke 2 | Verdien står ved overskriften, og «Hjul har 1 eksepsjon … → Vis» står øverst som før | N/A |
| Radnavn eller delens felt | Ingen verdi | Overskriften og «Lukk» som før, uten tomrom der verdien sto | N/A |
| Smal skjerm (ark) | 1000 × 700 | Arket er uendret | N/A |

</frozen-after-approval>

## Code Map

- `src/ui/forklaringspanel/Forklaringspanel.tsx` -- `.forklaringspanel-topp` med h3 og «Lukk». Verdien (`forklaringspanel-verdi`) står i dag som eget element etter toppen. Den legges i en kolonne sammen med h3 inne i toppen.
- `src/ui/felles/sider.css:1286-1390` -- `.forklaringspanel` (`top` = kjøringslinjen + spacing-6 + spacing-2, `bottom`, `padding`, `gap`), `.forklaringspanel-topp`, `.forklaringspanel-verdi` og `.eksepsjonskort`. `:has(.forklaringspanel)` gir `padding-right` ut fra `--spacing-panel-width`.
- `src/ui/felles/tokens.css:87` -- `--spacing-panel-width: 340px`.
- `.docs/planning-artifacts/ux-designs/ux-COSI - MRP-2026-11-22/DESIGN.md:133` -- `panel-width`. Linje 392 beskriver panelets overskrift (del og uke i `label`, verdien i `section`).
- `e2e/forklaringspanel.spec.ts:65-90` -- testen «hele meldingen synlig uten rulling» på 1366 × 768. Den måler `kr.bottom <= pr.bottom`, uten å trekke fra polstringen.
- `tests/ui/forklaringspanel.test.ts:158,181` -- forventer `<p class="forklaringspanel-verdi">50</p>`, og at den mangler uten verdi. Strukturen kan beholdes.
- `src/ui/resultat/Resultatside.tsx:57` -- setter `--kjoringslinje-hoyde`. Uendret.

## Tasks & Acceptance

**Execution:**
- [x] `src/ui/forklaringspanel/Forklaringspanel.tsx` -- legg h3 og verdien i en kolonne til venstre i `.forklaringspanel-topp`, med «Lukk» til høyre -- sparer høyden til en rad og et mellomrom
- [x] `src/ui/felles/sider.css` -- lavere `top` for panelet. Kolonnen i toppen, og eksepsjonskortet (linjehøyde 1,4, polstring 10 px) -- får plass til kortet
- [x] `src/ui/felles/tokens.css` og DESIGN.md -- `panel-width` 380 px
- [x] `e2e/forklaringspanel.spec.ts` -- testen for Hjul kjøres i 1366 × 630, både fra kritiske deler og fra cellen, og sjekker kortet mot innholdskanten (bunnen minus polstringen) og `scrollTop` 0 -- testen måler det kravet faktisk sier
- [x] `.docs/brukertest/brukertest-resultat.md` -- ingen endring nå. Funn 1 oppdateres når rettelsen er på `brukertest`

**Acceptance Criteria:**
- Gitt testeksempel 01 i 1366 × 630 ved 100 % zoom, når Kari velger Hjul i kritiske deler, så står hele eksepsjonskortet synlig i panelet uten rulling, i Chromium og Firefox.
- Gitt panelet er åpent i 1366 × 630, når Kari bruker piltastene, Ctrl+End og PgDn i tabellen, så er cellen med fokus fortsatt hele tiden synlig (eksisterende e2e-tester er grønne).
- Gitt hele testsuiten, når den kjøres, så er vitest, lint, bygg og e2e (Chromium og Firefox) grønne.

## Implementation Notes

- **Toppen:** Med `top` = kjøringslinjens høyde + 16 px ville kjøringslinjen (z-index 20) dekket 8 px av panelet før siden er rullet, for da står linjen 24 px lenger ned (`.hovedfelt` har 24 px polstring øverst). `Resultatside.tsx` setter derfor også `--kjoringslinje-bunn` (underkanten av linjen) ved endret størrelse og ved rulling (én gang per bilde), og panelet står 16 px under den. Den gamle formelen er reserve.
- **Kortet:** linjehøyde 1,4, polstring 10 px og 2 px mellom delene. Med 4 px mellom delene fikk kortet bare 0,7 px til overs når siden er rullet helt til toppen, for da står panelet 24 px lavere (review). Med 2 px blir det cirka 7 px.
- **Rekkefølgen i DOM-en** er nå overskrift, verdi, «Lukk». Det er den samme rekkefølgen som en skjermleser leser i.
- **Tester:** 5 nye e2e-tester i 630 px høyde: fra kritiske deler, fra cellen (med verdien ved overskriften), 16 px under kjøringslinjen og kortet helt synlig også når siden er rullet til toppen, og fokus synlig med panelet til høyre i 1366 og 1200 px bredde (piltaster, PgDn, Ctrl+End, delens felt, Ctrl+Home). I tillegg 1 ny enhetstest for strukturen i toppen. Den gamle testen på 1366 × 768 står fortsatt.
- **Kontroll etter review:** lint uten feil, bygg og e2e 422 av 424. De to som feilet (Firefox, `lagrede-kjoringer.spec.ts:130` og `lagring.spec.ts:103`) gikk på tidsavbrudd med `NS_ERROR_FAILURE`, og begge passerte ved ny kjøring. Vitest: 1600 av 1601. Den som feilet, er den kjente tidsavbruddet i `forklaringspanel.test.ts` («ingen tekst … undefined», 5 s i hele suiten, også på `main`, Idun tar den). Den passerer alene på 1,2 s.
- **Dokumenter:** DESIGN.md (`panel-width`, Forklaringspanel-raden, Layout › Resultat) og epics.md (UX-DR26 og AK i Story 3.2) sier 380 px fra 5.12.

## Spec Change Log

## Review Triage Log

| # | Kilde | Funn | Verdikt | Begrunnelse | Rute |
|---|---|---|---|---|---|
| 1 | Verification gap | Ingen sjekk av kortet når siden er rullet til toppen. Der er det bare 0,7 px til overs | medium | Reviewerens måling stemmer med at panelet står 24 px lavere ved scrollY 0 | patch: 2 px mellom delene i kortet, og kortet sjekkes etter `scrollTo(0, 0)` |
| 2 | Blind hunter | «Uten rulling»-sjekkene låser ikke rulleposisjonen | medium | Samme årsak som 1 | patch (med 1) |
| 3 | Blind hunter, Edge case | Rulletesten ruller aldri, siden scrollY allerede er 0 | false | Klikket ruller siden (scrollY 1488, målt av verification gap). Det er likevel lagt inn en sjekk av at scrollY > 0 | avvist |
| 4 | Edge case | AK 2 (fokus synlig i 1366 × 630 med panelet åpent) er ikke testet. De eksisterende testene er på 768 eller med ark | medium | Riktig. Ingen test hadde sidepanel i 630 px høyde | patch: ny test i 1366 og 1200 × 630 |
| 5 | Blind hunter | Grensen for arket på 1200 px er ikke kontrollert på nytt med 380 px | medium | Ingen test med sidepanel i 1200 px | patch (med 4), grønn |
| 6 | Blind hunter, Edge case | `--kjoringslinje-bunn` oppdateres ikke ved `resize` | low | Linjen kan flytte seg uten rulling eller ny størrelse (rulleposisjonen klemmes når vinduet endres). Retting med én linje | patch |
| 7 | Edge case | ResizeObserver kaller `oppdater` mens en rAF venter. Id-en mistes og avlyses ikke ved avmontering | low | Riktig, ufarlig men direkte å rette | patch |
| 8 | Edge case | `boks.bottom` kan bli liten eller negativ når den klebrige linjen når slutten av beholderen | false | `.resultatside` slutter minst 80 px over bunnen av dokumentet, så linjen slipper ikke før vinduet er lavere enn cirka 200 px | avvist |
| 9 | Blind hunter | Panelet henger ett bilde etter ved rulling | maybe-false | Scroll-hendelsen kommer før rAF i samme bilde, så oppdateringen skjer før tegning. Bare et mulig problem med asynkron rulling, og i så fall low | avvist (ville bare vært low) |
| 10 | Blind hunter | Kommentaren om rekkefølgen stemmer ikke med `rekkefolge` | low | Riktig | patch: «50» lagt inn i lista |
| 11 | Blind hunter | Ny enhetstest låser ikke verdien | low | Direkte å rette | patch: sjekker `50` for Nettobehov uke 1 |
| 12 | Blind hunter | Andre dokumenter sier 340 px | low | epics.md (UX-DR26, Story 3.2). spec-3-2 er historikk | patch: epics.md |
| 13 | Blind hunter | DESIGN.md › Layout sier ikke hvor toppen står | low | Direkte å rette | patch |
| 14 | Blind hunter | 10 px og 1,4 er ikke tokens | low | Står i DESIGN.md-raden for komponenten. Nye tokens ville gi mer kompleksitet for liten nytte | avvist |
| 15 | Blind hunter | «Lukk» kan klemmes av en lang overskrift | false | Knappen har `min-width: auto` og krymper ikke under «Lukk». Det er kolonnen med `min-width: 0` som krymper | avvist |
| 16 | Blind hunter | Spec-en er ikke med i diffen | false | Med vilje: bare Edge case-laget leser spec-en | avvist |

## Verification

**Commands:**
- `npm test` -- forventet: alle grønne
- `npm run lint` og `npm run build` -- forventet: uten feil
- `npx playwright test` -- forventet: alle grønne i Chromium og Firefox

**Manual checks (if no CLI):**
- Åpne bygget i Chrome i et vindu på 1366 × 768 på Windows (cirka 1366 × 630 innhold), velg Hjul i kritiske deler, og se at hele kortet står uten rulling.
