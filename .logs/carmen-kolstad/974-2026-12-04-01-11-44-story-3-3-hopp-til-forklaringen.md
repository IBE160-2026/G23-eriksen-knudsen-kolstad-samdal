# Story 3.3: Hopp rett til forklaringen

## 2026-12-01 — Carmen Kolstad (etterført 4. desember)

### Oppgave
Gjennomgå spec-en for Story 3.3 (PR #57, Idun) mot akseptkriteriene, EXPERIENCE.md, DESIGN.md og 3.1 og 3.2, og så teste koden når den var pushet. Godkjenningen gjelder den tekniske implementeringen.

### Plan
- Gjennomgang av spec-en i tre runder (kommentarer i #57 kl. 19:36, 21:18 og 21:48).
- Test av koden på `852cbf5` i en egen kopi (kommentar 22:05), og ny test av siste versjon før godkjenning (review 22:22).
- Kilder: kommentarene og reviewen fra Carmen i PR #57.

### Resultat
- **Gjennomgang av spec-en:**
  - Støttet V1, V2, V5, V8 og V9 slik de var foreslått.
  - Ba om presiseringer av V4 (format og unikt navn på «Vis»), V6 («Gå til forklaringen» under 1200 px), O1 (hva et hopp gjør med `valgt`) og O3 (testplan for alle kritiske deler og forfalte bestillinger i 01–05, særlig 300-005 i 02 og 300-022 i 04).
  - Foreslo V3 (bare celler får lenken) og V7 (Esc lukker panelet fra hele resultatsiden).
  - Andre runde: rettelser i V3 («har også»), testlisten, O1-testene, de endrede testene fra 2.10 og avhengighetene.
  - Tredje runde: alt rettet i `7002145`. Spec-en var god fra Carmens side.
- **Test av koden (`852cbf5`):**
  - `tsc`, lint og build grønne, vitest 1497/1497, og E2E 345 bestått i Chromium og Firefox. Den ene feilen var den ustabile upload-testen, som besto 5 av 5 ved ny kjøring.
  - Egne prober for hopp i 01–05, 300-022, 300-005, Stolfot, «Vis», «! forfalt», «Gå til forklaringen», Esc og `ytelse-1000.xlsx` var grønne.
  - **Funn som måtte rettes:** «har også …» sto over eksepsjonskortene når cellen hadde egne eksepsjoner, så Ledetid sto over Bestilling forsinket for 300-022. Det strider mot akseptkriteriet og EXPERIENCE.
- **Godkjent (review 22:22):** siste versjon med 1498 enhetstester og 346 E2E-tester bestått, og funnet rettet. Godkjenningen gjaldt den tekniske implementeringen. V1, V2, V7 og V10 i #60 måtte fortsatt bekreftes av Oda.
- PR #57 ble flettet 1. desember kl. 22:24 som `3996828`. Odas skriftlige ja til V1, V2, V7 og V10 kom 2. desember (se [epic-3-avklaringer](972-2026-12-04-01-11-44-epic-3-avklaringer.md)).

### Åpne punkter
Ingen.
