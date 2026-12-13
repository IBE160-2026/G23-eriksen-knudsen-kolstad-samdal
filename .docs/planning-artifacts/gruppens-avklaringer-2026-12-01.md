---
title: Det gruppen må avklare (Epic 3, 1. desember 2026)
status: D1, D5, G1, K2/V1, V2, V7 og V10 er avgjort, navnene mangler
created: 2026-12-01
updated: 2026-12-11
---

# Det gruppen må avklare

Samlet liste over det som venter på en avgjørelse fra gruppen, med et forslag på hver. Story 3.2–3.5 står klare eller halvklare, men kan ikke flettes eller testes før dette er avgjort. Planen (sprint change proposal 30. november): Epic 3 bygges 2.–4. desember, tastatur- og NVDA-testen er fredag 4. desember, prøvetesten er lørdag 5. desember, og brukertesten er 7.–10. desember.

## Regelen (Carmen, 1. desember)

**En avgjørelse er tatt når de som skal godkjenne den, har sagt ja, og den står med dato i svarkolonnen.** Ingenting er avgjort fordi ingen har sagt noe, og et forslag er et forslag til det står som avgjort.

- **D1, D5 og G1** krever Carmen, Idun og Oda (avtalt i gruppen).
- For de andre punktene er det de reviewerne som er satt på den tilhørende PR-en (#57, #58 og #59) som godkjenner.
- Idun fører svarene inn i tabellen og skriver dato og hvem som har svart.

**Slik svarer dere:** skriv «ja» eller «endre til …» med nummeret i en kommentar på denne PR-en, eller rett i tabellen.

## Frister (forslag fra Carmen)

| Hva | Frist |
|---|---|
| ~~D1, D5, G1 (del 1) og K2/V1, V2, V7 og V10 (del 2)~~ avgjort 1. desember | ~~2. desember~~ |
| Navn på testere, testleder og forhåndsprøve (T1–T3, ~~B4~~, B6, B11) | **3. desember** |
| Resten av del 4 (brukertesten, PRD §9 nr. 4) | **4. desember** |

## Del 1. Story 3.2, forklaringspanelet (PR #56). Blokkerer flettingen

Godkjennes av Carmen, Idun og Oda. Etter fletting rettes `epics.md` (D1), DESIGN.md (D5) og ordbanken i en egen PR, så en implementering som er gjennomgått og godkjent, ikke endres. *Merknad 12.12: gjort i #125 (T1 i retroen for Epic 3), også i EXPERIENCE.md.*

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| D1 | Skal `prefers-reduced-motion` gjøre forklaringspanelet til et ark, eller bare fjerne animasjonen? | Bare fjerne animasjonen (EXPERIENCE.md og DESIGN.md). `epics.md` (Story 3.2) sier «et vindu smalere enn 900 px **eller** `prefers-reduced-motion`» gir ark, og rettes etter fletting | **Avgjort 1. desember:** Carmen, Idun og Oda har sagt ja i #56. Oda støttet alle tre 1. desember kl. 20:47 |
| D5 | Grensen for arket: 900 px (DESIGN.md) eller 1200 px (Carmens beslutning 30. november)? | 1200 px. Panelet (340 px) og tabellens faste venstrekolonner (450 px) får ikke plass sammen med ukekolonnene mellom 900 og cirka 1300 px. DESIGN.md rettes etter fletting | **Avgjort 1. desember:** Carmen, Idun og Oda har sagt ja i #56. Oda støttet alle tre 1. desember kl. 20:47 |
| G1 | En henvisning i panelet til en del som filteret «Vis bare kritiske deler» skjuler: ren tekst («(skjult av filteret)») eller slå av filteret? | Ren tekst. Filteret er av når siden åpnes, og brukertesten bruker ikke filteret. Panelet endrer ikke avkrysningsboksen | **Avgjort 1. desember:** Carmen, Idun og Oda har sagt ja i #56. Oda støttet alle tre 1. desember kl. 20:47 |

## Del 2. Story 3.3, hopp rett til forklaringen (spec i PR #57)

Carmen har gjennomgått spec-en. Koden er bygget og testet lokalt, og pushes etter #56.

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| K2 / V1 | Hvilken celle lander hoppet fra kritiske deler på når delen også har «Ledetid overskrider horisont» (for eksempel 300-005 i testeksempel 02 og 300-022 i 04)? | **Avgjort (forslag fra Idun, bygget og testet lokalt), etter Odas observasjon her:** hoppet lander på delens første eksepsjon **som har en celle**, og bare på delens felt når delen kun har eksepsjoner som gjelder hele delen (Stolfot). Lander hoppet i delens felt, fjernes en gammel valgt celle i samme del, så det ikke står to markeringer. Ledetid vises i panelet som «har også 1 annen eksepsjon». **Endrer oppførsel fra Story 2.10** (hvor hoppet lander og markeringen), og kantfargen på linjen i kritiske deler følger samme regel (i dag `eksepsjoner[0]`, altså lilla for 300-022) | **Avgjort 1. desember:** Carmen, Idun og Oda har sagt ja (meldt av Idun, 1. desember) |
| V2 | Skal «! N forfalt» i bestillingsforslagene lande på samme sted? | **Avgjort (forslag fra Idun, bygget og testet lokalt):** ja, samme regel som K2/V1. For 300-022 er det Bestilling forsinket i Nettobehov, altså eksepsjonen med det forfalte (Sebastians ønske i #44) | **Avgjort 1. desember:** Carmen, Idun og Oda har sagt ja (meldt av Idun, 1. desember) |
| V3 | Hvilke mål får linjen «Hjul har N eksepsjoner … → Vis»? | Bare celler (Carmen) | Carmen: ja (1. desember) |
| V4 | Hva heter hver «Vis»-knapp? | Format som markørene, med setningen fra 2.4 i det tilgjengelige navnet, så to Mottak forsinket i samme uke får ulike navn | Carmen: ja (1. desember) |
| V5 | Hva gjør «Vis» for «hele delen»? | Flytter målet til delens felt | Carmen: ja (1. desember) |
| V6 | Hvor står «Gå til forklaringen»? | I DOM-en rett etter tabellen (EXPERIENCE.md), visuelt øverst til venstre over tabellen ved fokus (DESIGN.md), rullet fri av kjøringslinjen og arket | Carmen: ja (1. desember) |
| V7 | Hvor virker Esc? | Fra hele resultatsiden mens panelet er åpent. Fokus går tilbake til cellen fra tabell, panel og lenke, og blir på en kontroll utenfor (Carmen). Dette endrer 3.2-regelen om at Esc bare virker i tabellen og panelet | **Avgjort 1. desember:** Carmen, Idun og Oda har sagt ja (meldt av Idun, 1. desember) |
| V8 | Hopp når panelet allerede er åpent? | Målet byttes, og panelet blir stående | Carmen: ja (1. desember) |
| V9 | Hvem godkjenner ordlyden i linjen? | Gruppen, og prøvetesten 5. desember kan endre den | Carmen: ja (1. desember) |
| V10 | Hva lyses opp når hoppet lander? | **Avgjort (forslag fra Idun, bygget og testet lokalt):** hele den kritiske delen (alle cellene og radnavnene) lyses opp i 1,6 sekunder, og med redusert bevegelse står de lyse uten animasjon. I dag lyste bare delens felt og radnavnene. Endrer markeringen fra 2.10 | **Avgjort 1. desember:** Carmen, Idun og Oda har sagt ja (meldt av Idun, 1. desember) |

## Del 3. Story 3.4, tastatur- og NVDA-test (PR #58)

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| T1 | Hvem tester med **NVDA**, på Windows, og i hvilken nettleser? | Helst den samme nettleseren som i brukertesten (Chrome eller Edge). NVDA fungerer i Chrome, Firefox og Edge | **Sebastian** tester med NVDA (Idun 1. desember). Nettleser: avklares med Sebastian |
| T2 | Hvem tester med **bare tastatur**? | En annen enn den som tester med NVDA, hvis mulig | **Carmen** tester del A (Idun 1. desember) |
| T3 | Hvem fører funnloggen og konklusjonen? | Den som tester med NVDA | **Oda** fører funnloggen og konklusjonen (Idun 1. desember) |
| T4 | Hva gjør vi hvis 3.3 ikke er klar 4. desember? | Teste 3.2 da, føre stegene som krever 3.3 som «ikke testet», og ta dem før prøvetesten 5. desember (Carmen) | Carmen: ja (1. desember) |
| T5 | Hvilket bygg testes på? | En pushet commit eller Vercel-adresse som har 3.2, og 3.3 når det er flettet. Forhåndsmålingene er gjort på `2a6af55` (#56) | Carmen: ja (1. desember) |

## Del 4. Story 3.5, brukertesten (PR #59). Frist 4. desember (PRD §9 nr. 4)

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| B1 | Introduksjonen til brukertesten (PRD §9 nr. 4) | Sebastians tekst, tilpasset 22. november. Strammet inn 3. desember (avsnitt 4 i `brukertest-resultat.md`) | Carmen: ja til Sebastians tekst (1. desember). **Avgjort 3.–4. desember:** Sebastian, Idun og Oda har godkjent den strammede teksten. Grensen på 3 minutter nevnes ikke (meldt av Oda, 3. og 4. desember) |
| B2 | Oppgavelappene og svarene | Som i avsnitt 5. Svarene er fra `testeksempel-01-fasit.xlsx` | Carmen: ja (1. desember). Oda: ja (4. desember). **Avgjort 4. desember:** Idun og Sebastian har også godkjent (#81) |
| B3 | Rubrikken for oppgave 2 (hva som er galt, og hva Kari bør gjøre) | Som i avsnitt 6 | Carmen: ja (1. desember). Oda: ja (4. desember). **Avgjort 4. desember:** Idun og Sebastian har også godkjent (#81) |
| B4 | Hvem gjør **prøvetesten** 5. desember? PRD §8.1 sier et gruppemedlem. Sebastian foreslår en person utenfor gruppen | Følg PRD-en (et gruppemedlem). Velger dere en utenfor gruppen, må PRD §8.1 rettes | **Avgjort 3. desember:** en person utenfor gruppen, slik Sebastian foreslo. PRD §8.1, EXPERIENCE.md og ordbanken er rettet (meldt av Oda, 3. desember) **Inntil videre (Oda, 4. desember):** det er åpnet for at samme person som gjør prøvetesten, også kan gjøre brukertesten. Det betyr ikke at det blir slik, bare at det er mulig. Gruppen er uenig om hvordan prøvetesten skal gjøres, og er presset på tid og hvem som er tilgjengelig, så dette kan bli endret. Iduns forslag 4. desember om at P0 ikke er med i brukertesten, er derfor ikke en fast regel. **Forslaget i avsnitt 10 i `brukertest-resultat.md`** (testlederen sier ikke til P0 om svarene var riktige, og P0 merkes «gjorde prøvetesten 5.12» i avsnitt 11) **er godtatt av Idun (#77) og Sebastian (til Oda på Teams), 4. desember.** Carmen har ikke svart |
| B5 | Hvem vurderer oppgave 2 (to gruppemedlemmer, hver for seg)? | To som ikke var testleder | Carmen: ja (1. desember). **Merknad 11. desember:** B5 ble ikke vedtatt. I brukertesten 7.–10. desember var testlederen en av de to som vurderte oppgave 2 i alle seks testene. Hele gruppen besluttet at vurderingene står, og at det beskrives som en metodisk begrensning (beslutning 2 i `sprint-change-proposal-2026-12-11.md`, #114, og avsnitt 11 i `brukertest-resultat.md`) |
| B6 | Hvem er testleder, og hvem tar tiden og skriver notater? | | **Testleder avgjort 4. desember:** Sebastian (avgjort på Teams, meldt av Oda). **Tidtaking og notater avgjort 4. desember:** Sebastian tar tiden og skriver notatene i prøvetesten, og skriver ut lappene fra avsnitt 5 i `brukertest-resultat.md` (avgjort av Oda, #86). Sebastian kan ikke være en av de to som vurderer oppgave 2 (B5). **Merknad 11. desember:** Vedtaket over gjaldt prøvetesten og er ikke endret. I brukertesten 7.–10. desember var Idun testleder for T1 og T2, Sebastian for T3 og T4, og Oda for T5 og T7, og testlederen var en av de to som vurderte oppgave 2. Hele gruppen besluttet at vurderingene står (beslutning 2 i `sprint-change-proposal-2026-12-11.md`, #114) |
| B7 | **Opptak eller ikke?** | Ingen opptak (Carmen). Samtykke til å delta (muntlig holder) og til anonymiserte notater. Notatføreren skriver svaret ordrett og veien. `brukertest-resultat.md` avsnitt 8 og EXPERIENCE.md › Brukertest (linje 371) er rettet likt i #59 | **Avgjort 4. desember:** ingen opptak (Carmen: ja 1. desember, Idun 4. desember). Samtykketeksten står i avsnitt 8 i `brukertest-resultat.md` |
| B8 | Hvem lager branchen `brukertest` og den faste Vercel-adressen, og når? | Når **3.2, 3.3 og eventuelle rettelser fra 3.4 er flettet** (ikke «3.1–3.4»: 3.4 er et testdokument og stopper ikke bygget), helst før prøvetesten 5. desember. Branchen frosses 7.–10. desember | Carmen: ja (1. desember) |
| B9 | Rubrikken for oppgave 2: må **begge** deler av A («for sent ute» og «mangler hjul i uke 1») med, eller er én nok? | Én av dem er nok, uten at testpersonen sier noe feil, og både A og B må være dekket for at oppgaven er løst. Eksempler står i avsnitt 6 | Carmen: ja (1. desember). Oda: ja (4. desember). **Avgjort 4. desember:** Idun og Sebastian har også godkjent (#81) |
| B10 | Skal D1, D5, G1 og K2 være krav før prøvetesten 5. desember? | Nei. Ingen av dem ligger på oppgaveveien. De må likevel avgjøres før #56 kan flettes | Carmen: ja (1. desember) |
| B11 | Hvem gjør forhåndsprøven av forklaringspanelet på 1–2 personer (akseptkriterium 2 i Story 3.5), og når? | Før prøvetesten 5. desember, på bygget som har 3.2 og 3.3. Funnene rettes før prøvetesten | **Gjort 4. desember:** Oda gjorde forhåndsprøven på `37d2d7e` (avsnitt 9 i `brukertest-resultat.md`). Hun er gruppemedlem og kjenner svarene. Funn 1 (cirka 2 linjer av meldingen for Hjul må rulles fram) er ført i issue #87 som «bør rettes», med Sebastian som ansvarlig, og rettes etter prøvetesten. Carmen godtok #87 som registrering (#85) |

## Del 5. Annet

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| A1 | ~~Linjen i kap. 12 om virtualiseringen mangler «Godkjent av gruppen»~~ | **Løst, og forslaget mitt var feil.** Kap. 12 på `main` har «Godkjent av gruppen (Oda, Idun, Carmen og Sebastian) i PR #54 30.11.2026», og ulempen er godtatt for både tabellen og listen. #54 ble flettet 1. desember, ikke 30. november. Datoen kan rettes i en senere dokument-PR | Carmen: løst (1. desember) |
| A2 | Skal målescriptene for kontrast og reflow (brukt som forhåndsmåling i 3.4) bli faste tester? | Ja, etter 5. desember. Ikke nødvendig for innleveringen | Carmen: ja, etter 5. desember (1. desember) |
