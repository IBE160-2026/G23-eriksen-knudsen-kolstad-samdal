# Prompter til refleksjonsrapporten

## 2026-12-14 kl. 19:38 — Odawol

### Oppgave
Oda gikk gjennom refleksjonsrapporten og trengte innspill på hvilke verktøy gruppen har brukt (2.3), og prompter til hver fase i 2.4. Hun ville vite om promptene kunne brukes uten resten av dialogen, hvordan de skal gjengis, og om de må ligge i git for at sensor skal kunne kontrollere dem. Promptene hennes skulle inn i Iduns felles `.docs/prompter.md`. Alt Oda gjengir skal være ordrett, og det skal stå åpent at promptene er hentet i etterkant.

### Plan
- Fant verktøyene i `package.json`, README, `vercel.json`, `.claude/skills`, commit-historikken og planleggingsdokumentene.
- Hentet promptene fra prompthistorikken i Claude Code. Samtalene fra før ca. 15.11 er slettet, så de ble supplert med sesjonsloggene, samtalene som finnes og PR-ene på GitHub.
- Leste sensorveiledningen. Kriterium 1, «Prosess og KI-styring» (30 %), vurderer sporene i repoet og nevner «lagrede prompts og KI-økter». Promptene bør derfor ligge i git, ikke bare i rapporten.
- Fant Iduns `.docs/prompter.md` på `main` (#147) og skrev Odas del etter malen hennes. Arbeidet ble gjort på branchen `docs/prompter-oda` i en egen worktree (`C:\IBE160-prompter-oda`), fordi to ucommittede filer i `C:\IBE160` stoppet bytte av branch.
- Hver prompt ble sjekket mot det den førte til, og prompter uten et påviselig resultat ble tatt ut.

### Resultat
- Innspill til 2.3 og råd om gjengivelse ble gitt i chatten. Rapporten er ikke endret.
- Odas del i `.docs/prompter.md` har 19 prompter: planlegging (1–4), design og arkitektur (5–11), implementering (12–14), og testing og kvalitetssikring (15–19). Hver har «KI svarte», «Vår styring» og en lenke til resultatet.
- Det står øverst i delen at promptene er hentet i etterkant, 14.12, fra prompthistorikken, og ikke skrevet ned underveis. Sitatblokkene er ordrette, og et skript har sjekket alle 85 sitatbitene mot historikken uten avvik. «KI svarte» er et sammendrag. Innlimt tekst fra andre er merket og ikke gjengitt.
- Tatt ut med vilje:
  - arkitekturpromptene fra 22.11, fordi Odas arkitekturforslag ikke var blant de tre som ble sammenlignet, og aldri ble committet
  - ledetid-vurderingen 1.12, fordi den ikke har et påviselig resultat
  - prompter som bare gjelder Oda selv
- Commit `757b589` på `docs/prompter-oda` er pushet, og PR [#152](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/152) mot `main` har Idun, Carmen og Sebastian som reviewere. PR-en endrer bare `.docs/prompter.md`.
- Ingen nye begreper, så ordbanken er ikke endret.
- #152 ble godkjent av Idun og flettet til `main` som squash-commit `ad83474` (14.12 kl. 19:40). Worktreen `C:\IBE160-prompter-oda` er fjernet. Branchen `docs/prompter-oda` er slettet lokalt og på GitHub.

### Åpne punkter
- Refleksjonsrapporten bør få én setning om metoden: prompter som er sitert ordrett, er hentet fra prompthistorikken i Claude Code i etterkant, og der en prompt ikke er lagret, er den gjengitt med egne ord. Passer under 2.4 eller 5.2.
- Refleksjonsrapporten har en rest fra malen under fase 4: «Fase 2: Utvikling [Hva gjorde dere i denne fasen?]».
- Foreslå for gruppen at alle skriver i `prompter.md` at promptene er hentet i etterkant. Iduns del sier ikke det.
- Ta en sikkerhetskopi av prompthistorikken (`C:\Users\odawk\.claude\history.jsonl`). Det er det eneste stedet promptene ligger ordrett.
