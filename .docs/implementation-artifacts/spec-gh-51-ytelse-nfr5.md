---
title: 'GitHub #51: NFR-5 – virtualisert resultattabell og ytelsestesten på igjen'
type: 'feature'
created: '2026-11-30'
status: 'done'
route: 'dispatch'
baseline_commit: '619704072a6758fcc9bbec3d28efe76634e886c8'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-2-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Med `ytelse-1000.xlsx` (651 deler, 12 uker) tar det 2,7–3,9 s i Chromium og 3,5–5,3 s i Firefox fra Beregn til synlig resultattabell på `main` (`6197040`). Det er over budsjettet på 3 s i NFR-5. Worker-en bruker bare 0,2–0,3 s, og siden har 168 000 DOM-noder. Nesten alt er resultattabellen, og stil og layout er 1,5–2,5 s av tiden. Ytelsestesten står fortsatt med `test.fixme`. Tiltak 1 fra UX-DR35 (`content-visibility: auto` per `<tbody>`) er prøvd og gir ingen sikker gevinst (Chromium 2,1–2,4 s, Firefox 3,2–5,2 s), fordi CSS-containment ikke virker på tabellradgrupper.

**Approach:** Tiltak 2 fra UX-DR35: over en grense tegner resultattabellen bare delene i rulleområdet pluss en buffer, med tomme fyllrader over og under som holder høyden, og med `aria-rowcount`/`aria-rowindex`. Delen med tabulatorstoppet tegnes alltid, så fokus aldri forsvinner. Under grensen er tabellen som før. Ytelsestesten skrus på igjen, og tiltaket og målingene føres i arkitektur kap. 12.

## Boundaries & Constraints

**Always:**
- Grense: virtualisering bare når antall synlige deler (etter filteret) er over `VIRTUALISER_OVER_DELER = 100`. Testeksemplene 01–05 og brukertestfilene ligger under grensen, så de er uendret.
- Ren vindusfunksjon i `tabell-modell.ts` uten React: inn delhøyder, rulleposisjon i tabellkroppen, områdets høyde og indeksen til delen med tabulatorstoppet. Ut: hvilke deler som tegnes, og fyllhøydene mellom dem. Buffer `BUFFER_DELER = 3` over og under.
- Delhøyder måles i nettleseren etter tegning (per varenummer, `getBoundingClientRect().height` på `tbody`). Ikke målte deler bruker et estimat ut fra målte deler (eller 6 × radhøyde før første måling). Ny måling setter bare tilstand når høyden har endret seg, så det ikke blir løkker.
- Delen med tabulatorstoppet (`plass`) tegnes alltid, også utenfor vinduet. Tastaturet (Story 2.9: piler, PgUp/PgDn, Ctrl+Home/End) og hoppene fra kritiske deler og «! N forfalt» (2.10, 2.11) virker til alle deler, og `rullInnIBildet`/`rullTilDel` får rullet til delen.
- Fyllrader: egne `<tbody aria-hidden="true">` med én `<td colSpan>` og høyde via React `style` (CSSOM, tillatt av CSP-en). `table` får `aria-rowcount` = 1 + 6 × antall synlige deler, og hver `tr` i en del `aria-rowindex` = 2 + 6 × delindeks + radindeks, bare når tabellen er virtualisert.
- Valgt celle, filteret «Vis bare kritiske deler» og markeringen etter hopp virker som før. Et filterbytte gir nytt vindu fra gjeldende rulleposisjon.
- Tekster i `src/tekster/nb.ts`. Ingen nye avhengigheter.

**Never:**
- Ikke endre `typer.ts`, `domene/`, worker-en, rekkefølgen på seksjonene eller hvordan tabellen ser ut.
- Ikke sammenslått visning (tiltak 3). Ikke virtualisering av ukekolonnene.
- Ikke `retry` eller høyere grense i ytelsestesten for å få den grønn.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Liten fil | testeksempel 01 (9 deler) | Alle deler tegnes, ingen fyllrader, ingen `aria-rowcount` | – |
| Stor fil, øverst | 651 deler, rulleposisjon 0 | Bare de første delene + buffer i DOM-en, fyllrad under med resten av høyden | – |
| Rulling til bunnen | rulleposisjon = maks | Siste del vises, fyllrad over | – |
| Ctrl+End | fokus i første del | Fokus i siste uke i siste rad i siste del, cellen synlig | – |
| Hopp til del langt nede | kritisk del utenfor vinduet | Delen tegnes, rulles øverst og får fokus og markering | – |
| Filter på | «Vis bare kritiske deler» med > 100 kritiske | Virtualisert over de synlige delene, ellers ikke | – |
| Ugyldige tall | negativ rulleposisjon, høyde 0, tom liste | Vinduet klemmes til gyldige indekser | Ingen unntak |

</frozen-after-approval>

## Code Map

- `src/ui/resultat/Resultattabell.tsx` -- `synlige`, `plass` (tabulatorstopp), `omraade` (rulleområdet `.tabellomrade`), `useLayoutEffect` som fokuserer `tbody[data-del]`, `hoppTilDel`. Her legges rulletilstand, måling av delhøyder, vindu og fyllrader.
- `src/ui/resultat/DelTbody.tsx` -- memoisert `<tbody>` per del. Får `radindeksStart?: number` for `aria-rowindex` på `tr`. Ellers uendret.
- `src/ui/resultat/tabell-modell.ts` -- rene funksjoner (`synligeDeler`, `flytt`, `hoppPlass`). Ny `delvindu(...)` og konstantene legges her.
- `src/ui/resultat/forslag-modell.ts`, `Bestillingsforslag.tsx` -- Iduns virtualisering av listen (#44): samme mønster (`VIRTUALISER_OVER`, fyllrader, `aria-rowcount`). Gjenbruk mønsteret, ikke koden.
- `src/ui/resultat/rull.ts` -- `rullInnIBildet`, `rullTilDel`. Uendret.
- `src/ui/felles/sider.css` -- `.tabellomrade`, `.del > tr:first-child > *`. Fyllraden får en klasse uten rammer.
- `e2e/ytelse.spec.ts:76` -- `test.fixme` som skal bort. `e2e/resultattabell*.spec.ts`, `kritiske-deler.spec.ts` bruker testeksempel 01 og skal være uendret grønne.
- `tests/ui/resultattabell.test.ts`, `resultattabell-tastatur.test.ts` -- enhetstester for modellen.
- `.docs/planning-artifacts/architecture/…-vedtatt/arkitektur.md` -- kap. 10 «Virtualisering av tabellen: først hvis målingen viser at det trengs» og kap. 12.

## Tasks & Acceptance

**Execution:**
- [x] `src/ui/resultat/tabell-modell.ts` -- `VIRTUALISER_OVER_DELER`, `BUFFER_DELER`, `delvindu()` -- ren og testbar
- [x] `tests/ui/resultattabell.test.ts` -- enhetstester for `delvindu` (alle radene i matrisen) -- grensene
- [x] `src/ui/resultat/DelTbody.tsx` -- `aria-rowindex` når virtualisert
- [x] `src/ui/resultat/Resultattabell.tsx` -- rulletilstand (`onScroll`), måling av delhøyder, vindu, fyllrader, `aria-rowcount`, delen med tabulatorstoppet alltid tegnet
- [x] `src/ui/felles/sider.css` -- fyllraden
- [x] `e2e/ytelse.spec.ts` -- fjern `fixme`. Ny test: med `ytelse-1000.xlsx` er færre enn 40 `tbody.del` i DOM-en, Ctrl+End gir fokus i siste del, rulling til bunnen viser siste del, og et hopp fra kritiske deler til den siste kritiske delen gir fokus der
- [x] `arkitektur.md` -- kap. 10 og ny linje i kap. 12 med tiltaket (også listen fra #44) og målingene før/etter
- [x] `.docs/ordbank.md` -- «virtualisering» hvis det mangler

**Acceptance Criteria:**
- Gitt `ytelse-1000.xlsx`, når Beregn trykkes tre ganger, så er tiden til synlig tabell under 3 s i både Chromium og Firefox, og `e2e/ytelse.spec.ts` er grønn uten `fixme`.
- Gitt testeksempel 01, når hele `npm run test:e2e` kjøres, så er alle tester grønne i begge nettlesere.
- Gitt tabulatorstoppet i en del, når Kari ruller den ut av området med musen og trykker Tab inn i tabellen igjen, så får samme celle fokus.

## Implementation Notes

- 2026-11-30: Spesifikasjonen ble godkjent etter Claudes anbefaling mens Sebastian var borte (han ba om det). Beholdt samlet selv om den er over 1600 tokens, fordi målet er ett.

## Verification

**Commands:**
- `npm test` -- alle grønne
- `npx tsc -b` og `npm run lint` -- uten feil
- `npm run build` -- uten feil
- `npm run test:e2e` -- alle grønne i Chromium og Firefox
- `node "C:/Users/sebas/AppData/Local/Temp/claude/db53ba3049ad0ae9/80e14203-2232-4fe9-be9e-085d4333b352/scratchpad/profil.cjs" "C:/IBE160/Logistics solutions" chromium 3` (og `firefox 3`) mot `npx vite preview --port 4173` etter `npm run build` -- målingene til PR-en og kap. 12. Stopp preview-serveren før `npm run test:e2e` (samme port).

## Review Triage Log

| # | Kilde | Funn | Vurdering | Begrunnelse | Rute |
|---|---|---|---|---|---|
| 1 | blind | Diffen mangler spesifikasjonen og epic-konteksten | false | Med vilje: bare edge-case-laget får spesifikasjonen | avvist |
| 2 | blind | EXPERIENCE.md/epics.md ikke oppdatert, og «cellen med fokus må tåle å bli tatt ut» er ikke fulgt | low | Rekkefølgen på tiltakene er fortsatt riktig. Å alltid tegne delen med fokus oppfyller kravet strengere. Utfallet står i kap. 12, slik Story 2.8 krever | avvist |
| 3 | blind, edge, verif | Ingen ny beregning når området endrer høyde uten rulling (vindusstørrelse, zoom) | medium | `rulling.hoyde` oppdateres bare ved rulling og når `vindu`/`maalte` endres, og `max-height` bruker 100vh | patch |
| 4 | blind, edge ×2 | Innholdet kan forskyve seg etter hopp/Ctrl+End når estimatet endres | medium | Estimatet er snittet av alle målte deler, så hver ny måling endrer fyllet over vinduet. E2e holder bare fordi scroll anchoring fanger det | patch (fast estimat) |
| 5 | blind | PgUp/PgDn/Ctrl+Home over vindusgrensen ikke testet i e2e | low | Delen med tabulatorstoppet tegnes alltid (enhetstest), så målet finnes. Lite sannsynlig feil | avvist |
| 6 | blind | Filtersteget forgrener på faste data | low | 463 kritiske, så else-grenen kjører aldri. Direkte retting | patch |
| 7 | blind | Ingen enhetstester for layout-logikken | low | Dekket av e2e i ekte nettleser. SSR kan ikke kjøre layout-effekter | avvist |
| 8 | blind, edge | Ctrl+F, utskrift og lesemodus når bare tegnede deler | low | Kjent kostnad ved tiltak 2 i UX-DR35. Dokumenteres i kap. 12 | patch (dok.) |
| 9 | blind, edge | `maalte` nullstilles ikke ved ny kjøring | low | Tegnede deler måles på nytt (≥ 0,5 px). Bare fyllet blir litt unøyaktig. Lite sannsynlig, og retting krever ny effekt | avvist |
| 10 | blind | Grensene 100/3 og 200/10 er ikke begrunnet | low | Tas med i setningen i kap. 12 (rad 8) | patch (dok.) |
| 11 | blind | `delvindu` regnes to ganger per rullehendelse, lineært | low | 651 deler er billig. Ingen målt kostnad | avvist |
| 12 | blind | «lat lasting» er feil synonym i ordbanken. `Delvindu`/buffer mangler | low | Synonymet er feil: direkte retting. Kodeidentifikatorer er ikke fagbegreper | patch / avvist |
| 13 | edge | `fokus()` kan gi `data-del="undefined"` i e2e | low | Gir uklar feilmelding. Direkte retting | patch |
| 14 | verif | Tab-steget kan passere før vinduet har flyttet seg | low | Sjekken teller bare delen med tabulatorstoppet, som alltid tegnes. Vent til nabodelen er borte | patch |
