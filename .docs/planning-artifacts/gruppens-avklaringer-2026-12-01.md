---
title: Det gruppen må avklare (Epic 3, 1. desember 2026)
status: venter på svar
created: 2026-12-01
---

# Det gruppen må avklare

Samlet liste over det som venter på en avgjørelse fra gruppen, med et forslag på hver. Bakgrunnen er at Story 3.2–3.5 står klare eller halvklare, men ikke kan flettes eller testes før dette er avgjort. Planen (sprint change proposal 30.11): Epic 3 bygges 2.–4.12, tastatur- og NVDA-testen er fredag 4.12, prøvetesten er lørdag 5.12, og brukertesten er 7.–10.12.

**To av tre holder.** Det er nok at to av de tre reviewerne godkjenner denne PR-en (Idun 1.12). Da regnes forslagene som er uten motsigelse som avgjort.

**Slik svarer dere:** skriv «ja» eller «endre til …» i kolonnen **Svar**, eller svar i en kommentar på denne PR-en med nummeret. Forslaget gjelder hvis ingen sier noe annet, men en avgjørelse er først tatt når den står i tabellen med dato og hvem som avgjorde den.

**Mest presserende (helst 2.12):** del 1 (D1, D5, G1), og K2 og V2 i del 2. De blokkerer flettingen av 3.2 (#56) og dermed 3.3 og testbygget.

## Del 1. Story 3.2, forklaringspanelet (PR #56). Blokkerer flettingen

Oda og Sebastian er bedt om å se på spec-en for 3.2. Carmen vil ha en felles avklaring før flettingen.

| # | Spørsmål | Forslag | Hvorfor det må avgjøres | Svar (dato, hvem) |
|---|---|---|---|---|
| D1 | Skal `prefers-reduced-motion` gjøre forklaringspanelet til et ark, eller bare fjerne animasjonen? | Bare fjerne animasjonen (EXPERIENCE.md og DESIGN.md). `epics.md` (Story 3.2) sier «et vindu smalere enn 900 px **eller** `prefers-reduced-motion`» gir ark, og må rettes. | Dokumentene motsier hverandre. Koden følger EXPERIENCE.md og DESIGN.md | |
| D5 | Grensen for arket: 900 px (DESIGN.md) eller 1200 px (Carmens beslutning 30.11)? | 1200 px. Panelet (340 px) og tabellens faste venstrekolonner (450 px) får ikke plass sammen med ukekolonnene mellom 900 og cirka 1300 px. DESIGN.md oppdateres | Koden bruker 1200 px, DESIGN.md sier 900 | |
| G1 | En henvisning i panelet til en del som filteret «Vis bare kritiske deler» skjuler: ren tekst («(skjult av filteret)») eller slå av filteret? | Ren tekst. Filteret er av når siden åpnes, og brukertesten bruker ikke filteret. Panelet endrer ikke avkrysningsboksen | Koden gjør ren tekst foreløpig | |

## Del 2. Story 3.3, hopp rett til forklaringen (spec i PR #57)

Spec-en er gjennomgått av Carmen (1.12), og Sebastian og Oda har ikke sett den. Koden er bygget lokalt og pushes etter #56.

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| K2 / V1 | Hvilken celle lander hoppet fra kritiske deler på når delen også har «Ledetid overskrider horisont» (for eksempel 300-005 i testeksempel 02 og 300-022 i 04)? | **Avgjort av Idun 1.12 (alternativ A med B), etter Odas observasjon her:** hoppet lander på delens første eksepsjon **som har en celle**, og bare på delens felt når delen kun har eksepsjoner som gjelder hele delen (Stolfot). Lander hoppet i delens felt, fjernes en gammel valgt celle i samme del, så det ikke står to markeringer. Ledetid vises i panelet som «har også 1 annen eksepsjon». Bygget og testet lokalt, og står i spec-en (#57). Krever at to av tre godkjenner | |
| V2 | Skal «! N forfalt» i bestillingsforslagene lande på samme sted? | **Avgjort av Idun 1.12:** ja, samme regel som K2/V1. For 300-022 er det Bestilling forsinket i Nettobehov, altså eksepsjonen med det forfalte (Sebastians ønske i #44) | |
| V3 | Hvilke mål får linjen «Hjul har N eksepsjoner … → Vis»? | Bare celler (Carmen) | |
| V4 | Hva heter hver «Vis»-knapp? | Format som markørene, med setningen fra 2.4 i det tilgjengelige navnet, så to Mottak forsinket i samme uke får ulike navn | |
| V5 | Hva gjør «Vis» for «hele delen»? | Flytter målet til delens felt | |
| V6 | Hvor står «Gå til forklaringen»? | I DOM-en rett etter tabellen (EXPERIENCE.md), visuelt øverst til venstre over tabellen ved fokus (DESIGN.md), rullet fri av kjøringslinjen og arket | |
| V7 | Hvor virker Esc? | Fra hele resultatsiden mens panelet er åpent. Fokus går tilbake til cellen fra tabell, panel og lenke, og blir på en kontroll utenfor (Carmen). Dette endrer 3.2-regelen om at Esc bare virker i tabellen og panelet | |
| V8 | Hopp når panelet allerede er åpent? | Målet byttes, og panelet blir stående | |
| V9 | Hvem godkjenner ordlyden i linjen? | Gruppen, og prøvetesten 5.12 kan endre den | |
| V10 | Hva lyses opp når hoppet lander? | **Avgjort av Idun 1.12:** hele den kritiske delen (alle cellene og radnavnene) lyses opp i 1,6 sekunder, og med redusert bevegelse står de lyse uten animasjon. I dag lyste bare delens felt og radnavnene | |

## Del 3. Story 3.4, tastatur- og NVDA-test (PR #58)

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| T1 | Hvem tester med **NVDA**, på Windows, og i hvilken nettleser? | Helst den samme nettleseren som i brukertesten (Chrome eller Edge). NVDA fungerer i Chrome og Firefox | |
| T2 | Hvem tester med **bare tastatur**? | En annen enn den som tester med NVDA, hvis mulig | |
| T3 | Hvem fører funnloggen og konklusjonen? | Den som tester med NVDA | |
| T4 | Hva gjør vi hvis 3.3 ikke er klar 4.12? | Teste 3.2 da, føre stegene som krever 3.3 som «ikke testet», og ta dem før prøvetesten 5.12 (Carmen) | |
| T5 | Hvilket bygg testes på? | En pushet commit eller Vercel-adresse som har 3.2, og 3.3 når det er flettet. Forhåndsmålingene er gjort på `2a6af55` (#56) | |

## Del 4. Story 3.5, brukertesten (PR #59). Frist innen fredag 4.12 (PRD §9 nr. 4)

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| B1 | Introduksjonen til brukertesten (PRD §9 nr. 4) | Sebastians tekst, tilpasset 22.11 (avsnitt 4 i `brukertest-resultat.md`) | |
| B2 | Oppgavelappene og svarene | Som i avsnitt 5. Svarene er fra `testeksempel-01-fasit.xlsx` | |
| B3 | Rubrikken for oppgave 2 (hva som er galt, og hva Kari bør gjøre) | Som i avsnitt 6 | |
| B4 | Hvem gjør **prøvetesten** 5.12? PRD §8.1 sier et gruppemedlem. Sebastian foreslår en person utenfor gruppen | Følg PRD-en (et gruppemedlem). Velger dere en utenfor gruppen, må PRD §8.1 rettes | |
| B5 | Hvem vurderer oppgave 2 (to gruppemedlemmer, hver for seg)? | To som ikke var testleder | |
| B6 | Hvem er testleder, og hvem tar tiden og skriver notater? | | |
| B7 | **Opptak eller ikke?** Dokumentet for 3.5 og EXPERIENCE.md › Brukertest foreslår opptak av skjerm og lyd. Carmen foreslår ingen opptak: det er enklere for personvernet, og vurderingen kan gjøres fra svarene notatføreren skriver ned ordrett. Det som velges, må stå likt i begge dokumentene | Ingen opptak (Carmen). Notatføreren skriver svaret ordrett og veien. Velger dere opptak, trengs skriftlig samtykke, og opptaket slettes etter vurderingen. Velges ingen opptak, rettes EXPERIENCE.md › Brukertest (samtykke og opptak) tilsvarende | |
| B8 | Hvem lager branchen `brukertest` og den faste Vercel-adressen, og når? | Når 3.1–3.4 er flettet, helst før prøvetesten 5.12 så den gjøres på det samme bygget. Branchen frosses 7.–10.12 | |
| B9 | Rubrikken for oppgave 2: må **begge** deler av A («for sent ute» og «mangler hjul i uke 1») med, eller er én nok? (Carmen) | Én av dem er nok, uten at testpersonen sier noe feil, og både A og B må være dekket for at oppgaven er løst. Eksempler på godkjente og ikke godkjente svar står i avsnitt 6 i `brukertest-resultat.md` | |
| B10 | Skal D1, D5, G1 og K2 være krav før prøvetesten 5.12? (Carmen) | Nei. Ingen av dem ligger på oppgaveveien. De må likevel avgjøres før #56 kan flettes | |
| B11 | Hvem gjør forhåndsprøven av forklaringspanelet på 1–2 personer (akseptkriterium 2 i Story 3.5), og når? | Før prøvetesten 5.12, på bygget som har 3.2 og 3.3. Funnene rettes før prøvetesten | |

## Del 5. Annet

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| A1 | Virtualiseringen i Resultat (PR #54, flettet 30.11): linjen i kap. 12 i `arkitektur.md` står uten «Godkjent av gruppen …», og ulempen er ikke godtatt: over 100 deler (og over 200 forslag) finner nettleserens søk (Ctrl+F), utskrift og skjermleserens lesemodus bare det som er tegnet | Godta ulempen for v1 (brukertesten rammes ikke) og skriv «Godkjent av gruppen …» inn i linjen. Ulempen bør også stå i rapporten | |
| A2 | Skal målescriptene for kontrast og reflow (brukt som forhåndsmåling i 3.4) bli faste tester? | Ja, hvis det er tid etter 5.12. Ikke nødvendig for innleveringen | |
