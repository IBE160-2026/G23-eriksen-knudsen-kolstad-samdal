# Review av PR 89: resultater fra prøvetesten

## 2026-12-06 kl. 14:04 — Odawol

### Oppgave
Oda gikk gjennom #89 (Sebastian: resultatene fra prøvetesten 5.12 i `brukertest-resultat.md`) og sendte gruppen forslag til hva vi gjør med funn 1 og 2. Ingenting er vedtatt. Forslagene diskuteres fortsatt i gruppen.

### Plan
- Lese diffen i `brukertest-resultat.md`. Resten av PR-en er Sebastians sesjonslogger.
- Vurdere funn 1 og 2 opp mot prosedyren (avsnitt 4–6) og koden for teksten i Kritiske deler.
- Skrive anbefalingen som kommentar på #89, tagge hele gruppen og be om godkjenning.

### Resultat
- Kommentar på #89 med tagg av Sebastian, Idun og Carmen: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/89#issuecomment-7457860248
  - Funn 2 (forslag, ikke vedtatt): ny tekst på lappen til oppgave 2: «Appen har markert hjul som kritisk del. Forklar med egne ord hva som er galt, og hva Kari bør gjøre.» Alle fire må godkjenne (PRD §9 nr. 4). Lappene gis én og én, og lapp 2 må ikke ligge synlig før oppgave 1 er ferdig, fordi den avslører et svar på oppgave 1.
  - Funn 1 (forslag, ikke vedtatt): «9 forslag i alt» endres til «9 forslag for denne delen». Tallet er antall forslag for delen på linja (`forslag.length` i `KritiskeDeler.tsx`). Endringen er bare i teksten (`src/tekster/nb.ts:941`) og kan tas med i den ene oppdateringen av `brukertest` sammen med #88.
- #89 er den eneste åpne PR-en med oppgavelappene. Teksten står også i EXPERIENCE.md (linje 409) på `main`.
- Ikke tatt med i den første kommentaren: tiden 0:03 på oppgave 1, at fasiten ligger i repoet på testmaskinen (punkt 7), og at skjermoppløsningen mangler i punkt 9.
- Oppfølgingskommentar på #89 med tagg av hele gruppen: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/89#issuecomment-7458161140
  - Funn 2 (lappen): Oda har godkjent den nye teksten. Venter på ja eller nei fra Sebastian, Idun og Carmen. Lappene gis én og én.
  - Funn 1 («9 forslag»): det står hvor teksten er (den grå linja under hver av de fire delene i Kritiske deler), med teksten i dag og forslaget i en tabell. Sebastian går over og godkjenner.
- Sebastians svar om prøvetesten (gitt videre av Oda):
  - 0:03 på oppgave 1 er riktig: tiden starter etter at lappen er lest, og det første man ser, er Kritiske deler. Ingen rettelse.
  - Punkt 7 (fasiten): skal stå som «delvis». Fasiten ligger på maskinen (i repoet), selv om den ikke synes på skrivebordet.
  - Punkt 9 (skjermen): Sebastians skjerm er 1920 × 1200 med 125 % skalering. Det gir cirka 1536 × 960 CSS-piksler, som er over minstekravet på 1366 × 630.
- Endringsforslag («suggestion») på linjene i #89, som Sebastian kan godta med «Commit suggestion». Ingenting er pushet til `Sebastian/Branch`:
  - Punkt 7 endres til «Delvis», fordi fasiten ligger i repoet på testmaskinen: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/89#pullrequestreview-6210897633
  - Punkt 9 får skjermoppløsningen 1920 × 1200 og cirka 1536 × 960 CSS-piksler: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/89#pullrequestreview-6210905680
  - Loggfilene i #89 får stå. De trenger verken å fjernes eller komprimeres.

### Åpne punkter
- Lapp 2: godkjent av Oda, venter på Sebastian, Idun og Carmen. Når alle fire har sagt ja: oppdatere avsnitt 5 i `brukertest-resultat.md` og EXPERIENCE.md, og skrive ut lappen på nytt.
- Funn 1 («9 forslag for denne delen»): venter på godkjenning fra Sebastian, og hvem som retter er ikke avgjort.
- Punkt 7 og 9 i avsnitt 2 i `brukertest-resultat.md` (#89): endringsforslagene ligger i PR-en og venter på at Sebastian godtar dem.
