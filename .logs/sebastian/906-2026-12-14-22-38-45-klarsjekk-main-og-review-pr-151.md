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
