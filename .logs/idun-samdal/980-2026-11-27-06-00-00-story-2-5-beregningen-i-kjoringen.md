# Story 2.5: Beregningen i kjøringen, og første kjøring av alle skjermene mot ekte data

## 2026-11-27 kl. 06:00 — Idun-Samdal

### Oppgave
Bygge Story 2.5 (worker-en kjører beregningen, `Kjoring.resultat`, kunngjøringen etter Beregn). Så prøve alle skjermstoriene (2.6–2.11) mot ekte data, siden Playwright-testene var `fixme` til 2.5.

### Plan
- 2.5 bygges lokalt på en base med main + #47 (2.2) + #45 (2.3), siden de ikke er flettet. Basen er grenen `base/2.5-lokal` (ikke pushet), og 2.5 ligger på `story/2.5-beregningen-i-kjoringen` (ikke pushet).
- En midlertidig gren `tmp/alt` (ikke pushet) har alt sammen: 2.5, #38–#42, #44 og #46, med e2e-testene skrudd på.

### Resultat
- **2.5 er bygget og committet lokalt, men ikke pushet og ikke åpnet som PR.** `lagBestillingsplan` og `kjorFil` i `src/worker/kjor.ts` kjører struktur, beregning og eksepsjoner (Bestillingsplan og Begge), setter `kritisk` fra eksepsjonene, og et unntak gir UVENTET_FEIL uten resultat. Kunngjøringen er «Kjøringen er ferdig: 59 bestillingsforslag, 4 kritiske deler.». 1182 vitest-tester grønne. `e2e/beregning.spec.ts` (to opplastinger gir 4 kritiske deler begge ganger, og samme resultat i to workere) og de oppdaterte opplasting- og worker-testene går grønt i Chromium og Firefox (62 + 4).
- **Fasittestene gjennom worker-en:** for testeksempel 01–05 er bestillingsforslagene og eksepsjonslisten identiske med arkene i fasiten.
- **Alt sammen (`tmp/alt`):** 1338 vitest-tester grønne. Playwright for skjermene gikk grønt i begge nettlesere når testhjelperne ble rettet (de startet på introduksjonssiden), bortsett fra funnene under.
- **Funn:**
  1. **#41 (2.9), Firefox:** den rullbare tabellregionen er et ekstra tabulatorstopp i Firefox (Chromium har det ikke). `tabIndex={-1}` på regionen rettet det.
  2. **#44 (2.11):** `role="status"` på statuslinjen i Bestillingsforslag gir to statusregioner. Appen skal ha én (UX-DR4), og to e2e-tester fra før feiler (`getByRole('status')`). Linjen bør bruke den ene statusregionen i stedet.
  3. **#39 (2.7):** `<caption>` med «Kontorstol Basic (100-002)» gir treff to ganger i e2e-testen `feiloppsummering.spec.ts` (`getByText('Kontorstol Basic (100-002)')`). Testen trenger `exact: true`.
  4. **e2e-testen «Resultat sier at bestillingsplanen ikke er beregnet»** i `opplasting.spec.ts` er foreldet når #38 og 2.5 er flettet.
  5. **Mine e2e-spesifikasjoner** (2.6–2.11) bruker `page.goto('/')`, som lander på introduksjonssiden. De må bruke `/#/ny-kjoring`. Tre tester trengte også presisering (`exact: true`, markører bare i tabellen og en uke uten forslag finnes ikke i testeksempel 01).
  6. **NFR-5 (ytelse) nås ikke** med hele kjeden: fra Beregn til synlig tabell er det 2,3–3,7 s i Chromium og 3,4–6,0 s i Firefox for ytelsesfilen. Worker-en bruker bare ca. 100 ms (lesing 50–100 ms, beregning og eksepsjoner ca. 15–35 ms). Resten er tegningen: siden har 224 000 DOM-noder (tabellen 159 000, listen over bestillingsforslag 56 000 med 5 406 rader, kritiske deler 8 000 med 463 linjer). Ytelsesfilen gir uvanlig mange eksepsjoner (858, 463 kritiske deler av 651). Målingen i 2.8 (ca. 1,2 s) gjaldt bare tabellen med 82 kritiske deler.

### Åpne punkter
- 2.5 kan ikke åpnes som PR før #47 og #45 er flettet. Anbefalt rekkefølge: #47, #45, #38, så 2.5. Da rebases `story/2.5-beregningen-i-kjoringen` fra `base/2.5-lokal` til `main`.
- Rett funn 1–5 i de berørte grenene (#41, #44, #39, #38/2.5 og e2e-spesifikasjonene) og skru på `fixme`-testene. Rettingene ligger i `tmp/alt`.
- NFR-5: velg tiltak (UX-DR35): virtualisere listen over bestillingsforslag (5 406 rader), virtualisere tabellen per del, og redusere antall noder per celle. Vurder også om ytelsesfilen skal ha færre eksepsjoner. `content-visibility: auto` virker ikke på `<tbody>`.
- Mål ytelsen på nytt etter tiltakene, på en vanlig bærbar PC.
