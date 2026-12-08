# Status 3. desember: svar på retroen (#61), #62 flettet med testrettelse, og brukertest-branchen

## 2026-12-03 — Idun-Samdal

### Oppgave
Få oversikt over hva Idun må svare på, svare på retroen, få #62 inn i main og lage `brukertest`-branchen til Vercel-prosjektet.

### Resultat
- **Oversikt:** Oda har gjort NVDA-testen (del B i #58) 3. desember med to funn: B11 (lager, SS og ledetid leses ikke i fokusmodus) og B20 (NVDA leser ingenting etter Esc). Del A (Carmen) er ikke gjort. Oda har satt opp Vercel-prosjektet `cosi-mrp-brukertest` (#63, åpen adresse https://cosi-mrp-brukertest.vercel.app). Oda har åpnet #64 (B4: prøvetest av en person utenfor gruppen, B1: introduksjonen godkjent). Oda bekreftet K2/V1, V2, V7 og V10 skriftlig i #60 (2. desember).
- **#61 (retro):** svar på T1–T8 og `sprint-status.yaml` postet (T3 ferdig, T5 ja til APPROVED-review men ingen branch protection før etter brukertesten, `sprint-status.yaml` nei for nå), med tre utdaterte punkter Oda kan rette. Godkjent (APPROVED). Ikke flettet.
- **#62 (Odas T1):** Sebastian svarte ikke. Testet sammen med dagens `main`: `tsc`, lint, build og vitest (1504) grønne. E2e fant 8 feil i 3.3-testen `hopp-til-forklaringen.spec.ts:443`, som telte også de usynlige «! forfalt»-knappene i målerade (tfoot, `aria-hidden`) fra #62. Rettet testen til å telle bare knappene i listen (`.forslagtabell tbody .forfalt-knapp`). Etter rettelsen 100/100 i de to berørte filene. Den ustabile upload-testen (`opplasting.spec.ts:360`) feilet som før. Hentet `main` inn i Odas branch, pushet rettelsen (`c8256d4`), kommenterte og flettet med squash etter Iduns ønske: `21126c4` på `main`. Hele e2e er ikke kjørt på nytt etter rettelsen.
- **`brukertest`** laget fra `main` `21126c4` og pushet. Vercel-byggene av `21126c4` er grønne i begge prosjektene. Oda er bedt om å sette produksjonsbranchen til `brukertest` i #63.

### Åpne punkter
- Oda setter produksjonsbranchen. Deretter: kontroll 2b (privat vindu uten innlogging), commit og sjekksum av testeksempel 01 i avsnitt 2 i `brukertest-resultat.md` (liten PR).
- Funn B11 og B20 fra NVDA-testen må avgjøres (rettes før prøvetesten, eller føres i `issues.md`). B20 bør rettes. Hvis noe rettes, må det inn på `brukertest` (én oppdatering tillatt etter prøvetesten).
- Del A i #58 (Carmen) har frist 4. desember. T1 i avklaringslista sier Sebastian, men Oda gjorde NVDA-testen.
- #64 trenger gjennomgang. Åpent spørsmål: skal personen som gjør prøvetesten holdes utenfor brukertesten?
- B6 (testleder og notatfører) og B11 (forhåndsprøven) mangler navn (frist 3. desember). Forhåndsprøven må gjøres før prøvetesten 5. desember.
- Liten dokument-PR for avklaringslista etter #64: Odas bekreftelse av K2/V1, V2, V7 og V10, T1 til Oda, og «meldt av Idun» i `brukertest-resultat.md`.
