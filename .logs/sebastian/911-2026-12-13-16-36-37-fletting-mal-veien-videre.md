# Fletting av Excel-malen (#136)

## 2026-12-13 kl. 16:36 — Sebastian

### Oppgave
Se hva som gjenstår før leveringen (`bmad-help`), kontrollere arket «Veien videre» i Excel og flette #136.

### Plan
- Status hentet fra GitHub, BMAD-artefaktene, fremdriftsplanen og `issues.md`.
- Malen fra #136 åpnet i Excel som en midlertidig kopi, sett over av Sebastian, og så flettet.

### Resultat
- BMAD: ingen påkrevde steg gjenstår. Epic 1–4 er ferdige og har retrospektiv.
- Sebastian så over malen fra `5d89e81` i Excel og godkjente den. Det var det Idun ikke hadde kontrollert i sin godkjenning.
- #136 er flettet til `main` (squash, `0caa49a`). `public/COSI-MRP-mal.xlsx` på `main` er den samme filen som ble sett over. Ingen tester er kjørt etter flettingen. Den fulle testen tas 14.12.
- Nytt fra Carmen i dag: ja til T3, T4 og T5 i #137, «Beregn» er ok (#107), og forslaget til Ansvarlig er ok (#94). Idun har også svart ja i #137, så bare Oda mangler der.

### Åpne punkter
- #137 venter bare på svar fra Oda.
- Fremdriftsplanen ved levering: rad 16 krever at noen utenfor gruppen har kjørt appen etter README. README-testen 14.12 er intern og oppfyller ikke det. Uten en ekstern test skal raden ikke stå som Ferdig, eller ha en merknad. Carmen foreslår også en merknad om Odas UX-arbeid (#94).
