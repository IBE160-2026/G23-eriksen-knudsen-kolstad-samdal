# Spec for Story 3.1 etter Odas kommentar (PR #53)

## 2026-11-30 kl. 23:30 — Idun-Samdal

### Oppgave
Se på Odas kommentar på utkast-PR #53 (spec for Story 3.1) og rette spec-en.

### Resultat
- Oda støtter V1–V6 og sier at spec-en er godkjent fra henne når fem punkter er rettet. Alle er rettet og pushet:
  1. «Rad X» står bare for fremskyndede mottak, siden `Utregning` bare har `excelRad` i `fremskyndedeMottak`.
  2. Funksjonen leser `del.utregning` for alle uker (et fremskyndet mottak i ukene t+1 til u − 1 står bare i uke t sin `Utregning`), og ikke bare `utregning[uke − 1]`.
  3. `henvisning: null` for disponibel beholdning, siden den ikke er en rad i tabellen.
  4. Steget for forventet lagerbeholdning står med ord, inkludert leddet «fremskyndede mottak som ikke er kommet», også når det er 0.
  5. Signaturen bruker `Forklaringsrad` begge steder.
- Linjetallet i V1 er rettet: `nb.ts` er 888 linjer, ikke over 1000 (min feil).
- Oda skrev at `epics.md` ikke kaller det «Epic 6». Det gjør den (`## Epic 6: Kari planlegger med fast partistørrelse`, linje 1731 på `main`), så navnet er beholdt, og det er sagt i svaret.
- Endringene står i «Spec Change Log» (2026-11-30). Svar lagt på PR-en.

### Åpne punkter
- Carmen og Oda har nå godkjent spec-en. SebbaMR står som reviewer uten svar. Koden bygges først når han har sett på den (eller gruppen sier at det ikke trengs).
- Når spec-en er godkjent: bygg `forklarCelle` og `forklarRad` med testene på `story/3.1-forklaringstekster`, og gjør PR #53 om fra utkast.
