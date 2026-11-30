---
title: 'COSI - MRP: testlederens manus for brukertesten'
status: forslag, til godkjenning i gruppen innen 4.12 (PRD §9 nr. 4)
created: '2026-11-30'
updated: '2026-11-30'
language: nb
author: Sebastian (med Claude Code)
---

# Testlederens manus

Følg manuset likt for hver testperson, så resultatene kan sammenlignes (PRD §8.1). Prosedyren er hentet fra EXPERIENCE.md › Brukertest. Hele testen tar cirka 20 minutter.

## Før testpersonen kommer

1. **Adressen:** åpne den faste adressen for brukertestbygget (branchen `brukertest`, Story 3.5). Ikke produksjonsadressen.
2. **Nettleser:** Chrome eller Edge, den samme for alle testpersonene. Maksimert vindu og 100 % zoom.
3. **Privat vindu:** åpne et nytt privat vindu for hver testperson. Da finnes ingen lagret kjøring, og testpersonen ser introduksjonssiden først (FR-27). Lukk det private vinduet fra forrige testperson helt.
4. **Skrivebordet:** bare `testeksempel-01.xlsx` ligger der. Det er den samme filen som appen deler ut. Fasiten skal ikke ligge på testmaskinen.
5. **Opptak:** start ikke opptaket før samtykkeskjemaet er signert.
6. **Papir:** oppgavelapp 1–3 med forsiden ned, vurderingsskjemaet og stoppeklokke. Fasiten ligger hos deg, utenfor synsfeltet til testpersonen.

## Når testpersonen kommer

1. Gi testpersonen samtykkeskjemaet. Vent til det er lest og signert.
2. Start opptaket av skjerm og lyd.
3. Les introduksjonen under.

## Introduksjonen (les ordrett)

Cirka 1 minutt. Ikke forklar «kritisk del» eller «eksepsjon», heller ikke hvis testpersonen spør. Svar da: «Det får du se i appen.»

> Takk for at du vil hjelpe oss. Tenk deg at du er Kari. Hun er innkjøper i en liten møbelfabrikk, og hver morgen må hun finne ut hva som skal bestilles. Hun bruker COSI - MRP til dette: Hun laster opp en Excel-fil med stykklisten, lageret og behovene, og appen regner ut bestillingsplanen.
>
> Det er appen vi tester, ikke deg. Du kan klikke på det du vil vite mer om. Si gjerne høyt hva du tenker og ser etter mens du jobber. Jeg kan ikke hjelpe deg med selve oppgavene, bare hvis noe teknisk slutter å virke.
>
> Først laster du opp filen testeksempel 01, som ligger på skrivebordet. Deretter får du tre korte oppgaver, én om gangen.

## Opplasting

Testpersonen laster selv opp testeksempel 01. Opplastingen tas ikke tid på. Stopper testpersonen på introduksjonssiden eller startsiden, kan du si: «Last opp filen fra skrivebordet.» Det regnes ikke som hjelp.

**Kontroll før oppgave 1.** Sjekk uten å si noe:

- Kjøringslinjen viser «Kontorstol Basic (100-002)» og «Horisont: 10 uker».
- Det står ingen statusmelding i kjøringslinjen.
- Endringer vises ikke i seksjonsmenyen.

Stemmer ikke dette, er oppsettet feil. Start på nytt i et nytt privat vindu, og noter det som avvik.

## Under oppgavene

**For hver oppgave:**

1. **Nullstill** (gjøres likt for alle og er ikke hjelp): lukk forklaringspanelet med Esc, sett ukefilteret til «Alle uker», slå av «Vis bare kritiske deler» og rull til toppen av resultatet.
2. Legg lappen foran testpersonen. Den ligger synlig hele oppgaven.
3. Be testpersonen lese lappen høyt.
4. **Start klokka** når testpersonen har lest lappen høyt.
5. **Stopp klokka** når testpersonen sier at svaret er funnet og begynner å si det.
6. **Ved 3:00** er oppgaven feilet. Si: «Takk, da går vi videre.» Noter det testpersonen ser på akkurat da.
7. Skriv svaret ordrett, veien og tiden i vurderingsskjemaet.

**Du får bare si:**

- «Hva ser du etter nå?»
- «Fortsett slik du ville gjort selv.»

Alt annet regnes som hjelp og noteres i vurderingsskjemaet. Det gjelder også å peke, nikke, si «nesten» eller svare på spørsmål om ord i appen. Tekniske problemer (appen henger, filen åpnes ikke) kan du løse. Stopp da klokka og noter det.

**Ikke si om svaret er riktig.** Si «Takk» etter hver oppgave, uansett svar.

## Etter oppgavene

Forslag. Svarene teller ikke i SM-3, men brukes når gruppen vurderer endringer i tekst og layout.

1. «Var det noe i appen som var vanskelig å forstå?»
2. «Var det et ord eller en tekst du stoppet ved?»

Stopp opptaket. Nå kan du svare på spørsmål og forklare appen, men ikke før.

## Avslutning

- Takk testpersonen.
- Noter testpersonens bakgrunn i vurderingsskjemaet med kategoriene der.
- Lukk det private vinduet.
- Før vurderingsskjemaet inn i `brukertest-resultat.md` samme dag, med kode (T1, T2 …), ikke navn.
