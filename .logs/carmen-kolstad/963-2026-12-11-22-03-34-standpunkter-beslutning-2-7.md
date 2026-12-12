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

## 2026-12-11 kl. 22:48 — Carmen Kolstad

### Oppgave
Sammenligne svarene fra Sebastian (#114, kl. 22:37) og Oda (#114, kl. 21:57) med Carmens standpunkter. Sjekke svar fra Idun og status på #120. Ingen endringer på GitHub eller i prosjektdokumentasjonen.

### Plan
- Hente alle kommentarer i #114, #119 og #120 fra Oda og Idun etter kl. 20:00, og sammenligne svarene beslutning for beslutning.

### Resultat
Odas svar kom kl. 21:57, seks minutter før Carmens kommentar kl. 22:03. Det ble ikke fanget opp før nå (se rettelsen i [962](962-2026-12-11-22-13-23-intern-gjennomgang-pr120.md)). **Idun har ikke svart på 2, 3, 4, 5 og 7.** Ingenting er vedtatt.

| Beslutning | Sebastian | Oda | Carmen |
|---|---|---|---|
| 2 (B5 og B6) | De opprinnelige vurderingene står, og oppgave 2 vurderes ikke på nytt. B6 oppdateres til slik det faktisk ble gjort. Svakheten gjelder også ham (T3 og T4) | Samme. B5 forblir et forslag. Oppgave 2 skal beskrives som på grensen | Vurderingene står, og det dokumenteres som en begrensning. Åpen for en ekstra kontroll, holdt adskilt |
| 3, T4 | F2 (testleder, «ikke noe å legge til utover notatet»). Ber Carmen føre det inn i #119 | F2 | F2, hvis testlederen er enig |
| 3, T7 | F2, med mindre Oda så en ren lesefeil | Ikke svart (testleder for T7) | F2, med mindre Oda bekrefter F3 |
| 3, T2 | F1 | Ikke nevnt | F1 |
| 4 (ny test) | (a), og ny test som videre arbeid | (a). Åpen for (b) hvis det er testpersoner klare mandag | A, med C som videre arbeid. Åpen for B |
| 5 (reserveplan) | Ja, med Carmens presiseringer | Godkjent som den står (svarte før presiseringene) | B, med presiseringer |
| 7 (andre funn) | Enig med Carmen, «Kritiske deler» beholdes | Videre arbeid i `issues.md` og rapporten, ingen endringer | Hvert funn vurderes for seg, ingen endringer |

- **Enige:** På 2, 3 (T4 og T2), 4 og 7 er Sebastian, Oda og Carmen enige i alt vesentlig.
- **Ikke avklart:**
  - Idun, på alle fem.
  - Odas vurdering av T7.
  - Om Oda godtar presiseringene til reserveplanen.
  - Hvordan B6 oppdateres.
  - Hvem som skriver vurderingen av funnene i rapporten.
- **Ansvar:** Sebastian tar full testing på endelig `main` mandag. README-testen og rapporten har fortsatt ingen ansvarlig.
- **Carmens fremgangsmåte når beslutningene er avklart:** Den er ikke gjennomført, og ingenting er endret ennå.
  - T4 endres til F2 i resultattabellen og i oppsummeringen i #119, med en datert begrunnelse. Det opprinnelige testnotatet beholdes.
  - B6 i `gruppens-avklaringer-2026-12-01.md` får en datert merknad, og det opprinnelige vedtaket fra 4.12 skrives ikke om.
  - T7 forblir F2 inntil videre.
- **Ikke gjort:** #119, proposal-en og annen prosjektdokumentasjon er ikke endret. Oda har fortsatt ansvaret for gjennomgangen av #120.

### Åpne punkter
- Vente på Iduns standpunkter til beslutning 2, 3, 4, 5 og 7.
- Vente på Odas vurdering av T7 (F2 eller F3), og på om hun godtar presiseringene til reserveplanen.
- Når beslutningene er avklart: endre T4 til F2 i #119, med en datert begrunnelse, og legge en datert merknad til B6.

## 2026-12-11 kl. 23:55 — Carmen Kolstad

### Oppgave
Idun sa at ingenting venter på henne. Kontrollere det mot all kommentarhistorikk i #114 og #119 og mot gruppens beslutningsregler, og føre inn svaret hennes og hvilke beslutninger som er avklart.

### Plan
- Lese alle kommentarer, godkjenninger og gjennomganger fra Idun i #114 og #119.
- Søke etter regler for hvordan gruppen tar beslutninger, i dokumentene på `main`.

### Resultat
- **Idun svarte på 2, 3, 4, 5 og 7** i #114 kl. 23:49 (`issuecomment-7637617141`), etter kontrollen kl. 22:45. Det som sto kl. 22:48, stemte da, men er nå utdatert.
  - **2:** Enig. Hun står fortsatt på at T2 feilet oppgave 2, og ber om at uenigheten står i avsnitt 11.
  - **3:** T4 blir F2, T2 beholder F1, og T7 beholder F2 med mindre Oda bekrefter at det var en ren lesefeil. T4 føres inn i #119 med begrunnelse, dato og gruppebeslutning, uten at notatene skrives om.
  - **4:** (a).
  - **5:** Enig, med Carmens presiseringer.
  - **7:** Enig i Carmens forslag.
  - Hun bekreftet også at hun er reserve for gjennomgangen av #120.
- **Beslutningsregler:** Gruppen har ingen vedtatt regel om enstemmighet eller flertall.
  - Regelen fra 1.12 (`gruppens-avklaringer-2026-12-01.md`) sier: «En avgjørelse er tatt når de som skal godkjenne den, har sagt ja, og den står med dato».
  - Praksis: Oppgave 2 for T2 ble avgjort tre mot én 11.12. Idun godtok det, og uenigheten hennes er dokumentert.
- **Avklart av alle fire:**
  - Beslutning 1 og 6.
  - Beslutning 2: vurderingene står, ingen ny vurdering, B6 oppdateres, og det er en metodisk begrensning.
  - Beslutning 3: T4 blir F2.
  - Beslutning 4: (a).
  - Selve reserveplanen i beslutning 5.
  - Beslutning 7: ingen endringer, og funnene blir videre arbeid.
- **Avklart i praksis:** T2 forblir F1 (Oda tok bare opp T4). T7 forblir F2, slik testlederen førte den, og endres bare hvis Oda sier at det var en ren lesefeil.
- **Ikke bekreftet av alle:** Presiseringene til reserveplanen har tre av fire. Oda godkjente planen før presiseringene, og har ikke uttalt seg om dem.
- **Carmen venter ikke lenger på noe fra Idun.**

### Åpne punkter
- Odas vurdering av T7 (valgfri, F2 står uten svar) og om hun godtar presiseringene til reserveplanen.
- Innarbeide beslutningene i #119 (forberedes nå, og vises Carmen før commit).

## 2026-12-11 kl. 23:58 — Carmen Kolstad

### Oppgave
Føre gruppebeslutningene 2–5 og 7 fra 11.12 inn i #119, uten å endre proposal-en før #120 er flettet. Carmen godkjente endringene, commit, push og ny PR-beskrivelse. Ikke flett, og ikke be Idun om ny gjennomgang ennå.

### Plan
- Kartlegge hvilke dokumenter som berøres, og hva som overlapper med #120.
  - #120 rører ikke `brukertest-resultat.md` eller `gruppens-avklaringer-2026-12-01.md`.
  - Proposal-en vente, fordi #120 endrer statusen og rad 1 og 6.
- Vise endringene og diffen til Carmen, kontrollere og så committe.

### Resultat
- **Commit `da94320`** på `docs/brukertest-avsnitt-11`, pushet til #119. Den endrer to filer:
  - `brukertest-resultat.md`:
    - T4 på oppgave 3 viser «Feilet (F2, endret fra F1 11.12, se under)». Et nytt avsnitt, «Feiltypen endret til F2 (11. desember)», har begrunnelsen. Linjen «Feiltype på oppgave 3: F1 (satt av testlederen)» og notatet er uendret.
    - Oppsummeringen sier «F1 (T2) og F2 (T4 og T7)».
    - Nytt avsnitt om reserveplanen. Den vedtatte delen og presiseringene står for seg, og det står at Oda ikke har svart på presiseringene.
    - Iduns uenighet om T2 står.
    - B5 og B6 er avgjort, og det er en metodisk begrensning.
    - T7 beholder F2 inntil videre.
    - Ingen ny test.
    - Andre funn blir videre arbeid. Teksten sier bare det alle fire er enige om, ikke at hvert funn vurderes for seg.
  - `gruppens-avklaringer-2026-12-01.md`: «Merknad 11. desember» er lagt til B5 og B6. Vedtaket fra 4.12 er uendret.
- **Siste kontroll:**
  - Feiltypene i hele fila stemmer: oppgave 3 har F1 (T2), F2 (T4) og F2 (T7), og oppgave 2 har F2 (T7).
  - Ingen tall er endret.
  - Filene og #84, #109, #112, #114 og #119 finnes, og numrene på beslutningene stemmer med proposal-en.
  - `git diff --check` er rent.
- **PR-beskrivelsen i #119** er oppdatert med gruppebeslutningene, unntaket for feiltypen for T4, den nye fila, og at proposal-en oppdateres etter #120.
- **#119:** Tre Vercel-sjekker er grønne. Den er ikke flettet.
- **Ikke gjort:** Proposal-en er ikke endret. Idun er ikke bedt om ny gjennomgang.

### Åpne punkter
- Når #120 er flettet: oppdatere #119 fra `main`, løse konflikten i proposal-en, oppdatere tabellen over beslutninger og statusen, føre inn rad 3 og 4, og endre tiltakene til gjennomført. Be deretter Idun om én samlet ny gjennomgang.
