# Story 2.4: Eksepsjonsmeldinger

## 2026-11-27 kl. 04:00 — Idun-Samdal

### Oppgave
Bygge Story 2.4 (teksten til eksepsjonene) og sette den til kontroll hos Carmen.

### Plan
- `eksepsjoner.melding(e)` i `tekster/nb.ts` med de fire delene fra EXPERIENCE.md (typenavn og uke, setning i vanlig språk, Melding, Hvorfor).
- Egne ord for innkjøp og produksjon, forklaring av tabellens forventede lagerbeholdning (FR-7), og at Ledetid og Kanseller mottak bare gjelder innenfor horisonten.
- `eksepsjoner.setning(e)` beholdes med samme signatur, så Story 2.10 virker uendret.
- Gren `story/2.4-eksepsjonsmeldinger` fra `story/2.6-toppen-av-resultat`, fordi jeg bruker `formaterTall` derfra.

### Resultat
- Endret: `src/tekster/nb.ts`. Nytt: `tests/tekster/nb-eksepsjoner.test.ts` (28 tester). `vitest` 1009/1009, `tsc`, lint og build uten feil.
- Ordlyden ble justert etter å ha lest meldingene for fasitene: mengden skrives med beskrivelsen, «Derfor kommer varene tidligst …» har subjekt, og «under sikkerhetslageret på 0» utelates.
- Mutasjonskontroll med 18 ødelagte regler i `nb.ts`: alle fanget. Gjort fra PowerShell, siden vitest gir «no tests» fra Git Bash.
- Typen heter `Eksepsjonstekst`, fordi ordbanken lister «eksepsjonsmelding» som et ord man ikke skal bruke om en eksepsjon.
- Commit på `story/2.4-eksepsjonsmeldinger`, pushet. PR: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/46 med base `story/2.6-toppen-av-resultat` (reviewer: carmenkolstad).

### Åpne punkter
- PR #46 venter på Carmen. Den er stablet på #38: flett #38 først.
- Flettekonflikter i `nb.ts` mot #42 (2.10, `eksepsjoner`-blokken) og #39 og #42 (importlinjene). Løses ved å ta 2.4-versjonen.
- Typenavnene finnes også i `resultat.tabell.eksepsjonsnavn` (2.7): la dem peke på `eksepsjoner.typenavn` etter fletting.
- Ordlyden (bygget på Sebastians forslag) må prøves i prøvetesten.
- «For lite mottak» (FR-12) har ikke egen tekst, og tallet «tabellen viser» står ikke i meldingen, fordi det ikke finnes i `Eksepsjon` og et nytt felt krever en `typer.ts`-endring etter AD-3.
