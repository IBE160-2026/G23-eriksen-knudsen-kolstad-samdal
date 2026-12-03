# Prøvetest med en person utenfor gruppen

## 2026-12-03 kl. 19:00 — Odawol

### Oppgave
Oda meldte at den som gjør prøvetesten lørdag 5.12 blir en person utenfor gruppen. Beslutningen skulle føres inn i dokumentene, slik at åpent spørsmål 2 i EXPERIENCE.md lukkes. Deretter ba Oda om et forslag til introduksjon som gruppen kan godkjenne, og om et utkast til `.docs/brukertest/brukertest-resultat.md` (punkt fra plan-mot-prøvetesten).

### Plan
- Finne stedene som sier at et gruppemedlem gjør prøvetesten (PRD §8.1, EXPERIENCE.md, ordbanken).
- Endre dem, lukke spørsmål 2 i Åpne designbeslutninger og oppdatere påminnelsen om spørsmålene før prøvetesten.

### Resultat
- `prd.md` §8.1: prøvetest-punktet sier nå «en person utenfor gruppen», og at gruppen bestemte dette 3.12 slik Sebastian foreslo. `updated: 2026-12-03`.
- `EXPERIENCE.md`: punkt 2 under Brukertest er oppdatert, innledningen til Åpne designbeslutninger sier at bare spørsmål 1 gjenstår, og spørsmål 2 er strøket over og merket «Avgjort 3.12». `updated: 2026-12-03`.
- `ordbank.md`: definisjonen av Prøvetest sier nå «en person utenfor gruppen».
- Påminnelsen i Claude-minnet gjelder nå bare introduksjonen (spørsmål 1).
- Dokumentendringene er ikke committet. De ligger i arbeidskopien på `story/3.4-tilgjengelighetstest`.
- Laget et forslag til introduksjon (strammet inn fra Sebastians utkast) som doc for gruppen: «Forslag: introduksjon til brukertesten», https://claude.ai/artifact/Rzz4SC7WKa7ryMFsZLU2tX. Doc-en er privat til Oda deler den. Den ber om godkjenning innen 4.12, tar opp om 3-minuttersgrensen skal nevnes, og ber gruppen bekrefte at prøvetestpersonen ikke er testperson i brukertesten.
- Ny fil `.docs/brukertest/brukertest-resultat.md` (utkast, ikke committet): introduksjonen (forslaget, merket som ikke godkjent), tre oppgavelapper for utskrift, fasitsvar med kjente feilsvar, rubrikk A/B med eksempler, prosedyre i kortform, notatskjema per testperson (koder P0, T1–T8; svar ordrett, vei, tid, hjelp, utfall, feiltype), del for prøvetesten og endringer etter den, resultatoversikt for SM-3 og endringer etter brukertesten.
- Ordbanken: nye begreper Oppgavelapp, Rubrikk og Notatskjema.
- `epics.md` (Story 3.5, «hvem som gjør prøvetesten») er ikke endret, fordi den bare viser til at beslutningen må være tatt, og det er den nå.

### Åpne punkter
- Introduksjonen til brukertesten (PRD §9 nr. 4, EXPERIENCE.md spørsmål 1) må avgjøres av gruppen innen fredag 4.12. Forslaget ligger i doc-en over. Når det er godkjent, føres teksten inn i EXPERIENCE.md › Brukertest og PRD §9 nr. 4.
- Gruppen bør bekrefte at den som gjør prøvetesten ikke også er testperson i brukertesten 7.–10.12, fordi personen da har sett oppgavene. Dette er ikke skrevet inn som en regel.
- Eksemplene på godkjente og ikke godkjente svar i rubrikken (oppgave 2, kolonnene «Godkjent, for eksempel» og B «Ikke godkjent») er nye i brukertest-resultat.md og står ikke i EXPERIENCE.md. Gruppen bør godkjenne dem sammen med introduksjonen.
- Nullstillingen er motstridende: EXPERIENCE.md og epics.md sier at panelet lukkes med Esc, mens tilgjengelighetstesten (A20) sier Lukk-knappen, ikke Esc. brukertest-resultat.md sier bare «lukk forklaringspanelet». Gruppen må velge én måte før prøvetesten.
