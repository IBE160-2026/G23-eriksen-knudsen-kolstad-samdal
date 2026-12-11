# Spec for Story 3.1: Sebastians andre runde (PR #53)

## 2026-11-30 kl. 23:59 — Idun-Samdal

### Oppgave
Se på SebbaMRs andre gjennomgang av spec-en for Story 3.1 (utkast-PR #53) og rette den.

### Resultat
- Sebastian bekreftet punkt 1–7 fra første runde (regnestykket for Gassfjær uke 3 stemmer med cellen). Han fant ett nytt problem, som kom fra hans eget forslag: «men det trengs ingen ny bestilling» stemmer bare når nettobehovet i uka er 0. Testeksempel 04 har tre uker der det er feil (300-026 Låseskive uke 1 og 2, 300-028 Hodestøtte uke 4). «Under sikkerhetslageret på 0» blir også feil når SS er 0.
- Rettet i spec-en: siste ledd i teksten avhenger av tallene («ingen ny bestilling» når nettobehovet er 0, ellers «og det trengs likevel en bestilling på N»), og «under 0» står når SS er 0. De tre ukene er med i testen for ordlyden.
- Småting rettet: steget for nettobehov i mottaksuka deles opp («(0 + 100 regnet med fra uke 3) + 0 − 20 = 80»), testen leter etter «står i uke» og «regnet med fra», `tabellforklaring` brukes for alle tre tilfellene med forfalt (med «Se eksepsjonen.» etter), og datoene i endringsloggen er 30.11.
- Svar lagt på PR-en. Han har ikke godkjent ennå, og står som reviewer.
- **Feil som jeg gjorde og rettet:** jeg hadde datert loggene 950, 951 og 952 (og tre rader i spec-ens endringslogg) med 2026-12-01, fordi jeg regnet at klokka hadde passert midnatt. Det er 30.11. Filnavn, overskrifter og lenker i `issues.md` er rettet, og loggene har nå kl. 23:10, 23:30 og 23:50.

### Åpne punkter
- Sebastian må godkjenne spec-en etter denne runden. Carmen og Oda har godkjent tidligere versjoner.
- Når spec-en er godkjent: bygg `forklarCelle` og `forklarRad` med testene på `story/3.1-forklaringstekster`, og eksporter `tabellforklaring` fra `nb.ts`.
