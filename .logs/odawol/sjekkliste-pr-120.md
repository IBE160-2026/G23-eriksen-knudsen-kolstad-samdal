# Sjekkliste: gjennomgang av PR #120 (SM-3)

PR: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/120
Forhåndsvisning: https://g23-eriksen-knudsen-kolstad-samdal-git-story-sm3-r-e5ba22-cosi4.vercel.app

Ansvar (beslutning 1 i #114): gjennomgang, visuell kontroll og NVDA-kontroll. Idun er reserve.
Mål: PR-en til gjennomgang lørdag 12.12 kl. 13–14, flettet senest søndag 13.12 kveld.

Kryss av ved å bytte `[ ]` til `[x]`. Skriv funn under «Notater» i hver del.

---

## 0. Kodegjennomgang (gjort med Claude Code 11.12)

- [x] «Uke» i hjørnet er `aria-hidden`, og hjørnet har ingen `tabindex`
- [x] Ukeoverskriftene beholder det skjulte «Uke », så de leses som «Uke 1» …
- [x] Hjelpeteksten står ordrett, med «… fra forslagene kommer» (godkjent av Carmen)
- [x] Radnavnene i fet hentes fra `tekster.tabell.rader`
- [x] Tabellen har `aria-describedby="resultattabell-hjelp"`
- [x] Enhetstestene og e2e-testene dekker tekst, fet skrift, `aria-hidden` og plassering i 1366 × 630 og 1366 × 768
- [x] Story 2.7, DESIGN.md og EXPERIENCE.md stemmer med koden
- [x] Vercel-forhåndsvisningen er bygget uten feil
- [ ] (Valgfritt) Kjørt testene lokalt selv

Merknad: tabellområdet er 50 px lavere på alle skjermer (`- 120px` → `- 170px`), ikke bare små.

Utdatert tekst som bør rettes (hindrer ikke fletting):
- [ ] `sprint-change-proposal-2026-12-11.md`, del 5: «Ikke bekreftet av Oda ennå» om NVDA-kontrollen. Oda bekreftet i #114
- [ ] `spec-sm3-resultattabell-uke-og-hjelpetekst.md`: Carmen står som den som tar NVDA-kontrollen

---

## A. Visuell kontroll (Chrome eller Edge)

Oppsett:
- [ ] Åpne forhåndsvisningen og beregn testeksempel 01
- [ ] Ctrl+Shift+I (utviklerverktøy), så Ctrl+Shift+M (enhetsvisning)
- [ ] Nettleser og versjon: ____________

### 1366 × 630
- [ ] Sett størrelsen til 1366 × 630
- [ ] Klikk **Resultattabell** i seksjonsmenyen
- [ ] Hjelpeteksten står på egen linje i full bredde, over tegnforklaringen og filteret
- [ ] Hjelpeteksten klemmer ikke verktøylinja
- [ ] De tre radnavnene står i fet: Planlagte ordrefrigivelser, Planlagte ordremottak, Bruttobehov
- [ ] «Uke» står i hjørnet, på linje med uketallene
- [ ] Minst én hel del (alle seks radene) er synlig under ukeoverskriften
- [ ] Bunnen av tabellområdet er inne i vinduet

### 1366 × 768
- [ ] Sett størrelsen til 1366 × 768
- [ ] Klikk **Resultattabell** i seksjonsmenyen
- [ ] Hjelpeteksten står på egen linje i full bredde, over tegnforklaringen og filteret
- [ ] Hjelpeteksten klemmer ikke verktøylinja
- [ ] De tre radnavnene står i fet
- [ ] «Uke» står i hjørnet, på linje med uketallene
- [ ] Minst én hel del (alle seks radene) er synlig under ukeoverskriften
- [ ] Bunnen av tabellområdet er inne i vinduet

### Filter
- [ ] Slå på «Vis bare kritiske deler»: hjelpeteksten og «Uke» står fortsatt

Notater:

---

## B. NVDA-kontroll (ikke i enhetsvisningen)

Oppsett:
- [ ] Start NVDA (NVDA-tasten er Insert, eller Caps Lock i laptop-oppsettet)
- [ ] NVDA-versjon: ____________   Nettleser: ____________
- [ ] Beregn testeksempel 01 og gå til Resultattabell

### Hjelpeteksten
- [ ] Tab inn i tabellen. Hjelpeteksten leses når fokus kommer inn i rutenettet
      Hva leses, og når? ____________
- [ ] Lesemodus (pil ned gjennom siden): leses hjelpeteksten to ganger (som avsnitt og som beskrivelse)? Ja / Nei

Merk: AK krever bare at teksten er knyttet med `aria-describedby` og prøvd i NVDA. Leses den ikke ved fokus, er kravet likevel oppfylt, men det skal stå i kommentaren.

### «Uke» i hjørnet og ukeoverskriftene
- [ ] Ukeoverskriftene leses som «Uke 1», «Uke 2» …
- [ ] «Uke» i hjørnet leses ikke
- [ ] Hjørnet er ikke et stopp for piltastene (pil venstre fra uke 1 går ikke inn i hjørnet)
- [ ] Hjørnet får aldri fokus når du tabber gjennom siden

Notater:

---

## C. Kommentar i #120

- [ ] Skrevet resultatet av A og B, med nettleser og NVDA-versjon
- [ ] Tatt med de to utdaterte tekstene som forslag til retting
- [ ] Godkjent PR-en, eller bedt om endringer
- [ ] Gitt beskjed til Idun hvis noe må tas søndag
