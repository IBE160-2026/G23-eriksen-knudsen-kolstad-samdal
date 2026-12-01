---
title: 'Story 3.2: Forklaringspanelet'
type: 'feature'
created: '2026-11-30'
status: 'done'
baseline_commit: '67d1c4215768070288c46ff733502ceedaaea1ff'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-3-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Resultattabellen viser tallene og eksepsjonsmarkørene, men Kari kan ikke se hvorfor et tall er som det er, eller lese eksepsjonsmeldingen ved siden av tabellen (FR-18). Uten panelet kan ikke oppgave 2 i brukertesten løses.

**Approach:** Et ikke-modalt panel i `ui/forklaringspanel/` som åpnes på en celle, et radnavn eller delens felt. Det viser eksepsjonsmeldingene øverst (2.4) og så de fire lagene fra forklaringstekstene (3.1), følger fokus mens Kari bruker piltastene, og lukkes med «Lukk» eller Esc. Tilstanden fra Epic 2 (`valgt`, `aktiv`, filteret) beholdes uendret, og panelet legges til som én ny tilstand ved siden av. Panelet bruker eksporten fra PR #53, så 3.1 og 3.2 kan bygges samtidig.

## Boundaries & Constraints

**Always:**
- **Forklaringsmål:** det panelet forklarer, er én av `{ type: 'CELLE', varenummer, rad, uke }`, `{ type: 'RAD', varenummer, rad }` eller `{ type: 'DEL', varenummer }` (`Forklaringsmal` i `tabell-modell.ts`). Det er lokal tilstand i `Resultattabell` (AD-13), og `null` betyr at panelet er lukket.
- **Valgt celle fra Epic 2 beholdes:** `valgt: ValgtCelle | null`, `RadId`, `DelTbody` og propsene `valgtRad` og `valgtUke` endres ikke. Når målet er en celle, er `valgt` den samme cellen. Et radnavn eller delens felt endrer ikke `valgt` («Valgt celle beholdes til en annen velges», EXPERIENCE.md › Resultattabell).
- **Åpning (FR-18):** klikk, trykk, Enter eller mellomrom på en celle, et radnavn eller delens felt setter målet og åpner panelet. Peking åpner aldri. Enter på radnavn og delens felt gjør i dag ingenting og får nå denne oppførselen.
- **Innhold, i denne rekkefølgen:**
  1. Overskrift: «‹varenummer› ‹beskrivelse› – ‹radnavn›, uke ‹t›» (celle), «… – ‹radnavn›» (rad) eller «‹varenummer› ‹beskrivelse›» (del), og knappen «Lukk».
  2. Eksepsjonene: for en celle alle eksepsjonene med `markorplass` lik cellen, for delens felt alle delens eksepsjoner, i den sorterte rekkefølgen. Hver vises med de fire delene fra `eksepsjoner.melding(e, tabellverdi)`, der `tabellverdi` er `forventetLagerbeholdning[uke − 1]` for eksepsjonens uke (ingen for «hele delen»).
  3. For en celle de fire lagene fra `forklarCelle`, for et radnavn `forklarRad`. Lag 3 viser en henvisning som en knapp og en `null`-henvisning som ren tekst (PR #53, V3).
  4. For delens felt uten eksepsjoner: delens fakta som allerede står i delens felt (type, lager, SS, ledetid, overordnede med antall), med tekstene fra `resultat.tabell.felt` og `delstyper`. Ingen ny tekst i 3.1 og ingen regning.
- **Mens panelet er åpent** (EXPERIENCE.md › Forklaringspanel): fokus blir i tabellen. Når piltastene flytter fokus, følger målet etter: en celle gir målet CELLE (og `valgt`), et radnavn RAD og delens felt DEL. Panelet står til «Lukk» eller Esc, og da går fokus tilbake til elementet målet står på. Esc virker både i tabellen og i panelet. Når panelet er lukket, er tastaturet som i Story 2.9.
- **Henvisning:** aktivering setter målet og `valgt` til cellen, flytter fokus dit og ruller den inn i bildet (`rullInnIBildet`).
- **Hopp fra kritiske deler og forfalt-knappen mens panelet er åpent:** målet følger fokuset til cellen hoppet lander i. Å *åpne* panelet ved hoppet er 3.3.
- **Filteret** «Vis bare kritiske deler» som skjuler delen med målet, lukker panelet, og `valgt` nullstilles som i dag (UX-DR24).
- **Oppsett (DESIGN.md, UX-DR26, UX-DR34):** `<aside aria-label="Forklaring">` etter tabellområdet i DOM-en, 340 px (`--spacing-panel-width`) til høyre, skyver tabellen til side uten å dekke den, står fast under kjøringslinjen med egen rulling. **Under 1200 px** et ark nederst på inntil 60 % av høyden med skygge, og cellen med fokus rulles fri av arket (WCAG 2.4.11). Grensen er 1200 px og ikke 900 px som i DESIGN.md, fordi tabellen med panelet ved siden av ikke får plass til ukekolonnene ved siden av de faste venstrekolonnene (450 px) under det, også ved 150 % zoom (besluttet av Carmen 30.11, tas opp med gruppen som D5). Med `prefers-reduced-motion` ingen glideanimasjon. Redusert bevegelse alene gjør ikke panelet til et ark.
- **Kunngjøring:** et lite element i panelet med `aria-live="polite"` står tomt når panelet åpnes og fylles med overskriften og første kort (eksepsjonen, ellers lag 1) cirka 300 ms etter at målet har stoppet. Selve panelet oppdateres med en gang. Hele panelet har ikke `aria-live`, og appens `role="status"` brukes ikke.
- **Tekster:** panelets egne tekster (navn, «Lukk», overskriftene, «Ingen eksepsjoner» og kunngjøringen) står i `resultat.panel` i `tekster/nb.ts`, ikke i fila til 3.1.

**Never:** ingen forklaringstekster (3.1), ingen endring i `tekster/forklaring.ts` eller re-eksporten, ingen åpning ved hopp, ingen linje «Hjul har 1 eksepsjon … → Vis» og ingen lenke «Gå til forklaringen» (alt 3.3), ingen endring i `domene/`, `typer.ts`, `DelTbody` eller `Resultatside`, ingen regning av MRP i UI-et, ingen ny rute, og ingen automatisk endring av filteret før gruppen har avgjort G1.

## I/O & Edge-Case Matrix

| Scenario | Handling | Forventet |
|---|---|---|
| Hjul, Nettobehov uke 1 (01) | Klikk eller Enter på cellen | Panel «300-003 Hjul – Nettobehov, uke 1». Bestilling forsinket øverst med hele meldingen synlig på 1366 × 768. Så de fire lagene |
| Celle med to eksepsjoner (300-026 uke 1 i 04, 300-028 uke 2) | Åpne | Alle meldingene øverst, i sortert rekkefølge |
| Radnavn | Enter på «Nettobehov» | Panel med radforklaringen (`forklarRad`). `valgt` er uendret |
| Delens felt med eksepsjon (300-006 i 01) | Klikk | Ledetid overskrider horisont øverst |
| Delens felt uten eksepsjon (300-001 Sete i 01) | Klikk | «Ingen eksepsjoner» og delens fakta |
| Panel åpent | Piltast høyre | Fokus i tabellen, målet og `valgt` følger med en gang. Kunngjøringen kommer cirka 300 ms etter siste tastetrykk |
| Panel åpent | Venstre til radnavnet | Målet blir RAD, `valgt` er uendret |
| Henvisning i lag 3 | Aktiver «Kontorstol Basic: 20 × 5 = 100» | Målet, `valgt` og fokus flyttes til frigivelsen for 100-002 i uken |
| Henvisning til en del filteret skjuler | Vis panelet | **Besluttet midlertidig (Carmen, 30.11):** henvisningen vises som ren tekst uten knapp så lenge delen er skjult, og filteret endres ikke. Byttes når gruppen har avgjort G1 |
| Lukk | «Lukk» eller Esc | Panelet lukkes, fokus på elementet målet står på, `valgt` står igjen |
| Panel lukket | Enter på en celle | Som Story 2.9: cellen blir valgt, og nå åpnes også panelet |
| Filter | Slå på «Vis bare kritiske deler» med målet i en ikke-kritisk del | Panelet lukkes, `valgt` nullstilles |
| Peking | Musepeker over en celle | Ingen panel |
| Smal skjerm | 800 px og 1024 px | Ark nederst, ≤ 60 % høyde, cellen med fokus er ikke skjult bak arket |
| Bred skjerm | 1366 × 768, åpne på en celle i siste uke | Panelet til høyre, tabellen smalner, og cellen rulles inn i bildet etter at panelet er lagt ut |

</frozen-after-approval>

## Code Map

- `src/ui/resultat/Resultattabell.tsx` -- `valgt` (l.80), `aktiv`/`plass` med roving tabindex (l.91–103), fokus i `useLayoutEffect` med `skalFokusere` (l.105–119), `hoppTilDel` i `useImperativeHandle` (l.128–141), `plassFra` (kjenner alle tre slags celler, delens felt husker raden), `flyttFokus`, `tast` (Enter/mellomrom setter i dag `valgt` bare for k ≥ 2), `klikk`, `byttFilter`. Her kommer `mal`, `apne(mal)`, Esc, oppdatering av målet ved piltast og hopp, lukking ved filter og `<Forklaringspanel>` etter `.tabellomrade`.
- `src/ui/resultat/tabell-modell.ts` -- `RADER`/`RadId` (= `Forklaringsrad`), `ValgtCelle` (= `Henvisning`), `markorplass`, `valgEtterFilter`, `KOLONNE_*`, `hoppPlass`. Får `Forklaringsmal`, `malFraPlass`, `plassFraMal`, `eksepsjonerFor` og `henvisningsplass`. `valgEtterFilter` gjøres generisk over `{ varenummer }` uten å endre oppførselen.
- `src/ui/resultat/DelTbody.tsx` -- **uendret**. `Delfelt` (l.54–107) viser delens fakta med `t.felt.*` (kort for øyet, lang for skjermleseren) og `delstyper`. Panelet bruker samme mønster.
- `src/ui/resultat/KritiskeDeler.tsx` -- mønsteret for eksepsjonsmerket (`.markor` + `EKSEPSJONSVISNING` + `eksepsjoner.melding(e).merke`) gjenbrukes i eksepsjonskortet.
- `src/ui/resultat/rull.ts` -- `rullInnIBildet(celle, omraade)` bruker `window.innerHeight` som nederkant. Får arket på smal skjerm som nederkant når det finnes.
- `src/tekster/forklaring.ts` (fra 3.1, på main) -- `forklarCelle(del, rad, uke, deler)`, `forklarRad(rad)`, typene `Forklaring`, `Henvisning`, `Forklaringsrad`. Importeres rett herfra, `nb.ts` re-eksporterer ikke. Sendes alltid `resultat.deler`, ellers står varenummeret i stedet for navnet på den overordnede delen. **Endres ikke.**
- `src/tekster/nb.ts` -- `eksepsjoner.melding(e, tabellverdi)` gir `{ merke, setning, melding, hvorfor }` (l.687). `resultat.tabell.rader`, `felt`, `delstyper`. Ny blokk `resultat.panel`.
- `src/ui/felles/sider.css` -- `.tabellomrade` (l.673), `.lenkeknapp` (l.603), `.knapp` (l.9), `.kritisk-eksepsjon-merke` (l.1001), media-spørringene på 899.98 px og `prefers-reduced-motion`. `--spacing-panel-width` i `tokens.css`.
- `src/ui/resultat/Resultatside.tsx` -- **uendret**. `.resultatside` får plass til panelet med `:has(.forklaringspanel)` i CSS, og `--kjoringslinje-hoyde` er allerede satt der.
- `tests/hjelpere/arkitekturregler.ts` -- `ui` kan importere `ui`, `app`, `tekster` og typer fra `domene`. `ui/forklaringspanel/` faller inn under `ui`.
- `tests/ui/resultattabell.test.ts`, `tests/ui/resultattabell-tastatur.test.ts`, `e2e/resultattabell*.spec.ts`, `e2e/kritiske-deler.spec.ts`, `e2e/bestillingsforslag.spec.ts`, `e2e/ytelse.spec.ts` -- testene fra Epic 2. **Står uendret og skal være grønne.**

## Tasks & Acceptance

**Execution:**
- [x] Først: en kort, ikke flettet måling av panelet med meldingen for Hjul uke 1 på 1366 × 768 (meldingen synlig uten rulling når kjøringslinjen er smalere) og åpning med `ytelse-1000.xlsx`. Viser den at det ikke går, tas det opp før resten bygges.
- [x] `src/ui/resultat/tabell-modell.ts` -- `Forklaringsmal`, `malFraPlass(plass)` (k = 0 → DEL, k = 1 → RAD, k ≥ 2 → CELLE), `plassFraMal(mal, plass)` (delens felt beholder raden når fokus står i samme del), `eksepsjonerFor(mal, eksepsjoner)` (CELLE: `markorplass` lik cellen, DEL: alle delens, RAD: ingen, i sortert rekkefølge), `henvisningsplass(h)`, og `valgEtterFilter` generisk -- ren logikk som kan testes alene.
- [x] `src/tekster/nb.ts` -- `resultat.panel`: navn «Forklaring», «Lukk», overskriftene for CELLE/RAD/DEL, overskriftene til lag 2–4, «Ingen eksepsjoner», teksten for en henvisning som er skjult av filteret, og kunngjøringen -- AD-9.
- [x] `src/ui/forklaringspanel/Forklaringspanel.tsx` (ny, memo) -- `<aside aria-label>` med overskrift (h3, lag 2–4 som h4), verdien for en celle, «Lukk», eksepsjonskortene, de fire lagene (lag 2 som tabell med to kolonner, siste linje framhevet, lag 3 som liste med henvisningsknapper eller ren tekst, lag 4 i grå boks), radforklaringen eller delens fakta. «Ingen eksepsjoner» står bare for delens felt. Kunngjøringen er overskriften pluss første eksepsjon (merke og setning), ellers lag 1, for RAD radforklaringens svar og for DEL uten eksepsjoner «Ingen eksepsjoner». Tar `mal`, `del`, `deler`, `eksepsjoner`, `synlige` (varenumre), `onLukk`, `onHenvisning`. Esc i panelet kaller `onLukk`.
- [x] `src/ui/forklaringspanel/Eksepsjonskort.tsx` (ny) -- merket med symbol, typenavn og uke, setningen, «Melding:» og «Hvorfor:» fra `eksepsjoner.melding(e, tabellverdi)`.
- [x] `src/ui/forklaringspanel/Kunngjoring.tsx` (ny) -- `aria-live="polite"`, tom ved åpning, teksten settes cirka 300 ms etter siste endring, og tidtakeren ryddes ved endring og lukking.
- [x] `src/ui/resultat/Resultattabell.tsx` -- `mal` ved siden av `valgt`, `apne(mal)`, Enter/mellomrom/klikk åpner på alle tre slags celler (k ≥ 2 setter fortsatt `valgt` som før), piltaster og `hoppTilDel` oppdaterer målet når panelet er åpent, Esc lukker og setter fokus tilbake, `onHenvisning` setter målet og `valgt` og flytter fokus med `flyttFokus`, og filteret lukker panelet når delen skjules. Åpning ruller cellen med målet inn i bildet etter at panelet er lagt ut (`useLayoutEffect` på `mal`), også når fokus ikke flyttes. `hoppTilDel` er memoisert, så den leser om panelet er åpent fra en ref (`malNaa`, oppdatert i `useLayoutEffect`) og oppdaterer målet og `valgt` med den stabile `folgMal` (`useCallback`). Mellomrom på radnavn og delens felt får `preventDefault`. `onLukk` og `onHenvisning` er stabile (`useCallback`) så `memo` virker -- én tilstand til, ingen endring i `DelTbody`.
- [x] `src/ui/resultat/rull.ts` -- når panelet er et ark (under 1200 px), er toppen av arket nederkanten både inne i `.tabellomrade` og på siden -- WCAG 2.4.11.
- [x] `src/ui/felles/sider.css` -- fra 1200 px: panelet `position: fixed` med `top` under kjøringslinjen (som er sticky, så toppen regnes fra `--kjoringslinje-hoyde` pluss luften i `.hovedfelt`), `right` som følger høyrekanten av `.visning` (maks 1500 px) og egen rulling, og `.resultatside:has(.forklaringspanel)` med plass til høyre. Under 1200 px ark nederst (≤ 60 % høyde, skygge, `padding-bottom` på siden minst like høy som arket). Glide inn fra høyre bare uten `prefers-reduced-motion`. Synlig fokus på knappene.
- [x] `tests/ui/forklaringspanel.test.ts` (ny) -- modellen, matrisen i HTML (`renderToStaticMarkup`) med testeksempel 01 og 04, `null`-henvisning og skjult del som tekst, og tekstene i `resultat.panel`.
- [x] `e2e/forklaringspanel.spec.ts` (ny) -- akseptkriteriene, matrisen, 1366 × 768, 1024 px, 800 px, `prefers-reduced-motion`, og `ytelse-1000.xlsx` (åpne, piltaster, henvisning til en del langt unna, Esc), i Chromium og Firefox.
- [x] `.docs/ordbank.md` -- «Forklaringsmål» hvis ordet brukes i koden eller dokumentene.

**Acceptance Criteria:**
- Gitt Playwright med testeksempel 01, når Kari klikker på Hjul Nettobehov uke 1, så har panelet overskriften «300-003 Hjul – Nettobehov, uke 1» og Bestilling forsinket øverst, og hele meldingen er synlig uten rulling på 1366 × 768.
- Gitt bare tastaturet, når Kari åpner og lukker panelet, så virker det i Chromium og Firefox, og fokus går tilbake til cellen.
- Gitt en musepeker over en celle, så åpnes ingen forklaring.
- Gitt testene fra Epic 2 (2.7, 2.9, 2.10 og 2.11), så er de grønne uten endring.
- Gitt `ytelse-1000.xlsx`, når panelet er åpent og Kari holder inne pil ned, så følger panelet med uten at fokus går tapt, og kunngjøringen kommer først når tasten slippes (testet som gjentatte trykk med under 300 ms mellom).

## Implementation Notes

- **Grenen** ble spolt fram til `67d1c42` (main med 3.1) med `git merge --ff-only` etter Carmens ja. Ingen egne commits ble skrevet om.
- **Måling først (1366 × 768):** hele meldingen for Hjul uke 1 står innenfor panelet uten rulling, i både Chromium og Firefox (`e2e/forklaringspanel.spec.ts`, første test).
- **Åpning med `ytelse-1000.xlsx` (651 deler, uten #54):** 354–370 ms i Chromium og 1179–1206 ms i Firefox (tre kjøringer). Tiden går til å legge ut hele tabellen på nytt (cirka 168 000 noder) når den smalner. Med virtualiseringen i #54 blir det langt færre noder. Ingen krav setter en grense for åpningen, og testen fanger forverring over 2 s. Pil ned mens panelet er åpent endrer ikke bredden og er raskt.
- **Arket (under 1200 px), første versjon:** høyden var `min(60vh, 100vh − kjøringslinjen − 120px)`, så ukeoverskriften og én rad alltid får plass over arket (kjøringslinjen er cirka 218 px på 800 px bredde). `rull.ts` legger tabellområdet rett under kjøringslinjen når cellen ikke står fritt, og leser toppen av arket fra layouten (`innerHeight − offsetHeight`), fordi glideanimasjonen ellers flytter den 24 px.
- **Rettelse etter kvalitetssikringen (30.11):** med arket åpent hadde tabellområdet fortsatt vanlig høyde, så den nederste delen lå bak arket. Etter Ctrl+End var området rullet helt ned, og den siste raden kunne bare løftes over arket ved at siden ble rullet. Da havnet ukeoverskriften bak kjøringslinjen (UX-DR22). Rettelsen:
  - Arket har fast høyde `--ark-hoyde: min(60vh, max(100vh − kjøringslinjen − 240px, min(200px, 100vh − kjøringslinjen − 120px)))`. Ved 100 % zoom får ukeoverskriften og delens felt (seks rader) plass over arket. Ved høy zoom er arket minst 200 px, eller så høyt som plassen tillater, og tabellen beholder minst ukeoverskriften og én rad. Arket hopper heller ikke lenger når målet byttes.
  - Mens arket er åpent, er `.tabellomrade` høyst plassen mellom kjøringslinjen og arket (`min-height: 0`), så området selv kan rulle til de siste radene. Gjelder bare under 1200 px med panelet åpent. Epic 2 er uendret.
  - Med arket ruller `rull.ts` aldri siden slik at tabellområdet kommer bak kjøringslinjen. Er en celle høyere enn plassen (delens felt ved 150–200 % zoom), står toppen av den synlig, og resten ligger bak arket. Det oppfyller WCAG 2.4.11 AA, siden fokus ikke er helt skjult.
  - Regresjonstester i `e2e/forklaringspanel.spec.ts`: 1024 × 768 og 800 × 700 (Ctrl+End, delens felt, opp og Ctrl+Home) og 1366 × 768 ved 150 % zoom. De feiler uten rettelsen.
- **Kunngjøringen** er et `aria-live="polite"`-element som er tomt til målet har stått stille i 300 ms (`Kunngjoring.tsx`). Teksten er overskriften pluss første eksepsjon (merke og setning), ellers lag 1, radforklaringen eller «Ingen eksepsjoner».
- **G1 midlertidig:** en henvisning til en del filteret skjuler er ren tekst med «(skjult av filteret)». Filteret endres ikke.
- **Filer:** `tabell-modell.ts` (`Forklaringsmal`, `malFraPlass`, `plassFraMal`, `henvisningsplass`, `eksepsjonerFor`, `erSammeMal`, generisk `valgEtterFilter`), `Resultattabell.tsx`, `rull.ts`, `nb.ts` (`resultat.panel`), `sider.css`, nye `ui/forklaringspanel/Forklaringspanel.tsx`, `Eksepsjonskort.tsx`, `Kunngjoring.tsx`, `tests/ui/forklaringspanel.test.ts`, `e2e/forklaringspanel.spec.ts` og ordbanken («Forklaringsmål»). `DelTbody`, `Resultatside`, `tekster/forklaring.ts` og testene fra Epic 2 er uendret.
- **Verifisert:** vitest 1460/1460, `tsc -b`, `npm run lint`, `npm run build`, og hele `test:e2e` 264 bestått i Chromium og Firefox (de to som er hoppet over, er ytelsesmålingen som er `fixme` på main). Skjermbilder på 1366 × 768 og 800 × 700 er sjekket.

## Spec Change Log

## Review Triage Log

Gjennomgang 1 (30.11): blind-hunter (B), edge-case-hunter (E), verification-gap (V).

| # | Funn | Verdict | Bevis | Rute |
|---|---|---|---|---|
| V1 | Ingen test for at et hopp med lukket panel lar panelet være lukket | medium | Kontrollert: kritiske-deler-testene sjekker bare fokus og markering. Uten vakten i `hoppTilDel` ville 3.3-oppførsel kommet uten at noen test feilet | patch: e2e-test lagt til |
| V2/B2 | `erSammeMal` er død kode | low | Kontrollert med grep: bare definisjonen og testen | patch: fjernet |
| B1 | Ordbanken: `updated` er ikke endret | false | `updated: 2026-11-30` er allerede dagens dato | avvist |
| B1b | «Ark» og «Kunngjøring» mangler i ordbanken | low | Kontrollert: ingen av dem står der, og begge brukes i spec og kode | patch: lagt inn. «Eksepsjonskort» og «Delens fakta» er komponentnavn, ikke fagord |
| B2b | `apne` ruller på nytt ved klikk på samme celle | low | Rullingen er en no-op når cellen er synlig. Ingen skade | avvist |
| B3/E2 | Kunngjøringen kommer straks ved A → B → A innen 300 ms | medium | Kontrollert: `klar` var fortsatt A, så teksten kom uten forsinkelse | patch: tilstanden nullstilles når teksten endres |
| B4 | `OVERSKRIFT_ID` brukes ikke | low | Id-en ble ikke brukt til noe | patch: fjernet |
| B5/E1 | Utdatert mål når resultatet byttes | false | App tegner én visning per rute (`VISNINGER[rute.id]`), så Resultatside tegnes på nytt ved ny kjøring | avvist |
| B6 | `hoppTilDel` kaller en ustabil `folgMal` | low | Virket, fordi den bare bruker stabile settere, men var skjørt | patch: `useCallback` og med i avhengighetene |
| E6 | Spec sier «updater-funksjon», koden bruker ref | low | Samme oppførsel. Rettelsen ville vært å endre spec-en | avvist i gjennomgangen. Ordlyden i spec-en ble rettet etter kvalitetssikringen 30.11 |
| B7 | Den store verdien har ingen etikett for skjermleseren | false | Overskriften rett før sier del, rad og uke, og cellens navn i tabellen har verdien | avvist |
| B8/E5 | `100vw` tar med rullefeltet, og 232/1500 er hardkodet | false | Utregnet: ved klassisk rullefelt forskyves panelet 15 px inn i mellomrommet på 16 px og dekker ikke tabellen. Brytpunktet er dokumentert som det samme i `rull.ts` | avvist |
| B9 | Testen for redusert bevegelse er tom på punktet om ark | false | Den viser at epics-lesningen (redusert bevegelse gir ark, D1) ikke gjelder på 1366 px | avvist |
| B10 | Tidstestene kan være ustabile | low | Løkken brukte 100 ms per trykk mot en grense på 300 ms | patch: 50 ms |
| B11 | Enhetstesten prøver bare én rad for RAD | low | Kontrollert | patch: alle seks radene med `RADER` |
| B12 | Esc virker bare med fokus i tabellen eller panelet | false | Den låste spec-en: «Esc virker både i tabellen og i panelet» | avvist |
| B13 | Spec og kontekst mangler i diffen | false | Med vilje: diffen dekker kode, tester og ordbank | avvist |
| E3 | Ctrl+Enter eller Ctrl+mellomrom åpner panelet | low | Ctrl var heller ikke unntatt i Epic 2, der Ctrl+Enter valgte cellen. En endring ville endret 2.9 | avvist |
| E4 | Like nøkler i `overordnede` | false | `byggStruktur` slår sammen samme overordnede del (struktur.ts l.9) | avvist |

Etter rettelsene: vitest 1459/1459, `tsc`, lint og bygg grønne. Full `test:e2e` 265 bestått. Én feil i Firefox (`opplasting.spec.ts:158`, tidsavbrudd i fildialogen) besto 5 av 5 ved ny kjøring, og det er det kjente ustabile mønsteret fra #52.

## Design Notes

**Hvorfor `valgt` beholdes.** `valgt` driver rammen, det fete radnavnet og ukeoverskriften gjennom `DelTbody` (memoisert), og filteret nullstiller den. Med `mal` som egen tilstand blir `DelTbody` urørt. Når målet er en celle, settes `valgt` til samme celle. Når målet bytter, tegnes panelet på nytt, men ikke delene.

**Kontrakten fra 3.1 slik den ble flettet (`13f1b7b`).** Import rett fra `tekster/forklaring.ts`. `forklarCelle(del, rad, uke, resultat.deler)`. `Forklaringsrad` har de samme verdiene som `RadId`, og `Henvisning` har samme form som `ValgtCelle`, så de sendes rett inn. Lag 1 (`svar`) kan ha flere setninger, men kunngjøringen bruker eksepsjonen først der den finnes (EXPERIENCE.md › Accessibility Floor). Dette avklarer I1–I7 fra planleggingen.

**Henvisninger og virtualisering (PR #54, ikke flettet).** En henvisning går gjennom `flyttFokus` (tabulatorstoppet), aldri rett til et DOM-element. Med #54 tegnes delen med tabulatorstoppet alltid, så det virker med og uten virtualisering. Fokusfeilen ved PageUp i #54 rettes ikke her.

**Plass til panelet uten å endre `Resultatside`.** `.resultatside:has(.forklaringspanel)` får `padding-right` lik panelbredden pluss luft, så hele arbeidsflaten blir to kolonner og panelet aldri dekker kritiske deler eller tallboksene (DESIGN.md › Layout). Under 900 px får siden `padding-bottom` lik arket.

**Til 3.3 og Epic 4.** Åpningen samles i én intern funksjon `apne(mal)`. 3.3 kobler den til `hoppTilDel` og legger til «→ Vis», og Epic 4 bruker samme hopp.

**Avvik i godkjente dokumenter (endres ikke uten tillatelse, tas opp med gruppen).** D1: epics.md l.1315 sier «smalere enn 900 px eller `prefers-reduced-motion`» gir ark. 3.2 følger EXPERIENCE.md og DESIGN.md: redusert bevegelse fjerner bare glidingen. D2: utkastet sa at panelet følger etter kunngjøringsforsinkelsen, men bare kunngjøringen venter (rettet). D3: arkitektur kap. 2 og 6 sier `ui/resultattabell/`, mens koden har `ui/resultat/`. D4: DESIGN.md plasserer «Gå til forklaringen» over tabellen, EXPERIENCE.md og epics etter den (3.3). D5: arket kommer under 1200 px, ikke 900 px (Carmen 30.11).

**Ikke blokkerende.** G1: midlertidig ren tekst til gruppen har avgjort. G2: ingen ny markering av RAD og DEL, fokusringen og overskriften er nok i 3.2. G3: ordlyden for fremskyndet mottak følger 3.1.

## Verification

**Commands:**
- `npm test`, `npx tsc -b`, `npm run lint`, `npm run build` -- forventet: grønt
- `npm run test:e2e` -- forventet: grønt i Chromium og Firefox, også testene fra Epic 2 uten endring (AD-18)
