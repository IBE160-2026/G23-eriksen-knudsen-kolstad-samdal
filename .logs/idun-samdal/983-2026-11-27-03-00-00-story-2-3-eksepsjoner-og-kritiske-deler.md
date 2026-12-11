# Story 2.3: Eksepsjoner og kritiske deler

## 2026-11-27 kl. 03:00 — Idun-Samdal

### Oppgave
Bygge Story 2.3 (eksepsjoner og kritiske deler) og sette den til kontroll hos Carmen.

### Plan
- `domene/eksepsjoner.ts`: `finnEksepsjoner(deler, horisont)` ut fra nettingen for hver del (Story 2.1, flettet), uavhengig av `beregn.ts` (Story 2.2, ikke bygget).
- Fasittester for testeksempel 01–05 mot arket Eksepsjoner, med en testhjelper som leser fasitene (`tests/hjelpere/fasit-leser.ts`, unntaket i AD-15).
- Mutasjonskontroll for å vise at testene kan feile.
- Gren `story/2.3-eksepsjoner-og-kritiske-deler` fra `main`.

### Resultat
- Nytt: `src/domene/eksepsjoner.ts`, `tests/domene/eksepsjoner.test.ts` (47 tester), `tests/hjelpere/fasit-leser.ts`. `vitest` 1087/1087, `tsc`, lint og build uten feil.
- Fasittestene for testeksempel 01–05 går grønt, også 05: eksepsjonslisten er identisk med arket Eksepsjoner (varenummer, uke, type), og de kritiske delene stemmer.
- Mutasjonskontroll med 15 ødelagte regler. Første kjøring var ugyldig fordi vitest gir «no tests» fra Git Bash, så jeg gjorde den om i PowerShell. Det viste 7 overlevende, og tre var ekte hull i testene for Kanseller mottak. Jeg la inn tester og forenklet to overflødige betingelser. Siste kjøring: 2 overlevde (sorteringen, som er ekvivalent for innganger nettingen kan lage, og «nivå 0 gir leveranse til kunde», som fikk en test etterpå uten ny kjøring).
- Commit på `story/2.3-eksepsjoner-og-kritiske-deler`, pushet. PR: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/45 med base `main` (reviewer: carmenkolstad). Jeg skrev først «49 nye tester» i beskrivelsen; det er 47, rettet.

### Åpne punkter
- PR #45 venter på Carmen.
- Grensesnittet mot Story 2.2 er mitt valg: `finnEksepsjoner(deler: DelMedNetting[], horisont)`. 2.2 bygger `DelMedNetting` og setter `kritisk` fra `kritiskeDeler`. Carmen bør bekrefte.
- `tests/hjelpere/fasit-leser.ts` blir et flettepunkt mot Story 2.2, som også skal lage en fasit-leser.
- Mutasjonene er ikke kjørt på nytt etter at testen for «nivå 0 gir leveranse til kunde» ble lagt til.
- Story 2.4 (eksepsjonsmeldinger) bruker eksepsjonene herfra. Flettekonflikten med 2.10 gjelder linjen `export const eksepsjoner = {} as const` i `nb.ts`.
