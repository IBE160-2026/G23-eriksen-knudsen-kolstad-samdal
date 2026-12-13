# Rydding av issues.md før leveringen

## 2026-12-13 kl. 11:51 — Sebastian

### Oppgave
Rydde resten av `issues.md` før leveringen (nr. 11 i oppgavelisten). Punktene fra Epic 3 ble ryddet tidligere i dag ([917](917-2026-12-13-11-38-44-f11-svar-pr-125.md)).

### Plan
- Sjekke hvert av de 35 åpne punktene mot `main` (`c66d10c`), GitHub, testene og loggene til gruppen.
- Lukke punkter med et grunnlag, og skrive «ikke gjort» der arbeidet ikke er gjort. Ingen linjer slettes.

### Resultat
19 punkter er lukket, og 16 står åpne. Linjenumrene gjelder `issues.md` 13.12.

- **Løst:** 3, 44, 59, 132, 133 og 230.
- **Delvis løst:** 143.
- **Overtatt av Idun:** 95.
- **Ikke lenger aktuelt:** 32, 55, 60, 64 og 89. Fasit 05 er altså fortsatt ikke kontrollert for hånd.
- **Ikke gjort, lukket som kjent eller som videre arbeid:** 13, 31, 68, 73, 82 og 179.
- **Ny status på åpne punkter:** 42, 45, 58 og 201.

Ingen kode, tester eller prosjektdokumenter er endret, og ingen tester er kjørt.

**Videre arbeid som ikke står andre steder (ikke gjort):**
- Kontroll-kolonnen i malen finner ikke heltallsfeil, felt som er fylt ut andre gang, eller en del under seg selv. Appen finner dem.
- AD-12 nevner ikke at worker-en også får filnavnet (`les(innhold, filnavn)`).
- Testene for sikkerhetsnettet i `valider-mps-og-mottak.test.ts` når ikke fram til `tilStykklisterader`, fordi Stykkliste-reglene gir feilen først.
- `tests/fasit/sammenligning.test.ts` lager sitt eget utdrag i stedet for å bruke `lagUtdrag`.

### Åpne punkter
- Sebastian avgjør om arket «Veien videre» i Excel-malen rettes før leveringen (linje 45).
- De andre åpne punktene sto i `issues.md` fra før.

## 2026-12-13 kl. 12:10 — Sebastian

### Oppgave
Sebastian svarte ja til å rette arket «Veien videre» i Excel-malen før leveringen (linje 45 i `issues.md`), og ba om at Word-listen lagres.

### Plan
- Rette teksten i `testdata/lag_testdata.py` på en egen branch fra `main`, og lage filene på nytt.
- Kontrollere at bare arket «Veien videre» er endret, og kjøre alle testene.

### Resultat
- Commit `5d89e81` på `docs/mal-veien-videre` (fra `c66d10c`, ikke pushet).
- Arket sier ikke lenger «Utkast» og «Kommer: …». Det bruker «eksepsjon» og «del», har alle fem eksepsjonstypene med hva man gjør, og følger siden Veiledning i appen.
- Malen, testeksempel 01–05, `ytelse-1000.xlsx` og valideringsfilene er laget på nytt, siden de har det samme arket. De andre arkene er sammenlignet celle for celle og er uendret. Fasitene er byte for byte like.
- Filene som er lagret fra Excel (`-excel-windows`, `-excel-macos`, V-F10 og V-G05), har fortsatt den gamle teksten. Appen leser ikke arket. Det står i `testdata/README.md`.
- `testdata/README.md` og ordbanken er oppdatert.
- Tester: 1626 av 1626 enhetstester, lint og bygg grønne. E2e: 433 av 434. `endringer.spec.ts:73` i Firefox stoppet da siden skulle åpnes. Den bestod på nytt, 60 av 60 med fem repetisjoner av filen, og hele Firefox-suiten ga 217 av 217. Testen er altså ustabil under full last.
- Word-listen er lagret med nr. 11 som ferdig.

### Åpne punkter
- Endringen i malen må på `main` før den fulle testen mandag 14.12.
