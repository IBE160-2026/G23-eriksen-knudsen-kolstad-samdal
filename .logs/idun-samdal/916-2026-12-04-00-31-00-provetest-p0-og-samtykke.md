# Epic 4-status, #64 flettet, P0 utenfor brukertesten (#72) og samtykketeksten uten opptak (#73)

## 2026-12-04 — Idun-Samdal

### Oppgave
Sjekke kommentarene på Epic 4, få avgjort spørsmål 1 og 2 i EXPERIENCE.md › Åpne designbeslutninger, avgjøre om prøvetestpersonen kan være med i brukertesten, og lage samtykketeksten.

### Resultat
- **Epic 4 (#66–#70):** ingen kommentarer eller reviews ennå. Alle står til kontroll hos Carmen.
- **#64 (Oda):** introduksjonen (B1, spørsmål 1) og prøvetest med en person utenfor gruppen (B4, spørsmål 2) var avgjort 3. desember i PR-en, men ikke flettet. Lest gjennom og godkjent av Idun, som også sa ja til den strammede introduksjonen (B1 har ja fra Sebastian, Oda og Idun). Konflikt i datoen øverst i ordbanken (fra #62) løst ved å hente `main` inn i Odas branch, og flettet: `5556d0b`.
- **#72:** Idun avgjorde at personen fra prøvetesten (P0) ikke er med som testperson i brukertesten 7.–10. desember. Ført inn i avsnitt 10 og resultatavsnittet i `brukertest-resultat.md` og i B4. Flettet: `2afcb31`. Gruppen finner selv personer utenfor gruppen.
- **#73:** Idun valgte alternativ 1 i B7: **ingen opptak**. Samtykketeksten (leses ordrett av testlederen før introduksjonen: hvem vi er, cirka 15 minutter, frivillig, ingen opptak, anonyme notater med kode og kort bakgrunn) står i avsnitt 8 i `brukertest-resultat.md`. Muntlig samtykke holder, og notatføreren krysser av. Det gamle alternativet med opptak er fjernet. B7 avgjort i avklaringslista, og EXPERIENCE.md sier «besluttet 4. desember». Flettet: `c1a8680`. Etterpå satt Carmen som reviewer og bedt om å se gjennom og godkjenne i etterkant.
- Alle tre er bare dokumenter. Appen og brukertestbygget er uendret.

### Åpne punkter
- Carmen godkjenner #73 i etterkant (og eventuelle rettelser i en ny PR før prøvetesten).
- «Cirka 15 minutter» i samtykketeksten er et anslag som kan justeres etter prøvetesten.
- Før prøvetesten lørdag 5. desember: Oda setter `brukertest` som produksjonsbranch (#63), kontroll 2b, testleder og notatfører (B6) og forhåndsprøven (B11) mangler navn, og gruppen må finne P0.
- Epic 4 venter på Carmen. Sjekkpunkt onsdag 9. desember.
