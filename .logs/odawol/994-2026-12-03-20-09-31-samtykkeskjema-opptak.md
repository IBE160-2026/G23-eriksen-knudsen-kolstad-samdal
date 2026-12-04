# Samtykkeskjema for opptak

## 2026-12-03 kl. 20:09 — Odawol

### Oppgave
Lage et samtykkeskjema for opptak av skjerm og lyd i brukertesten (EXPERIENCE.md › Brukertest, punkt 3: «Opptaket slettes etter vurderingen»). Først et forslag i chat, så som Word-dokument.

### Plan
- Leste kravet i EXPERIENCE.md (linje 371) og oppsettet for brukertesten, og PRD §8.1 (anonymisert resultat).
- Skrev forslaget i chat, og laget så Word-filen med docx-js.

### Resultat
- Ny fil: `.docs/brukertest/samtykkeskjema-opptak.docx` (ikke committet). Seksjonene: hva testen er, hva som tas opp (skjerm og lyd, ikke ansikt), hvorfor, lagring og sletting, frivillighet og tilbaketrekking, kontakt, og avkrysning for deltakelse, skjerm og lyd hver for seg, med sted, dato, signatur og navn.
- Teksten er kontrollert ved å trekke ut avsnittene fra XML-en. Utseendet er ikke sjekket som bilde, fordi LibreOffice og pdftoppm ikke finnes på maskinen.

### Åpne punkter
- Fyll ut feltene i skjemaet: lagringssted, hvem i gruppen som ser opptaket, slettedato, kontakt og veileder.
- Spør veilederen om meldeplikt til Sikt for lydopptak før 7.12.
- Legg slettingen av opptakene inn som et punkt med en ansvarlig når slettedatoen er satt.

## 2026-12-04 kl. 11:51 — Odawol

### Oppgave
Gruppen har bestemt at det ikke blir opptak (B7, 4. desember, `c1a8680` på `main`, #73). Fjerne det som ikke lenger gjelder, fra planen mot prøvetesten: både nettsiden og Word-filen.

### Plan
- Fant B7-beslutningen og samtykketeksten i avsnitt 8 i `brukertest-resultat.md` på `main`.
- Rettet punkt to-3 og fr-4 på siden og de samme radene i Word-filen.

### Resultat
- Siden «Mot prøvetesten 5.12» (https://claude.ai/artifact/HEx2x1UvyhFLxFGyYFWvtf, offentlig), versjon `1796381441-429a`: to-3 «Lag samtykkeskjema for opptak av skjerm og lyd …» er fjernet. fr-4 er endret til «Skriv ut introduksjonen, samtykketeksten som testlederen leser opp (avsnitt 8 i brukertest-resultat.md, ingen opptak), tre oppgavelapper og notatskjema …». Avkryssingen som eventuelt var lagret for to-3, ligger igjen i sidens database, men vises ikke.
- `.docs/prosjektstyring/plan-mot-provetesten-5-12.docx` (ikke committet): samme to endringer. Raden for to-3 er slettet (32 → 31 rader i tabellene). Filen er validert mot skjemaet.
- `.docs/brukertest/samtykkeskjema-opptak.docx` gjelder ikke lenger, og er slettet etter ønske fra Oda. Den var aldri committet. Mappen `.docs/brukertest/` på `Oda/Branch` ble tom og er også fjernet.
- De tre punktene fra i går (feltene i skjemaet, Sikt og sletting av opptak) er lukket i `issues.md`, fordi det ikke blir opptak.

### Åpne punkter
Ingen.
