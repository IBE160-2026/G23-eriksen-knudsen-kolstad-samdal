---
title: 'COSI - MRP: brukertestpakken'
status: forslag, til godkjenning i gruppen innen 4.12
created: '2026-11-30'
updated: '2026-11-30'
language: nb
author: Sebastian (med Claude Code)
---

# Brukertestpakken

Alt testlederen trenger til brukertesten (PRD SM-3 og §8.1). Innholdet bygger på EXPERIENCE.md › Brukertest og fasiten for testeksempel 01. **Alt er forslag** til gruppen har godkjent introduksjonen og oppgavene (PRD §9 nr. 4) innen fredag 4.12. Etter prøvetesten lørdag 5.12 låses introduksjonen og oppgavelappene (EXPERIENCE.md › Brukertest).

## Filene

| Fil | Hva | Skrives ut |
|---|---|---|
| [introduksjon.md](introduksjon.md) | Testlederens manus: oppsett, introduksjonen ordrett, regler under oppgavene og avslutning | 1 per testleder |
| [oppgavelapper.md](oppgavelapper.md) | De tre oppgavene, én lapp per oppgave, uten fasit | 1 sett per testperson |
| [vurderingsskjema.md](vurderingsskjema.md) | Notatskjema per testperson, fasit og rubrikken for oppgave 2 | 1 skjema per testperson. Fasiten ligger hos testlederen, ikke på testmaskinen |
| [samtykkeskjema.md](samtykkeskjema.md) | Samtykke til deltakelse og opptak | 2 per testperson (ett til testpersonen, ett til testlederen) |
| [brukertest-resultat.md](brukertest-resultat.md) | Resultatet: testbygg, prøvetest, resultat per testperson og oppgave, funn og endringer (PRD §8.1) | Nei. Fylles ut i repoet |

## Plan

| Når | Hva | Hvem |
|---|---|---|
| 1.–3.12 | Gruppen leser pakken og kommenterer i PR-en | Alle |
| Fr 4.12 | Introduksjonen, oppgavelappene og rubrikken godkjent (PRD §9 nr. 4). Avgjort hvem som gjør prøvetesten (EXPERIENCE.md, spørsmål 2) | Gruppen |
| Fr 4.12 | Hver testleder har avtalt tid med sine 1–2 testpersoner | Alle |
| Lø 5.12 | Brukertestbygget klart, og prøvetesten gjort med full prosedyre og tidtaking (Story 3.5). Resultatet føres i `brukertest-resultat.md` | Etter fordeling |
| Lø–sø 5.–6.12 | Rettelser etter prøvetesten. Introduksjonen og lappene låses | Gruppen |
| 7.–10.12 | Brukertest med 4–8 testpersoner på den frosne adressen | Alle |
| 11.12 | Rubrikken for oppgave 2 vurdert av to gruppemedlemmer hver for seg | To etter fordeling |
| 11.–14.12 | Rettelser, `brukertest-resultat.md` ferdig og opptakene slettet | Gruppen |

## Sjekkliste for testlederen

- [ ] Samtykkeskjemaet er signert før opptaket starter.
- [ ] Testmaskinen er satt opp som i introduksjon.md › Før testpersonen kommer.
- [ ] Oppgavelappene, vurderingsskjemaet og en stoppeklokke (mobil) ligger klare. Fasiten ligger med forsiden ned hos testlederen.
- [ ] Etter testen: vurderingsskjemaet er ført inn i `brukertest-resultat.md` med kode (T1, T2 …), ikke navn.
- [ ] Opptaket er slettet når vurderingen er ferdig, og senest 15.12.

## Personvern

- Navn og signerte samtykkeskjemaer står bare på papir hos testlederen. De legges aldri i repoet, Teams eller chatten.
- I repoet heter testpersonene T1–T8. Bakgrunnen føres i grove kategorier, så ingen kan kjennes igjen.
- Opptak lagres bare lokalt på testlederens maskin. Ikke i en mappe som synkroniseres (OneDrive, Teams, GitHub).

## Åpne punkter

1. **Introduksjonen og oppgavene** (PRD §9 nr. 4) må godkjennes av gruppen innen 4.12.
2. **Hvem gjør prøvetesten:** et gruppemedlem, som PRD §8.1 sier, eller en person utenfor gruppen (EXPERIENCE.md, spørsmål 2). Velger gruppen en person utenfor, rettes §8.1.
3. **Opptak med lyd:** stemme og skjermopptak av en person kan være personopplysninger. Spør faglærer om opptaket krever melding til Sikt for et studentprosjekt. Krever det melding, er alternativet å droppe opptaket og la testlederen skrive svarene ordrett. Da vurderes rubrikken for oppgave 2 ut fra notatene.
4. **Uenighet om rubrikken:** forslaget er at et tredje gruppemedlem avgjør når de to vurdererne er uenige (vurderingsskjema.md).
5. **Spørsmålene etter oppgavene** (introduksjon.md › Etter oppgavene) er nye og ikke med i EXPERIENCE.md. De teller ikke i SM-3, og gruppen kan stryke dem.
