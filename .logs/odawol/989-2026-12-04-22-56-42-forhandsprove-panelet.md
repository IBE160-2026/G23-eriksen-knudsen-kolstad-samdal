# Forhåndsprøve av forklaringspanelet

## 2026-12-04 kl. 22:56 — Odawol

### Oppgave
Gjøre forhåndsprøven av forklaringspanelet (akseptkriterium 2 i Story 3.5, B11) før prøvetesten 5. desember, og føre resultatet inn i avsnitt 9.

### Plan
- Åpne brukertestadressen i Edge InPrivate og gi Oda en steg-for-steg-liste for bærbar Windows-PC (styreflate, Fn-taster, skalering, ingen F12).
- Føre notatene inn i avsnitt 9 og markere B11 som gjort, i en egen PR.

### Resultat
- Oda testet på `37d2d7e`, 1920 × 1080 ved 125 % skalering og 100 % zoom.
- Sjekk 2–4 er OK. Alle fire kritiske deler og Kanseller mottak ble forstått.
- Funn 1: cirka 2 linjer nederst i det røde kortet for Hjul må rulles fram, fordi overskriften tar mye plass. Ansvarlig er Sebastian, satt av Oda. Funnet rettes i oppdateringen etter prøvetesten.
- PR #85 (`docs/forhandsprove-panelet`): avsnitt 9 er fylt ut med begrensningen om at deltakeren kjenner svarene, og B11 er markert som gjort.
- Jeg avklarte at «hele meldingen» betyr de fire delene i det røde eksepsjonskortet (typenavn og uke, setning, «Melding:», «Hvorfor:»), ikke hele panelet (EXPERIENCE.md, linje 102–108 og 187).
- Minnet er oppdatert: Oda tester på en bærbar Windows-PC.

### Åpne punkter
- PR #85 må godkjennes og slås sammen.
- Funn 1 i forhåndsprøven: meldingen for Hjul synes ikke helt uten rulling. Sebastian er ansvarlig (satt av Oda, ikke bekreftet av ham). Funnet rettes i oppdateringen av `brukertest` etter prøvetesten, før 7. desember.
