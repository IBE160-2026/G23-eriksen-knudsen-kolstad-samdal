# Gjennomganger og fletting 11.–12.12

## 2026-12-12 kl. 14:57 — Idun-Samdal

### Oppgave
Gå gjennom PR-ene fram mot leveringen 15.12, godkjenne og flette der Idun ba om det, finne ut hva som gjenstår for appen og hva som venter på Iduns svar, og rydde i egne branches. Økten gikk over 11.–12.12.

### Plan
- Se over hver PR (beskrivelse, diff, sjekker), og kontrollere påstander mot `main` der det var mulig.
- Godkjenne, kommentere og flette bare når Idun ba om det.
- Sammenligne Iduns branches med `main` og PR-historikken.

### Resultat
- **Flettet av Idun:**
  - #110 (README, lange stier på Windows). GitHub tillater ikke å godkjenne egen PR, så den ble flettet uten godkjenning.
  - #114 (sprint change proposal etter brukertesten). Godkjent av Idun og flettet som squash (`b4cfa8d`) mens Odas «Changes requested» fortsatt sto. Regelen om ett døgn i AD-18 var ikke oppfylt. Sebastian godkjente revisjonen i etterkant.
  - #118 (ny): spec-filen for Story 1.8 lå bare på `story/1.8-kontroll-stykkliste`. `status` satt til `done`. Flettet (`54d39e6`), godkjent av Carmen i etterkant. Hennes anbefaling om å krysse av oppgavene er ikke tatt, etter Iduns valg.
- **Godkjent av Idun, forfatteren bedt om å flette:** #115, #116, #117, #119, #121 og #122.
- **Kontroller:**
  - #116: bare celle I15 i fremdriftsplanen var endret.
  - #119: antall løste, tider og medianer regnet på nytt fra radene T1–T7, og feiltypene sammenlignet med notatene. Godkjenningen kom før Carmen la inn gruppebeslutningene.
  - #121 og #122: ingen e-postadresser, passord eller nøkler i de nye linjene. Loggene er ikke lest i sin helhet.
- **Beslutningene i #114:** Idun har svart på 2, 3, 4, 5 og 7 (issuecomment-7637617141): enig med de andre, T4 endres til F2, ingen ny test før innleveringen. Idun godtar at T2 oppgave 2 regnes som løst fordi tre mener det, men står på at den er feilet. Idun har også sagt ja til fordelingen i beslutning 1.
- **Branches:** Alle Iduns PR-er var flettet. `main` er flettet inn i `Idun/Branch` flere ganger (lokalt, ikke pushet).
- **Refleksjon:** et utkast om læring og utvikling ble gitt i chatten. Det er ikke lagret i repoet, og malen `.docs/refleksjon/refleksjonsrapport.docx` er uendret.
- Ingen kode er endret av Idun i økten, og ingen tester er kjørt.

### Åpne punkter
- Se på #119 på nytt når Carmen har løst konflikten og ført inn rad 3 og 4, siden godkjenningen ikke dekker de siste endringene.
- README-testen (noen utenfor gruppen) og rapporten hadde ingen ansvarlig da Idun sist sjekket #114.
- Utkastet til refleksjon må føres inn i refleksjonsrapporten hvis gruppen vil bruke det.
- Iduns sesjonslogger etter #106 må inn på `main` før fristen 15.12 kl. 15.

## 2026-12-12 kl. 15:15 — Idun-Samdal

### Oppgave
Få alle egne logger inn på `main`.

### Plan
- Sammenligne loggmappen mot alle brancher og commit-datoene.
- Skrive logger for dagene som manglet, og flette dem til `main` i en egen PR.

### Resultat
- Det manglet logger for 6., 7., 8., 9. og 10.12. De er skrevet i ettertid (903–899) og merket slik. Loggen for 11.–12.12 fikk nummer 898 for å beholde rekkefølgen.

### Åpne punkter
Ingen.

## 2026-12-12 kl. 17:09 — Idun-Samdal

### Oppgave
Se på #119 på nytt, siden den tidligere godkjenningen ikke dekket gruppebeslutningene og rad 3 og 4, og godkjenne den.

### Plan
- Sammenligne endringene siden forrige godkjenning med kommentarene i #114 og #120 og med koden.

### Resultat
- Endringene (tre dokumenter) stemmer med det gruppen har svart, med hjelpeteksten i `nb.ts`, CSS-en og Odas godkjenninger i #120. Konflikten er løst, og sjekkene var grønne. Ingen tester er kjørt.
- #119 er godkjent på `939334d`, og Carmen er bedt om å flette (issuecomment-7655264796).
- To småting er nevnt i kommentaren uten å hindre fletting: proposal-en sier at forslag 3 ikke er flettet til `main`, og ved T4 står «F1 (satt av testlederen)» rett over avsnittet om endringen til F2.
- Punktet om å se på #119 på nytt er lukket.

### Åpne punkter
Ingen nye.

## 2026-12-12 kl. 23:46 — Idun-Samdal

### Oppgave
Sjekke om Sebastians logger ligger i `main`, sjekke PR #124 (Carmens logger 11.–12.12) og godkjenne den.

### Plan
- Sammenligne `.logs/sebastian/` i `main` med grenene.
- Kontrollere omfang, lenker og opptellingen av åpne punkter i #124.

### Resultat
- Sebastian: det meste ligger i `main`, men ni logger fra 13.–23.11 gjør ikke det (967, 968 og 970–975 på `Sebastian/logger-og-impeccable`, 976 på `Idun/Branch`). Sebastian lukket selv #23 den 4.12. Ingenting er flyttet.
- #124 endrer bare `.logs/carmen-kolstad/`, har ingen konflikter, 178 relative lenker virker, og ingen gamle punkter er slettet. Begrunnelsen for hvert lukket punkt er ikke kontrollert.
- #124 er godkjent på `7e543be` fra Iduns konto. Den er ikke flettet.
- Oda og Carmen venter på Iduns syn før forutsetning 3 og T3 a i #125 rettes (Carmens forslag: issuecomment-7660503982). Det hører til det åpne punktet om «F11: ja/nei».

### Åpne punkter
- Spørre Sebastian om de ni loggene skal inn i `main`.
- README: lenke til `sprint-change-proposal-2026-12-11.md` og status for SM-6 (Carmens forslag i #124).
- Ansvarlig for selve innleveringen 15.12 kl. 15:00 er ikke satt.

## 2026-12-13 kl. 00:06 — Idun-Samdal

### Oppgave
Sjekke PR #125 (Odas retro for Epic 3) og svare på F11-spørsmålet om 150 % zoom.

### Plan
- Se hva som er endret etter Carmens forslag, og legge inn Iduns syn som kommentar.

### Resultat
- #125 var uendret (`8f86d13`), med Carmens «Request changes».
- Lagt inn fra Iduns konto: støtte til Carmens ordlyd for forutsetning 2, 3 og T3 a (issuecomment-7661679677). Carmens målinger er ikke gjentatt.
- «F11: ja/nei» er ikke svart på ennå. Det åpne punktet står.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 00:07 — Idun-Samdal

### Oppgave
Få Iduns logger inn i `main`.

### Plan
- Egen gren fra `main` med bare `.logs/idun-samdal/`, PR og squash.

### Resultat
- Flettet i #132 (`618d8df`). Denne seksjonen går inn i en egen, liten PR rett etter.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 00:15 — Idun-Samdal

### Oppgave
Sjekke #125 etter Odas rettelser og svare på F11.

### Plan
- Gå gjennom de nye commitene og legge inn Iduns svar.

### Resultat
- Commitene `ed4d7b5`, `4af4d9d` og `b68db97` endrer bare retroen. Forutsetning 3 og T3 a har Carmens ordlyd, og småpunktene om overskriften, konklusjonen om 3.4 og videre arbeid er tatt med.
- «F11: ja» lagt inn fra Iduns konto (https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/125#issuecomment-7661818906). Det åpne punktet er lukket.
- Zoomkontrollen i Edge ble ikke gjort.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 00:16 — Idun-Samdal

### Oppgave
Få Iduns logger inn i `main`.

### Plan
- Egen gren fra `main` med bare `.logs/idun-samdal/`, PR og squash.

### Resultat
- Denne seksjonen, «F11: ja»-loggen og det lukkede punktet i `issues.md` går inn i samme PR.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 13:52 — Idun-Samdal

### Oppgave
Sjekke PR #137 (Sebastians forslag til T3 i retroen for Epic 4, og T4 og T5 i retroen for Epic 1) og godkjenne den.

### Plan
- Lese diffen og kjøre tester, lint og typesjekk på grenen i et midlertidig worktree.

### Resultat
- Bare dokumenter og én ny test i `tests/app/kjoring.test.ts`. 1627 av 1627 tester, lint og `tsc -b` var grønne på `6621e40`. E2e er ikke kjørt.
- #137 er godkjent fra Iduns konto med teksten «Ja til alle tre». Den er ikke flettet, og skal ikke flettes før Carmen og Oda også har svart ja.
- Sebastian har åpnet #138, som tar README-punktene etter #125.

### Åpne punkter
- Svare Sebastian på #138 (om Idun har begynt på README-oppgavene) og se over den.

## 2026-12-13 kl. 13:55 — Idun-Samdal

### Oppgave
Sjekke PR #138 (Sebastians README-punkter etter #125) og svare Sebastian.

### Plan
- Lese diffen og kontrollere påstandene mot #125, PRD-en og issues-listene.

### Resultat
- Påstandene om F11 og lenkene stemmer, og det er ingen konflikter mot `main` eller #137.
- README sier at SM-6 «prøves 14. desember», uten at noen er satt til å teste med en person utenfor gruppen.
- Kommentert fra Iduns konto (https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/138#issuecomment-7672574674): Idun har ikke begynt, og setningen bør ut. #138 er ikke godkjent.

### Åpne punkter
- Se over #138 igjen når setningen om SM-6 er rettet.

## 2026-12-13 kl. 14:25 — Idun-Samdal

### Oppgave
Sjekke #138 på nytt og godkjenne den.

### Plan
- Kontrollere hva Sebastian har endret siden forrige gjennomgang.

### Resultat
- `7200043` fjerner setningen om at SM-6 prøves 14.12. Ingenting annet er endret.
- #138 er godkjent fra Iduns konto. Den er ikke flettet.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 14:30 — Idun-Samdal

### Oppgave
Få Iduns logger inn i `main`.

### Plan
- Egen gren fra `main` med bare `.logs/idun-samdal/`, PR og squash.

### Resultat
- Denne seksjonen, loggene om #137 og #138 og endringene i `issues.md` går inn i samme PR.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 14:33 — Idun-Samdal

### Oppgave
Sjekke PR #135 (to Windows-problemer under «Kom i gang») og godkjenne den.

### Plan
- Lese diffen og kontrollere påstandene mot repoet.

### Resultat
- Bare `README.md` er endret. Testfiler, knappenavn og lengste filsti stemmer, og det er ingen konflikter mot `main`. Stegene er ikke fulgt, og Windows-feilene er ikke gjenskapt.
- #135 er godkjent fra Iduns konto. Den er ikke flettet, og bør inn i `main` før README-testen 14.12.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 14:34 — Idun-Samdal

### Oppgave
Få Iduns logger inn i `main`.

### Plan
- Egen gren fra `main` med bare `.logs/idun-samdal/`, PR og squash.

### Resultat
- Denne seksjonen og loggen om #135 går inn i samme PR.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 14:46 — Idun-Samdal

### Oppgave
Sjekke PR #136 (arket «Veien videre» i Excel-malen), kjøre e2e og godkjenne den.

### Plan
- Sammenligne regnearkene del for del og kjøre tester, lint, bygg og e2e i et midlertidig worktree.

### Resultat
- I 56 regneark er bare «Veien videre» og `styles.xml` endret. V-F07 er skadet med vilje.
- På `5d89e81`: `npm test` 1626/1626, lint og bygg grønne, `test:e2e` 434/434.
- #136 er godkjent fra Iduns konto. Den er ikke flettet. Arket er ikke sett over i Excel.
- Et mislykket testforsøk lastet ned pakken `tsc@2.0.4` til npm-mellomlageret. Prosjektet er ikke endret.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 14:47 — Idun-Samdal

### Oppgave
Få Iduns logger inn i `main`.

### Plan
- Egen gren fra `main` med bare `.logs/idun-samdal/`, PR og squash.

### Resultat
- Denne seksjonen og loggen om #136 går inn i samme PR.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 18:46 — Idun-Samdal

### Oppgave
Finne Iduns prompter i prosjektet og legge de tre største, med svarene, i et Word-dokument.

### Plan
- Lese samtaleloggene lokalt og rangere promptene etter hvor mye arbeid de satte i gang.

### Resultat
- Laget `.docs/refleksjon/tre-storste-prompter.docx` (story 1.8, 2.7 og 2.9, med prompt og sluttsvar ordrett). Mappen er utracket, og dokumentet er ikke committet.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 20:47 — Idun-Samdal

### Oppgave
Få dokumentet med de tre største promptene i en form Idun kan åpne, og et utkast til 7.1 «Viktigste lærdommer» i refleksjonsrapporten.

### Plan
- Lage PDF-kopi av Word-dokumentet og åpne det i Word.
- Skrive 7.1 ut fra retrospektivene for Epic 1–4.

### Resultat
`.docs/refleksjon/tre-storste-prompter.pdf` er laget (ikke committet). Utkastet til 7.1 er gitt i samtalen og er ikke lagt inn i rapporten.

### Åpne punkter
Ingen nye (refleksjonsutkast inn i rapporten står allerede i issues.md).

## 2026-12-13 kl. 22:30 — Idun-Samdal

### Oppgave
Gjennomgå og godkjenne PR #143 (Carmens sesjonslogger 951–954 og 958).

### Plan
- Kontrollere omfang, konflikter, lenker, loggnummer, `issues.md` og påstandene om #135–#137.
- Godkjenne etter Iduns ja.

### Resultat
#143 er godkjent på `1afa498`. Bare `.logs/carmen-kolstad/` er endret, 228 relative lenker virker og ingen punkter er slettet. Begrunnelsen for hvert lukket punkt er ikke kontrollert. PR-en var ikke flettet ved godkjenningen. Ga også svar på 2.3 «Teknologi og verktøy» i rapporten, sjekket mot `package.json` (SheetJS, Web Worker, Node.js og oxlint manglet).

### Åpne punkter
Ingen nye. Ansvaret for rapporten og kravene til innleveringen av den står allerede i issues.md.

## 2026-12-14 kl. 16:50 — Idun-Samdal

### Oppgave
Se over de åpne punktene før innleveringen, lukke de som er løst og få loggene inn på `main`.

### Plan
- Kontrollere hvert åpne punkt mot `main` etter #143 og #144.
- Lukke de fem løste punktene og flette loggene med en egen PR.

### Resultat
Fem punkter er lukket i `issues.md`: retro og kjente begrensninger i README, README-status etter full test, lenken til endringsforslaget, Sebastians ni logger og ansvaret for innleveringen av repoet. #143 er flettet.

### Åpne punkter
Ingen nye. Fortsatt åpne: ansvarlig for rapporten og README-testen, refleksjonsutkastet inn i rapporten, NFR-5-målingen, kilder i «Videre arbeid» og rydding av lokale brancher.

## 2026-12-14 kl. 18:46 — Idun-Samdal

### Oppgave
Finne ut hvor promptene skal ligge ifølge sensorveiledningen, og lage et utkast til en promptfil.

### Plan
- Lese sensorveiledningen for del 1.
- Velge prompter fra Claude Code-historikken og kontrollere resultatene mot PR-er og filer på `main`.

### Resultat
Veiledningen for del 1 krever lagrede prompter i repoet, uten å si hvor. Laget `.docs/prompter.md` med ni av Iduns prompter og tomme avsnitt for Carmen, Sebastian og Oda. Fila er ikke committet. README er ikke endret.

### Åpne punkter
- `.docs/prompter.md` må leses gjennom, fylles ut av de andre, lenkes fra README og flettes til `main` før 15.12 kl. 15:00.

## 2026-12-14 kl. 18:49 — Idun-Samdal

### Oppgave
Få `.docs/prompter.md` inn på `main`, lagt opp slik at flere kan fylle ut sine deler.

### Plan
- Legge inn oppskrift og mal øverst, egen overskrift per person.
- Kontrollere lenkene og flette med en egen PR.

### Resultat
Fila er flettet til `main` uten review fra en annen i gruppen (AD-18). Alle relative lenker virker. README lenker ikke til fila ennå.

### Åpne punkter
- De andre må fylle ut sine deler, og README må lenke til fila (står allerede i issues.md).

## 2026-12-14 kl. 18:52 — Idun-Samdal

### Oppgave
Lenke til `.docs/prompter.md` fra README, og få den og loggene inn på `main`.

### Plan
- Legge et punkt under «Bruk av KI» i README.
- Flette README og loggene med én PR.

### Resultat
README lenker til `.docs/prompter.md`. Flettet sammen med loggene uten review fra en annen i gruppen.

### Åpne punkter
- Carmen, Sebastian og Oda må fylle ut sine deler i `.docs/prompter.md` før 15.12 kl. 15:00.

## 2026-12-14 kl. 19:08 — Idun-Samdal

### Oppgave
Gjennomgå og godkjenne PR #149 (Sebastians del av `.docs/prompter.md` og hans logger).

### Plan
- Kontrollere omfang, konflikter, lenker, commit- og PR-henvisninger og det som står om README-testen.
- Godkjenne etter Iduns ja.

### Resultat
#149 er godkjent på `a26a05a`. Det er ikke kontrollert at promptene er ordrett. PR-en var ikke flettet ved godkjenningen.

### Åpne punkter
Ingen nye. Carmens og Odas prompter mangler fortsatt (står i issues.md).

## 2026-12-14 kl. 19:21 — Idun-Samdal

### Oppgave
Gjennomgå og godkjenne PR #150 (Carmens del av `.docs/prompter.md` og logger).

### Plan
- Kontrollere omfang, konflikter, lenker, commit-henvisninger og `issues.md`.
- Kontrollere Iduns ni prompter mot historikken, siden Carmen ba om bekreftelse.

### Resultat
#150 er godkjent på `ac8f8f6`. Iduns ni prompter er ordrette mot prompthistorikken. Carmens prompter er ikke kontrollert mot historikken. #149 er flettet (`5897b26`).

### Åpne punkter
Ingen nye. Odas prompter mangler fortsatt (står i issues.md).

## 2026-12-14 kl. 19:39 — Idun-Samdal

### Oppgave
Gjennomgå og godkjenne PR #152 (Odas del av `.docs/prompter.md`).

### Plan
- Kontrollere omfang, fletting mot `main`, lenker, PR-er og commits det vises til.
- Godkjenne etter Iduns ja, med bekreftelse på det som står om Idun.

### Resultat
#152 er godkjent på `757b589`. Idun har bekreftet prompt 17 og 18. Odas prompter er ikke kontrollert mot historikken. #150 er flettet (`1ad3da6`). #151 (Carmens logg) er ikke sett på.

### Åpne punkter
Ingen nye. Alle fire delene i `.docs/prompter.md` er skrevet; Odas venter på fletting.

## 2026-12-14 kl. 22:14 — Idun-Samdal

### Oppgave
Få Iduns logger inn på `main`.

### Plan
- PR med bare `.logs/idun-samdal/`, squash-flettet.

### Resultat
Loggene fra godkjenningene av #149, #150 og #152 flettes til `main`.

### Åpne punkter
Ingen nye.
