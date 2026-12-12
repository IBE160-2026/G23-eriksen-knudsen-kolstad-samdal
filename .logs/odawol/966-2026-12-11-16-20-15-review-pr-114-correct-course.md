# Review av PR #114 (correct course etter brukertesten)

## 2026-12-11 kl. 16:20 — Odawol

### Oppgave
Oda ville se på Carmens sprint change proposal etter brukertesten (PR #114, branch `docs/correct-course-sm3`), kjøre en review av den og legge inn en review-kommentar. Oda spurte også om det er en begrensning at testpersonene ikke fikk vite at veiledningen i appen kunne brukes.

### Plan
- Les forslaget (`.docs/planning-artifacts/sprint-change-proposal-2026-12-11.md`) og kontroller det mot `brukertest-resultat.md`, PRD (SM-3, §8.1) og `gruppens-avklaringer-2026-12-01.md` (B5, B6) på `origin/main`.
- Kjør `bmad-review` med fire linser: adversarial, edge-case-hunter, structure og prose.
- Kontroller de viktigste funnene selv, skriv et utkast til review-kommentar, la Oda justere det, og legg det ut på GitHub.

### Resultat
- **Reviewen:** 66 funn fra linsene. Ett funn er forkastet: påstanden om at `a2ef31d` var feil commit. Den er riktig, fordi `a2ef31d` er den nyeste og inneholder både #112 og #113.
- **Kontrollert selv:**
  - `tests/ui/resultattabell.test.ts` forventer at ukeoverskriften har teksten `'Uke 1 … Uke 10'` ordrett, så forslag 1 gjør testen rød.
  - Testlederen var med og vurderte oppgave 2 i alle seks testene (avvik fra B5).
  - B6 ble ikke endret da testlederrollen ble delt.
- **Veiledningen:** Det er en begrensning. Introduksjonen sa ikke at veiledningen kunne brukes, og det ble ikke notert om testpersonene brukte den. T7 sa at det hadde hjulpet. Det er ikke foreslått å endre resultatene, bare å skrive det inn som et metodisk forhold.
- **T4s feiltype:** Oda mener det er F2, ikke F1. T4 så riktig svar i Bestillingsforslag, men misforsto raden Bruttobehov.
- **Review lagt ut:** «Request changes» på #114 fra odawol, 2026-12-11 15:19 UTC.
  - Må rettes:
    1. Testen som blir rød, og at hele e2e-suiten må kjøres.
    2. B5 og B6 må beskrives presist.
    3. Hjelpeteksten bryter ordbanken. Reviewen foreslår ny ordlyd.
  - Anbefalinger:
    - Veiledningen som begrensning.
    - `aria-describedby`.
    - T4 bør være F2.
    - Oppgave 2 står på grensen.
    - Andre funn fra testpersonene.
    - Ulikt oppsett.
    - Reserveplan.
    - Småting.
- Utkastet ligger lokalt i scratchpad og er ikke lagret i repoet.

### Åpne punkter
- #114: følg opp Carmens svar på review-kommentaren. Godkjenn PR-en når punkt 1–3 er rettet.
- #114: Sebastian svarer på om T4s feiltype skal endres fra F1 til F2. Han er ikke @-nevnt, så han må få beskjed.
- Gruppen setter ansvarlige for planen 12.–14.12 (forslag 1 og 2 og avsnitt 11).
