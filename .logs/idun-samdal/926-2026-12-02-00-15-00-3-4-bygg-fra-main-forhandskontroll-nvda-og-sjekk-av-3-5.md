# Story 3.4: bygg fra main, forhåndskontroll av NVDA-delen, og sjekk av 3.5 (#59)

## 2026-12-02 kl. 00:15 — Idun-Samdal

### Oppgave
Oppdatere testskjemaet for 3.4 etter at 3.3 er flettet, hjelpe Sebastian og Oda med NVDA-testen og funnloggen, og sjekke Carmens kommentar på 3.5.

### Resultat
- **#58 (3.4), `7c61625`:** «Bygg»-raden peker på `main` `3996828` (3.2 og 3.3), forbeholdene om at 3.3 ikke er klar er fjernet, kjent punkt 5 (Esc) og A10 oppdatert. Skjemaet nevner at kontrast og reflow for 3.3-delene ikke er forhåndsmålt. Kommentar postet, Carmen satt til ny kontroll. Carmen tester del A, Sebastian NVDA (T1) og Oda funnlogg (T3).
- **Forhåndskontroll av del B** (automatisk, Playwright i Chromium på `main` `3996828`, ikke en del av testen og ikke lagt i repoet): tilgjengelighetstreet stemmer med forventningene for B1, B4–B8, B12–B14, B16–B20. Ikke bekreftet: «Leser filen …» i B1 (for kort til å fanges). Små avvik mellom skjemaet og appen: cellene leses med markør, seksjonsmenyen er knapper og `aria-current` kommer først ved rulling, kunngjøringen i B13 har «·», h1 er «Resultat for Kontorstol Basic».
- **Oppgavebeskrivelse til Sebastian** (NVDA, del B) postet på #58 med oppsett, bygg, filer, de ni obligatoriske punktene, tillegg og forhåndskontrollen. Frist 4. desember. Jeg har ikke fylt inn noen resultater.
- **Sjekk av 3.5 (#59):** ingen formell review ennå (Carmen og Oda er satt som reviewere). Carmen har kjørt brukerreisen på `main` i Chromium og Firefox og godkjenner dokumentet når tre rettelser er gjort: (1) nullstillingen sier «Hva det blir i 3.3 er ikke avgjort», men 3.3 er flettet og Esc virker fra hele siden, (2) avsnitt 10 har utdaterte og delvis motstridende punkter om D1, D5, G1 og K2, (3) avsnitt 1 bør vise til beslutningstabellen i #60 i stedet for en egen tom tabell. Ønske: «hjulene kommer for sent» / «kommer først i uke 2» som godkjent eksempel for A, og «Uenighet noteres …» står to ganger. Spørsmål: hvem lager brukertestbygget (branch `brukertest`, adresse, sjekksum, SM-1/SM-2)?
- Rettelsene på #59 er ikke gjort ennå.

### Åpne punkter
- Rette #59 (de tre rettelsene, eksempel for A, dobbel «Uenighet noteres …»).
- Hvem lager `brukertest`-branchen og den faste adressen? B4, B6 og B11 trenger navn innen 3. desember.
- #58: Sebastian må ha Vercel-adressen eller commiten testen kjøres på. Del A (Carmen) og B (Sebastian) må gjøres manuelt og logges av Oda innen 4. desember.
- Oda har ikke skrevet «ja» til K2/V1, V2, V7 og V10 skriftlig i #60.
- #62 (Odas T1) venter på Sebastians manuelle kontroll, #61 på Iduns svar på T1–T8.
