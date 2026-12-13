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
