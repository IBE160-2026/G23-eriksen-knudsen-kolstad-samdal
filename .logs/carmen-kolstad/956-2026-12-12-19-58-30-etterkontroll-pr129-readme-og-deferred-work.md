# Etterkontroll av #129: README-status 12.12 og videre arbeid i deferred-work

## 2026-12-12 kl. 19:58 — Carmen Kolstad

### Oppgave
Idun ba om gjennomgang av #129, som allerede er flettet. Carmen ville ha en uavhengig etterkontroll med et utkast til kommentar. Etter at Carmen hadde godkjent utkastet med presiseringer, ble etterkontrollen publisert som en kommentar. Loggen er committet lokalt. Ingenting er pushet.

### Plan
- Hente status, beskrivelse, diff, kommentarer og reviews for #129.
- Kontrollere README-statusen mot `brukertest-resultat.md` (avsnitt 11 og linje 81), #114 og #120.
- Kontrollere punktene i «Videre arbeid» i `deferred-work.md` mot koden og mot Iduns issues.md.
- Sammenligne flettingen med AD-18, T5 i retroen for Epic 2 og praksisen på andre dokument-PR-er.
- Se etter overlapp med #125 og #126.

### Resultat
**Status:** flettet 12.12 kl. 19:50 av Idun (`e0a544c`), to minutter etter at den ble åpnet (`a93f7ad`). Ingen reviews eller kommentarer. Den endrer `README.md` (statusavsnittet, +1/−1) og `deferred-work.md` (+25, en ny del: «Videre arbeid fra Iduns åpne punkter (12.12)»).

**Kontrollert av meg selv:**
- **README:**
  - «Målet om at alle testpersonene løser alle oppgavene, ble ikke nådd» stemmer ordrett med `brukertest-resultat.md:81` og avsnitt 11.
  - Endringen i resultattabellen (#120) og at endringene ikke er testet på nye testpersoner (beslutning 4 i #114), stemmer.
  - Lenken virker.
  - Resten av README har ingen utdatert tekst om at brukertesten pågår.
- **deferred-work.md:**
  - Alle punktene er lukket i Iduns issues.md med henvisning til `deferred-work.md` og #129 (18 forekomster).
  - Disse punktene er bekreftet ikke gjort i koden: `aria-selected` og `aria-readonly` finnes ikke i `src/`, ukeknappene er `aria-pressed` uten piltaster (`Bestillingsforslag.tsx:141`, `153`), «Kritisk del» står direkte i `feltNavn` (`nb.ts:897`), og eksepsjonsnavnene står i både `TYPENAVN` (`nb.ts:496`) og `eksepsjonsnavn` (`nb.ts:869`).
  - Punktet fra Story 1.8 står over, på linje 58–62.
- **Ikke kontrollert av meg:** FR-3 og `lag_testdata.py`, Kanseller mottak, tegnemålingen, mutasjonskontrollen, `melding`-kjeden og 300-028.
- **Ingen tester kjørt:** PR-en endrer bare dokumentasjon.

**Blokkerende funn:** ingen i innholdet.

**Prosess:** #129 ble flettet av forfatteren uten `APPROVED`-review. AD-18 sier at minst én annen ser over før fletting, og T5 i retroen for Epic 2 sier at godkjenning skal være en `APPROVED`-review.
- Iduns logg-PR-er #123, #127, #128 og #130 er også flettet uten review.
- Sebastians #121 og Carmens #117 og #119 fikk godkjenning.
- README er det første sensor leser. Etterkontrollen oppfyller ikke kravet om review før fletting, og kommentaren fremstiller den heller ikke slik.

**Forslag til oppfølging:**
1. `README.md:151` viser retroene for Epic 1, 2 og 4. Epic 3 bør med når #125 er flettet, og «Kjente begrensninger» fra T3 kan nevnes i statusavsnittet. Dette avhenger av #125.
2. «Status 12. desember» bør oppdateres en siste gang etter den fulle testen 14.12 og flettingen av #125 og #126.
3. Den nye delen i `deferred-work.md` har ikke formatet `source_spec`, `summary`, `evidence` og `status`, og mangler kilder. Funnene fra brukertesten som er videre arbeid (beslutning 7), står ikke der. En henvisning til avsnitt 11 og proposal-en kan samle alt videre arbeid.

**Anbefaling:** godkjent i etterkant. Ingen rettelser er nødvendige. Forslagene kan tas med i den siste oppdateringen av README.

**Åpne punkter som kan lukkes:** ingen i Carmens issues.md.

**Etterkontrollen er publisert** som kommentar 12.12 kl. 20:01: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/129#issuecomment-7657928337

Carmens presiseringer:
- Kommentaren er en positiv etterkontroll med de tre forslagene til oppfølging.
- Den skiller mellom det som er kontrollert og det som ikke er kontrollert.
- Merknaden om flettingen er formulert slik Carmen ba om: «En liten merknad til prosessen: Siden #129 ble flettet før review, blir dette en etterkontroll. Frem mot innleveringen synes jeg vi bør holde fast ved AD-18 og T5 fra retrospektiven for Epic 2, særlig ved endringer i README og sentral prosjektdokumentasjon.»
- Etterkontrollen er ikke fremstilt som om den oppfyller kravet om review før fletting.
- «Gjennomgått med støtte fra Claude Code» beholdes.

Teksten ligger i `scratchpad/review-129-endelig.md`.

Ingen filer i repoet er endret, bortsett fra denne loggen og `issues.md`, som er committet lokalt på `logg/fletting-11-12` og ikke pushet.

### Åpne punkter
- README: Epic 3 i listen over retroer og en siste oppdatering av status når #125 og #126 er flettet og den fulle testen er gjort (14.12).
