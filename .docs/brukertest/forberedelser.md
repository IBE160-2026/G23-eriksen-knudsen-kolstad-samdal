---
title: 'COSI - MRP: forberedelser til brukertesten'
status: forslag, til godkjenning i gruppen innen 4.12
created: '2026-11-30'
updated: '2026-11-30'
language: nb
author: Sebastian (med Claude Code)
---

# Forberedelser til brukertesten

Stegene arrangørene følger, så hver test gjennomføres likt (PRD §8.1). Det blir ikke tatt opp film eller lyd. Testlederen noterer svarene på papir.

## Før testuka (gruppen)

1. **Godkjenn** introduksjonen ([introduksjon.md](introduksjon.md)) og oppgavene ([oppgavelapper.md](oppgavelapper.md)) innen fredag 4.12.
2. **Fordel oppgavene:**
   - Hver av oss finner 1–2 testpersoner, 4–8 til sammen, med ulik bakgrunn (innkjøp eller produksjonsplanlegging, Excel, fag).
   - Hvem gjør prøvetesten.
   - Hvilke to vurderer svarene på oppgave 2.
3. **Avtal tid** med testpersonene 7.–10.12, cirka 20 minutter hver. Si at det er appen som testes, ikke dem.
4. **Testbygget** er klart (Story 3.5): én fast adresse som ikke endres i testuka. SM-1 og SM-2 for testeksempel 01 er sjekket på akkurat den adressen.
5. **Prøvetest** lørdag 5.12 med alle stegene under. Rett det som ikke fungerte. Introduksjonen og oppgavene endres ikke etterpå.

## Før hver test (testlederen)

1. **Skriv ut:**
   - introduksjonen (1 ark)
   - oppgavelapp 1, 2 og 3
   - vurderingsskjemaet
   - fasiten, på et eget ark som testpersonen ikke ser
2. **Last ned testeksempel 01** fra appen i et *vanlig* vindu, og legg `testeksempel-01.xlsx` på skrivebordet. Ingen andre filer der, og ikke fasiten.
3. **Nettleser:** Chrome eller Edge, den samme for alle. Maksimert vindu og 100 % zoom.
4. **Åpne et nytt privat vindu** med den faste adressen, men klikk ikke videre. Testpersonen skal se introduksjonssiden i appen først. Lukk det private vinduet fra forrige test helt.
5. **Ha klart:** stoppeklokke (mobil) og penn.

## Når testpersonen kommer

1. **Si kort hva som skjer:** tre korte oppgaver, cirka 20 minutter. Ingenting tas opp, og navnet står ikke på svarene. Spør om det er greit.
2. **Gi testpersonen introduksjonen.** Testpersonen leser den selv. Spør testpersonen om «kritisk del» eller «eksepsjon», svar: «Det får du se i appen.»
3. **Testpersonen laster opp** testeksempel 01 selv. Det tas ikke tid på opplastingen. Stopper testpersonen på introduksjonssiden eller startsiden, kan du si: «Last opp filen fra skrivebordet.»
4. **Sjekk uten å si noe:** kjøringslinjen viser «Kontorstol Basic (100-002)» og «Horisont: 10 uker», det står ingen statusmelding, og «Endringer» vises ikke i seksjonsmenyen (da er ingen tidligere kjøring lagret). Stemmer det ikke, start på nytt i et nytt privat vindu, og noter det.

## Under oppgavene

For hver av de tre oppgavene:

1. **Nullstill:** lukk forklaringspanelet (Esc), sett ukefilteret til «Alle uker», slå av «Vis bare kritiske deler» og rull til toppen. Det gjøres likt for alle og er ikke hjelp.
2. **Legg lappen** foran testpersonen. Den ligger der hele oppgaven.
3. **Testpersonen leser lappen høyt.** Da starter du klokka.
4. **Stopp klokka** når testpersonen sier at svaret er funnet og begynner å si det.
5. **Ved 3:00** er oppgaven feilet. Si: «Takk, da går vi videre.»
6. **Noter** svaret ordrett, tiden og hvor testpersonen lette (vurderingsskjemaet).

Du får bare si «Hva ser du etter nå?» og «Fortsett slik du ville gjort selv.» Alt annet er hjelp og noteres, også å peke eller nikke. Si «Takk» etter hver oppgave, ikke om svaret er riktig. Tekniske problemer kan du løse. Stopp da klokka.

## Etter oppgavene

1. Spør gjerne, men det teller ikke: «Var det noe som var vanskelig å forstå?» og «Var det et ord du stoppet ved?»
2. Nå kan du forklare appen og svare på spørsmål.
3. Noter bakgrunnen i grove trekk i vurderingsskjemaet.
4. Lukk det private vinduet.
5. Før svarene inn i [brukertest-resultat.md](brukertest-resultat.md) samme dag, med kode (T1, T2 …), ikke navn.
