# Rettelser i Story 3.3 etter Carmens gjennomgang av spec-en (PR #57)

## 2026-12-01 kl. 05:00 — Idun-Samdal

### Oppgave
Se på Carmens kommentarer på spec-en for 3.3 (#57), rette spec og kode, og sette PR-en tilbake til kontroll hos henne.

### Resultat
- Carmen støttet V1, V2, V5, V8 og V9, og ba om fire presiseringer (V4, V6, O1, O3) og foreslo V3 (bare celler) og V7 (Esc fra hele resultatsiden). Jeg sjekket påstandene mot koden før jeg endret noe.
- **V4:** formatet var som markørene, men navnene var ikke unike: 300-028 Hodestøtte i testeksempel 04 har to Mottak forsinket i uke 2 og fikk begge «Vis Mottak forsinket, uke 2». Det var en feil hos meg. Nå har det tilgjengelige navnet setningen fra 2.4 med, og setningen står synlig når to navn er like.
- **V6:** DESIGN.md (øverst til venstre over tabellen, bare ved fokus) og EXPERIENCE.md (neste Tab-stopp etter tabellen) er forent: i DOM-en etter tabellen, visuelt over tabellen ved fokus. I arket lå lenken bak kjøringslinjen etter et hopp, så en `onFocus` ruller siden slik at lenken står under kjøringslinjen og over arket. I Firefox sto den bak arket i første forsøk, så den sjekker nå både topp og bunn.
- **V3:** bare celler får linjen. **V7:** Esc lukker panelet fra hele resultatsiden mens det er åpent (tastelytter på `document`), og fokus beholdes på en kontroll utenfor tabell og panel. Dette endrer 3.2-regelen B12. **O1:** står i spec-en og er testet. **O3:** nye løkker over alle kritiske deler og forfalte bestillinger i testeksempel 01–05.
- **Spec** oppdatert og pushet (`90f955c`). **Koden** er lokal på `tmp/3.3-pa-3.2` (`fe649c9`, oppå `17182fb` og Carmens #56 `2a6af55`).
- **Kontroller på koden:** `tsc` og lint grønne, `vitest` 1488/1488 i ett av to fulle forsøk (det andre feilet på Carmens test i `forklaringspanel.test.ts` som bruker 7–9 s mot 5 s tidsavbrudd), og full `test:e2e` 332 passert i Chromium og Firefox. Én test feilet først på `tokens.test.ts`: jeg hadde brukt en `rgb()`-farge i `sider.css`, som er forbudt utenfor `tokens.css`. Fjernet.
- Svar lagt på #57, og Carmen er bedt om ny gjennomgang.
- To ganger stoppet auto-modus eller testene noe: ingen følger. Arbeidskopien er fjernet.

### Åpne punkter
- #57 venter på Carmens svar. Spec-en må godkjennes av gruppen.
- Koden pushes først etter at #56 er flettet (som venter på D1, D5 og G1). Da rebases `fe649c9` og `17182fb` på `main` og legges på `story/3.3-hopp-til-forklaringen`.
- Carmens test i `forklaringspanel.test.ts` trenger eget tidsavbrudd (#56).
- Den globale Esc-lytteren (V7) endrer 3.2-oppførselen. Ta det med i NVDA- og tastaturtesten (3.4).
