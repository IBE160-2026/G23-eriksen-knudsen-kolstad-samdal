# Klarsjekk av main og review av PR #151

## 2026-12-14 kl. 22:38 — Sebastian

### Oppgave
Finne ut om `main` er klar for siste sjekk før levering 15.12 kl. 15:00, og gå gjennom PR #151 (Carmens logg) for Oda. Sebastian ba deretter om at godkjenningen ble lagt inn fra sin egen konto.

### Plan
- Sammenligne `main` med commiten fra den siste fulle testen, og sjekke lenker, fremdriftsplan, `prompter.md`, logger på andre brancher og åpne PR-er.
- Kontrollere påstandene i #151 mot PR-ene #147–#150, commitene og logg 907.
- Godkjenne bare hvis #151 var uendret siden gjennomgangen.

### Resultat
**`main` (`3f6354b`):**
- Bare dokumenter og logger er endret siden den grønne fulle testen på `74cdd6d`. Testene er ikke kjørt på nytt i denne økten.
- Siste deploy på Vercel er grønn, og appen svarer.
- Alle fire delene av `.docs/prompter.md` er på `main` (#147, #149, #150 og #152).
- Av 103 interne lenker i README, `.docs/` og `testdata/` er én brutt (se åpne punkter).

**PR #151:** ingen feil funnet på `e4def6c`. Bare Carmens logg 950 og `issues.md` er endret, det er ingen konflikter med `main`, og tidspunkter, commits og sitater stemmer. Ett valgfritt punkt: `issues.md` linje 161 (fremdriftsplanen) kan krysses av. [Godkjent fra Sebastians konto](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/151#pullrequestreview-6340059049). PR-en er ikke flettet.

**Lukket i issues.md:** punktet om at Carmen og Oda fyller ut sine deler av `prompter.md`.

### Åpne punkter
- #151 flettes når Carmen har godkjent, før siste sjekk av `main`.
- Odas logg 962 (gjennomgangen av #144) ligger bare på `Oda/Branch`, og det er ikke funnet noen logg fra Oda om README-testen. Oda legger dem inn på `main` før levering.
- README-en til UX-prototypen v3 har en brutt lenke til versjon 2 og sier «Forslag, ikke godkjent av gruppen», mens hoved-README-en sier at gruppen valgte den (valgfritt).
- «Slik legger du inn dine prompter» i `.docs/prompter.md` er en intern instruks. Avgjør om den skal fjernes (valgfritt).

## 2026-12-14 kl. 22:40 — Sebastian

### Oppgave
Lage den siste PR-en før levering, med logg 906 og 907 og de to valgfrie rettelsene.

### Plan
- Egen branch fra `main` (`f63be32`), bare med rettelsene og Sebastians logger.
- Kontrollere de interne lenkene på nytt før PR-en lages.

### Resultat
- [PR #154](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/154) fra `docs/siste-rettelser-15-12` (`344d5aa` og en commit med loggene).
- README-en til UX-prototypen v3 sier nå at gruppen valgte den 19.11 ([logg 974](974-2026-11-19-21-47-06-ux-valg-oda-v3.md)). Den brutte lenken er byttet ut med hvor versjon 2 ligger (`Oda/Branch`).
- «Slik legger du inn dine prompter» er fjernet fra `.docs/prompter.md`. Promptene er ikke endret.
- Alle 103 interne lenker i README, `.docs/` og `testdata/` virker. Ingen kode er endret, og testene er ikke kjørt på nytt.
- Carmen flettet #151 14.12 (`f63be32`).

**Lukket i issues.md:** #151, README-en til UX-prototypen og instruksen i `prompter.md`.

### Åpne punkter
- #154 må godkjennes av et annet gruppemedlem og flettes før siste sjekk av `main`.

## 2026-12-14 kl. 22:46 — Sebastian

### Oppgave
Gå gjennom PR #155 (Odas sesjonslogger fra 14.12) og legge inn godkjenningen fra Sebastians konto.

### Plan
- Kontrollere diffen, lenkene og påstandene om #142, #144, #146 og #152 mot GitHub, og prøveflette mot `main` og #154.

### Resultat
- Ingen feil funnet på `2f4a076`. Bare `.logs/odawol/` er endret, og det er ingen konflikter med `main` eller #154. Det er ikke kontrollert at promptene er ordrette.
- Ett valgfritt punkt: `issues.md` sier at totalvurderingen av README-testen ligger på `Oda/readme-test`, men den ligger nå også på `main`.
- [Godkjent fra Sebastians konto](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/155#pullrequestreview-6340188863). PR-en er ikke flettet.
- README-testen er dekket i Odas logg 961, så ingen logg fra Oda mangler når #155 er flettet.

### Åpne punkter
- #155 må flettes før siste sjekk av `main` (dekker punktet om Odas logger i `issues.md`).

## 2026-12-14 kl. 22:52 — Sebastian

### Oppgave
Flette #154 etter at Carmen hadde godkjent den.

### Plan
- Kontrollere at godkjenningen gjaldt siste commit (`280159d`), og at det ikke var konflikter med `main` etter at #155 ble flettet.
- Squash-flette bare den godkjente versjonen, og beholde branchen.

### Resultat
- #154 er squash-flettet til `main` som `3ed007a` (14.12 kl. 22:51). #155 var allerede flettet (`70fb575`). Det er ingen åpne PR-er.
- Deployen på Vercel er grønn, og appen svarer. Alle interne lenker i README, `.docs/` og `testdata/` virker.
- Utenom README, `.docs/` og `.logs/` er ingenting endret siden den fulle testen på `74cdd6d`. Testene er ikke kjørt på nytt.
- Carmen hadde to merknader som ikke blokkerer og ikke er tatt inn: Gruppens UX-avklaringer 22.11 (#16) kunne vært nevnt i README-en til prototypen, og `prompter.md` kaller sesjonsloggene «fullstendigere spor», men de er sammendrag.

**Lukket i issues.md:** #154 og Odas logger.

### Åpne punkter
Ingen nye. Siste sjekk av `main` står i `issues.md` fra før.

## 2026-12-14 kl. 22:59 — Sebastian

### Oppgave
Siste sjekk av `main` før levering 15.12 kl. 15:00.

### Plan
- Følge installasjonen i README på en helt ny klone fra GitHub, og kjøre lint, bygg, enhetstester og nettlesertester.
- Prøve den publiserte appen med testeksempel 01, og kontrollere PR-er, issues, deploy og eksterne lenker.

### Resultat
Alt er grønt på `3ed007a` (Windows, Node 26.7.0):
- `npm ci` (0 sårbarheter), `npm run lint` og `npm run build` uten feil.
- `npm test`: 1627 av 1627.
- `npm run test:e2e`: 434 av 434 i første kjøring. ✘ står bare på CSP-vakten, og det er forventet.
- Den publiserte appen: 26 av 26 utvalgte nettlesertester (toppen av Resultat, beregning, eksport og lagring) i Chromium og Firefox. Testeksempel 01 gir fire kritiske deler og 59 bestillingsforslag, uten feil i konsollen.
- Ingen åpne PR-er eller issues, og deployen er grønn. Appen, Node.js, Git, uv og BMAD svarer med HTTP 200. Ingen brutte interne lenker i README, `.docs/` og `testdata/`.
- Søk etter vanlige nøkkelformater ga ingen treff.

README viser fortsatt til den fulle testen på `74cdd6d`. Det stemmer, fordi koden ikke er endret siden. Ingenting på `main` er endret i denne økten.

**Lukket i issues.md:** siste sjekk av `main` og den fulle testkjøringen etter siste fletting.

### Åpne punkter
Ingen nye.
