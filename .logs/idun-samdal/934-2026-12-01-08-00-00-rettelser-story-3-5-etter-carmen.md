# Rettelser i brukertestdokumentet for Story 3.5 etter Carmens gjennomgang (PR #59)

## 2026-12-01 kl. 08:00 — Idun-Samdal

### Oppgave
Se på Carmens kommentarer på brukertestdokumentet (#59), rette det, og sette PR-en tilbake til kontroll hos henne.

### Resultat
- Carmen kontrollerte fasitsvarene mot beregningen (59 forslag, fire kritiske deler, 25 Rygg i uke 2, Bestilling forsinket uke 1 for Hjul) og sa at pakken henger godt sammen. Hun ba om fem rettelser og kom med småting og to forslag til gruppen. Jeg var enig i alt, og sjekket koden for radiogruppen (finnes ikke, kommer i Epic 5).
- **Rettet i `brukertest-resultat.md` (`5170bde`):**
  1. Eget avsnitt 9 for forhåndsprøven av forklaringspanelet (AK 2): akseptsjekk for 1366 × 768, resultatfelt per kritisk del og Kanseller mottak i testeksempel 02, og funntabell. Prøvetesten er nå avsnitt 10 og resultatet avsnitt 11.
  2. Rubrikken: A er dekket når minst én av de to delene er sagt uten feil (gruppen kan velge «begge»), B er én av tre, og oppgaven er løst når både A og B er dekket. Eksempeltabell for vurdererne. Det er et forslag til gruppen.
  3. Nullstillingen: «lukk panelet med «Lukk»» i stedet for Esc.
  4. Bygget: prøvetesten kjøres på brukertest-adressen, én oppdatering tillatt etter den, frosset fra 7.12, og avhengighet «3.2, 3.3 og rettelsene fra 3.4».
  5. Testmaskinen: minst 1366 × 768, maksimert vindu og 100 % zoom.
  - Småting: feiltypekoder F1–F6, T5–T8, og sjekkpunktet om at radiogruppen ikke finnes. Opptak er nå en åpen beslutning (beslutning 7) med begge alternativer, med Carmens forslag (ingen opptak) som anbefaling. EXPERIENCE.md sier opptak og må rettes hvis gruppen velger det.
- **Avklaringslisten (#60) oppdatert:** B7 omformulert til opptak eller ikke, og nye B9 (rubrikken), B10 (D1, D5, G1 og K2 er ikke krav før prøvetesten, men må avgjøres før #56) og B11 (hvem gjør forhåndsprøven).
- Svar lagt på #59, og Carmen er bedt om ny gjennomgang. Ingen test er gjort, og ingen resultatfelt er fylt inn.

### Åpne punkter
- #59 venter på Carmens svar. Gruppen avgjør B1–B11 (#60), særlig opptak, rubrikken og prøvetest-personen, innen fredag 4.12.
- EXPERIENCE.md › Brukertest må rettes hvis gruppen velger ingen opptak (så de to dokumentene sier det samme).
- Forhåndsprøven av panelet må gjøres før prøvetesten, på et bygg med 3.2 og 3.3.
