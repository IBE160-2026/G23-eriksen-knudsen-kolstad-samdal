---
title: Det gruppen må avklare (Epic 3, 1. desember 2026)
status: D1, D5 og G1 er avgjort, K2/V1, V2 og V10 og navnene mangler
created: 2026-12-01
updated: 2026-12-01 (kveld)
---

# Det gruppen må avklare

Samlet liste over det som venter på en avgjørelse fra gruppen, med et forslag på hver. Story 3.2–3.5 står klare eller halvklare, men kan ikke flettes eller testes før dette er avgjort. Planen (sprint change proposal 30.11): Epic 3 bygges 2.–4.12, tastatur- og NVDA-testen er fredag 4.12, prøvetesten er lørdag 5.12, og brukertesten er 7.–10.12.

## Regelen (Carmen, 1.12)

**En avgjørelse er tatt når de som skal godkjenne den, har sagt ja, og den står med dato i svarkolonnen.** Ingenting er avgjort fordi ingen har sagt noe, og et forslag er et forslag til det står som avgjort.

- **D1, D5 og G1** krever Carmen, Idun og Oda (avtalt i gruppen).
- For de andre punktene er det de reviewerne som er satt på den tilhørende PR-en (#57, #58 og #59) som godkjenner.
- Idun fører svarene inn i tabellen og skriver dato og hvem som har svart.

**Slik svarer dere:** skriv «ja» eller «endre til …» med nummeret i en kommentar på denne PR-en, eller rett i tabellen.

## Frister (forslag fra Carmen)

| Hva | Frist |
|---|---|
| ~~D1, D5, G1 (del 1)~~ avgjort 1.12, og K2/V1, V2 og V10 (del 2) | **2.12** |
| Navn på testere, testleder og forhåndsprøve (T1–T3, B4, B6, B11) | **3.12** |
| Resten av del 4 (brukertesten, PRD §9 nr. 4) | **4.12** |

## Del 1. Story 3.2, forklaringspanelet (PR #56). Blokkerer flettingen

Godkjennes av Carmen, Idun og Oda. Etter fletting rettes `epics.md` (D1), DESIGN.md (D5) og ordbanken i en egen PR, så en implementering som er gjennomgått og godkjent, ikke endres.

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| D1 | Skal `prefers-reduced-motion` gjøre forklaringspanelet til et ark, eller bare fjerne animasjonen? | Bare fjerne animasjonen (EXPERIENCE.md og DESIGN.md). `epics.md` (Story 3.2) sier «et vindu smalere enn 900 px **eller** `prefers-reduced-motion`» gir ark, og rettes etter fletting | **Avgjort 1.12:** Carmen, Idun og Oda har sagt ja i #56. Oda støttet alle tre 1.12 kl. 20:47 |
| D5 | Grensen for arket: 900 px (DESIGN.md) eller 1200 px (Carmens beslutning 30.11)? | 1200 px. Panelet (340 px) og tabellens faste venstrekolonner (450 px) får ikke plass sammen med ukekolonnene mellom 900 og cirka 1300 px. DESIGN.md rettes etter fletting | **Avgjort 1.12:** Carmen, Idun og Oda har sagt ja i #56. Oda støttet alle tre 1.12 kl. 20:47 |
| G1 | En henvisning i panelet til en del som filteret «Vis bare kritiske deler» skjuler: ren tekst («(skjult av filteret)») eller slå av filteret? | Ren tekst. Filteret er av når siden åpnes, og brukertesten bruker ikke filteret. Panelet endrer ikke avkrysningsboksen | **Avgjort 1.12:** Carmen, Idun og Oda har sagt ja i #56. Oda støttet alle tre 1.12 kl. 20:47 |

## Del 2. Story 3.3, hopp rett til forklaringen (spec i PR #57)

Carmen har gjennomgått spec-en. Koden er bygget og testet lokalt, og pushes etter #56.

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| K2 / V1 | Hvilken celle lander hoppet fra kritiske deler på når delen også har «Ledetid overskrider horisont» (for eksempel 300-005 i testeksempel 02 og 300-022 i 04)? | **Forslag (Idun, bygget og testet lokalt), etter Odas observasjon her:** hoppet lander på delens første eksepsjon **som har en celle**, og bare på delens felt når delen kun har eksepsjoner som gjelder hele delen (Stolfot). Lander hoppet i delens felt, fjernes en gammel valgt celle i samme del, så det ikke står to markeringer. Ledetid vises i panelet som «har også 1 annen eksepsjon». **Endrer oppførsel fra Story 2.10** (hvor hoppet lander og markeringen), og kantfargen på linjen i kritiske deler følger samme regel (i dag `eksepsjoner[0]`, altså lilla for 300-022) | Carmen: ja (1.12). Oda: mangler. Sebastian: mangler |
| V2 | Skal «! N forfalt» i bestillingsforslagene lande på samme sted? | **Forslag (Idun, bygget og testet lokalt):** ja, samme regel som K2/V1. For 300-022 er det Bestilling forsinket i Nettobehov, altså eksepsjonen med det forfalte (Sebastians ønske i #44) | Carmen: ja (1.12). Oda: mangler. Sebastian: mangler |
| V3 | Hvilke mål får linjen «Hjul har N eksepsjoner … → Vis»? | Bare celler (Carmen) | Carmen: ja (1.12) |
| V4 | Hva heter hver «Vis»-knapp? | Format som markørene, med setningen fra 2.4 i det tilgjengelige navnet, så to Mottak forsinket i samme uke får ulike navn | Carmen: ja (1.12) |
| V5 | Hva gjør «Vis» for «hele delen»? | Flytter målet til delens felt | Carmen: ja (1.12) |
| V6 | Hvor står «Gå til forklaringen»? | I DOM-en rett etter tabellen (EXPERIENCE.md), visuelt øverst til venstre over tabellen ved fokus (DESIGN.md), rullet fri av kjøringslinjen og arket | Carmen: ja (1.12) |
| V7 | Hvor virker Esc? | Fra hele resultatsiden mens panelet er åpent. Fokus går tilbake til cellen fra tabell, panel og lenke, og blir på en kontroll utenfor (Carmen). Dette endrer 3.2-regelen om at Esc bare virker i tabellen og panelet | Carmen: ja (1.12) |
| V8 | Hopp når panelet allerede er åpent? | Målet byttes, og panelet blir stående | Carmen: ja (1.12) |
| V9 | Hvem godkjenner ordlyden i linjen? | Gruppen, og prøvetesten 5.12 kan endre den | Carmen: ja (1.12) |
| V10 | Hva lyses opp når hoppet lander? | **Forslag (Idun, bygget og testet lokalt):** hele den kritiske delen (alle cellene og radnavnene) lyses opp i 1,6 sekunder, og med redusert bevegelse står de lyse uten animasjon. I dag lyste bare delens felt og radnavnene. Endrer markeringen fra 2.10 | Carmen: ja (1.12). Oda: mangler. Sebastian: mangler |

## Del 3. Story 3.4, tastatur- og NVDA-test (PR #58)

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| T1 | Hvem tester med **NVDA**, på Windows, og i hvilken nettleser? | Helst den samme nettleseren som i brukertesten (Chrome eller Edge). NVDA fungerer i Chrome, Firefox og Edge | **Trenger navn innen 3.12** |
| T2 | Hvem tester med **bare tastatur**? | En annen enn den som tester med NVDA, hvis mulig | **Trenger navn innen 3.12** |
| T3 | Hvem fører funnloggen og konklusjonen? | Den som tester med NVDA | **Trenger navn innen 3.12** |
| T4 | Hva gjør vi hvis 3.3 ikke er klar 4.12? | Teste 3.2 da, føre stegene som krever 3.3 som «ikke testet», og ta dem før prøvetesten 5.12 (Carmen) | Carmen: ja (1.12) |
| T5 | Hvilket bygg testes på? | En pushet commit eller Vercel-adresse som har 3.2, og 3.3 når det er flettet. Forhåndsmålingene er gjort på `2a6af55` (#56) | Carmen: ja (1.12) |

## Del 4. Story 3.5, brukertesten (PR #59). Frist 4.12 (PRD §9 nr. 4)

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| B1 | Introduksjonen til brukertesten (PRD §9 nr. 4) | Sebastians tekst, tilpasset 22.11 (avsnitt 4 i `brukertest-resultat.md`) | Carmen: ja (1.12) |
| B2 | Oppgavelappene og svarene | Som i avsnitt 5. Svarene er fra `testeksempel-01-fasit.xlsx` | Carmen: ja (1.12) |
| B3 | Rubrikken for oppgave 2 (hva som er galt, og hva Kari bør gjøre) | Som i avsnitt 6 | Carmen: ja (1.12) |
| B4 | Hvem gjør **prøvetesten** 5.12? PRD §8.1 sier et gruppemedlem. Sebastian foreslår en person utenfor gruppen | Følg PRD-en (et gruppemedlem). Velger dere en utenfor gruppen, må PRD §8.1 rettes | **Trenger navn innen 3.12** |
| B5 | Hvem vurderer oppgave 2 (to gruppemedlemmer, hver for seg)? | To som ikke var testleder | Carmen: ja (1.12) |
| B6 | Hvem er testleder, og hvem tar tiden og skriver notater? | | **Trenger navn innen 3.12** |
| B7 | **Opptak eller ikke?** | Ingen opptak (Carmen). Samtykke til å delta (muntlig holder) og til anonymiserte notater. Notatføreren skriver svaret ordrett og veien. `brukertest-resultat.md` avsnitt 8 og EXPERIENCE.md › Brukertest (linje 371) er rettet likt i #59 | Carmen: ja (1.12) |
| B8 | Hvem lager branchen `brukertest` og den faste Vercel-adressen, og når? | Når **3.2, 3.3 og eventuelle rettelser fra 3.4 er flettet** (ikke «3.1–3.4»: 3.4 er et testdokument og stopper ikke bygget), helst før prøvetesten 5.12. Branchen frosses 7.–10.12 | Carmen: ja (1.12) |
| B9 | Rubrikken for oppgave 2: må **begge** deler av A («for sent ute» og «mangler hjul i uke 1») med, eller er én nok? | Én av dem er nok, uten at testpersonen sier noe feil, og både A og B må være dekket for at oppgaven er løst. Eksempler står i avsnitt 6 | Carmen: ja (1.12) |
| B10 | Skal D1, D5, G1 og K2 være krav før prøvetesten 5.12? | Nei. Ingen av dem ligger på oppgaveveien. De må likevel avgjøres før #56 kan flettes | Carmen: ja (1.12) |
| B11 | Hvem gjør forhåndsprøven av forklaringspanelet på 1–2 personer (akseptkriterium 2 i Story 3.5), og når? | Før prøvetesten 5.12, på bygget som har 3.2 og 3.3. Funnene rettes før prøvetesten | **Trenger navn innen 3.12** |

## Del 5. Annet

| # | Spørsmål | Forslag | Svar (dato, hvem) |
|---|---|---|---|
| A1 | ~~Linjen i kap. 12 om virtualiseringen mangler «Godkjent av gruppen»~~ | **Løst, og forslaget mitt var feil.** Kap. 12 på `main` har «Godkjent av gruppen (Oda, Idun, Carmen og Sebastian) i PR #54 30.11.2026», og ulempen er godtatt for både tabellen og listen. #54 ble flettet 1.12, ikke 30.11. Datoen kan rettes i en senere dokument-PR | Carmen: løst (1.12) |
| A2 | Skal målescriptene for kontrast og reflow (brukt som forhåndsmåling i 3.4) bli faste tester? | Ja, etter 5.12. Ikke nødvendig for innleveringen | Carmen: ja, etter 5.12 (1.12) |
