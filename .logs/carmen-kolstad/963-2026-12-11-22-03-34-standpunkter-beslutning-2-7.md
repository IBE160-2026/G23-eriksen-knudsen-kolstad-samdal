# Standpunkter til beslutning 2, 3, 4, 5 og 7 i #114

## 2026-12-11 kl. 22:03 — Carmen Kolstad

### Oppgave
Gå gjennom de åpne gruppebeslutningene 2, 3, 4, 5 og 7 i `sprint-change-proposal-2026-12-11.md` én om gangen, med dokumentasjon, alternativer, fordeler, ulemper og anbefaling. Carmen tok stilling til hver for seg, før det ble laget et samlet svar til gruppen.

### Plan
- For hver beslutning: lese grunnlaget (`gruppens-avklaringer-2026-12-01.md`, avsnitt 6, 7 og 11 i `brukertest-resultat.md`, PRD SM-3 og §8.1, kommentarene i #114 og #119) og legge fram alternativer med en anbefaling.
- Carmen tok stilling. Svaret ble publisert først etter at hun hadde godkjent teksten.

### Resultat
Carmens standpunkter, publisert i [#114](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/114#issuecomment-7634869476) kl. 22:03. De er **ikke vedtatt av gruppen**, og prosjektdokumentasjonen er ikke endret.

- **Beslutning 2 (B5 og B6):** Alternativ A.
  - Behold de opprinnelige vurderingene. B5 ble aldri vedtatt, B6 gjaldt prøvetesten, og rubrikken utelukker ikke testlederen.
  - At testlederen vurderte i alle seks testene, dokumenteres som en metodisk begrensning.
  - Carmen er åpen for en supplerende robusthetskontroll av vurderere som ikke var testleder (alternativ B). Den må holdes adskilt fra de opprinnelige vurderingene.
- **Beslutning 3 (feiltyper):** Alternativ B.
  - **T4:** F2 passer bedre med notatet, men Sebastian (testleder) bør vurdere det før noe endres.
  - **T7:** F2 beholdes, med mindre Oda bekrefter at det var en ren lesefeil (F3). At hun først svarte riktig, er ikke nok.
  - **T2:** F1 beholdes.
  - Endringer dokumenteres med begrunnelse, dato og gruppebeslutning, uten at notatene skrives om. Det skal ikke slås fast at T4 og T7 hadde samme årsak uten dokumentasjon.
- **Beslutning 4 (ny test):** Alternativ A, med ny test som anbefalt videre arbeid (C).
  - Rapporten, den avsluttende testingen og README-testen går foran.
  - En minimal test (B) er mulig hvis implementeringen blir ferdig tidlig og noen har kapasitet. Den må følge prosedyren og dokumenteres for seg, og den er ikke nok til å vise at tiltakene virker.
  - Uten ny test står det som en begrensning at effekten ikke er bekreftet.
- **Beslutning 5 (reserveplan):** Alternativ B.
  - Fristen for fletting er mandag 14.12 kl. 12:00, med søndag kveld som mål.
  - Før fletting: gjennomgang, visuell kontroll, automatiske tester og NVDA-kontroll.
  - Full testkjøring og README-test på endelig `main`.
  - Reversering ved en kritisk feil som ikke kan rettes forsvarlig, og den dokumenteres.
  - Sebastian og gjennomgåeren vurderer den tekniske kvaliteten, og gruppen avgjør.
  - Brukes reserveplanen, må rapporten si at kravet om endring i SM-3 ikke er oppfylt.
- **Beslutning 7 (andre funn):** Alternativ B.
  - Hvert funn vurderes for seg, med en kort begrunnelse. Ingen ytterligere endringer knyttet til disse funnene før innleveringen.
  - Bestilling forsinket og Mottak forsinket beholdes i v1. Bedre forklaringer er videre arbeid.
  - Tydeligere fremheving av kritiske deler er videre arbeid.
  - «Kritiske deler» endres ikke til «Avvik».
  - De andre funnene er videre arbeid.
  - Ingen funn avvises bare på grunn av SM-3-resultatet.

### Åpne punkter
- Gruppen tar stilling til beslutning 2, 3, 4, 5 og 7 innen søndag 13.12.
- Sebastian svarer om feiltypen for T4, og Oda om T7.
- Når gruppen har avgjort: oppdatere avsnitt 11 (#119) og proposal-en etter vedtakene.
