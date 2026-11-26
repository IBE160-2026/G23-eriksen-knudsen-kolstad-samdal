# Kontroll av Story 2.2 (PR #47) og tilpasning av Story 2.3 (PR #45)

## 2026-11-27 kl. 05:00 — Idun-Samdal

### Oppgave
Kontrollere Carmens PR #47 (Story 2.2, beregning nivå for nivå), godkjenne den og be Carmen flette. Så tilpasse min PR #45 (Story 2.3, eksepsjoner) til 2.2.

### Plan
- Kjøre PR-hodet (`00ab83c`), lese `beregn.ts` mot ACene og mutere reglene for å se at testene kan feile.
- Kontrollere kravkonflikten for 300-028 for hånd.
- Tilpasse `finnEksepsjoner` til at `Resultat` ikke har nettingsvarene.

### Resultat
- #47: `npm test` 1122/1122, `tsc` og lint uten feil. Mutasjonskontroll av seks regler i `beregn.ts`: alle fanget. Kravkonflikten for 300-028: fasiten har rett (jeg regnet den for hånd), og setningen i epics.md stemmer bare for uke 2–3. Godkjenning postet, med forslag til ny ordlyd i epics.md, og Carmen er bedt om å flette #47 før #45.
- #45: `finnEksepsjoner(deler: DelResultat[], planlagteMottak, horisont)` leser `Utregning` og bruttobehovet fra resultatet, så Story 2.5 kan kalle den med `resultat.deler`. Committet og pushet (1087/1087 tester), beskrivelsen er oppdatert, og det er lagt en kommentar på PR-en.
- Prøvd sammen med den ekte `beregnBestillingsplan` fra #47 i en midlertidig gren (slettet etterpå): eksepsjonslisten for testeksempel 01–05 er identisk med arket Eksepsjoner (1169 tester grønne). Det ferdige resultatet (Carmens fasit-leser med `lesFasitEksepsjoner`, og fasittester gjennom `beregnBestillingsplan`) ligger i scratchpad-mappen `etter-47` og skal legges inn i #45 etter at #47 er flettet.

### Åpne punkter
- #47 venter på at Carmen fletter den. Deretter må #45 oppdateres: merge `main`, bruk hennes `tests/hjelpere/fasit-leser.ts` med `tolkFasitEksepsjoner` og `lesFasitEksepsjoner` lagt til, og la fasittestene gå gjennom `beregnBestillingsplan` (filene i scratchpad-mappen `etter-47`).
- Rett ordlyden i akseptkriteriet om fremskyndede mottak i epics.md (Story 2.2): «gir ingen planlagte ordremottak for behovet mottaket dekker».
- Story 2.5 (beregningen i kjøringen) kan bygges når #47 og #45 er flettet: `finnEksepsjoner(resultat.deler, inndata.planlagteMottak, inndata.horisont)` og `merkKritiske` for `kritisk`-flagget.
