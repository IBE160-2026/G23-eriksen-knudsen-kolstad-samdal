# Review av PR #66 (Story 4.1: Husk siste kjøring per ferdigprodukt)

## 2026-12-04 kl. 07:41 — Sebastian

### Oppgave
Sebastian ville vite hvor vi står i BMAD (`bmad-help`) og hvilke Epic 4-PR-er som ikke har review. Ingen av #66–#70 hadde det, så han ba om code review av #66 (Idun) og fikk anbefalingen sin lagt inn som kommentar i PR-en.

### Plan
- `bmad-help`: status fra `origin/main`, åpne PR-er og `brukertest-resultat.md`. Det finnes ingen `sprint-status.yaml`.
- `bmad-code-review` på `origin/main...origin/story/4.1-husk-siste-kjoring` (5729b40) i modus `full`, mot spec-en i PR-en (`spec-4-1-husk-siste-kjoring.md`, status `draft`), Story 4.1 i `epics.md` og AD-10/AD-12.
- Fire reviewere som subagenter: Blind Hunter, Edge Case Hunter, Verification Gap og Acceptance Auditor. Deretter triage med kontroll av påstandene i koden, DESIGN.md og EXPERIENCE.md.

### Resultat
- Status 4.12: Epic 1–2 er på `main`, og retroen for Epic 2 (#61) er godkjent, men ikke flettet. Epic 3: 3.1–3.3 og utkastet til 3.5 er på `main`. 3.4 venter på #58 (utkast) og #65, som venter på Oda. Epic 4: #66–#70 fra Idun, med Carmen som reviewer, og ingen av dem hadde review. Til brukertesten mangler B6 og B11 navn, og sjekklisten for bygget er tom.
- Branchen for #66 fletter rent mot `main` (6 commits bak).
- Triage:
  - **3 beslutninger:**
    - D1: en uventet feil etter at kjøringen er lagret, lar den stå lagret. Det strider mot AC 3 og teksten «Ingenting er vist eller lagret».
    - D2: når lagringen er full eller blokkert, blir det eldre utdraget liggende.
    - D3: V1–V7 er bygget før gruppen har godkjent dem.
  - **7 rettinger:**
    1. Statusmeldingen skal være tekst med ⓘ, ikke en `accent-soft`-boks (DESIGN.md).
    2. Kunngjøringen ved full lagring er ikke testet.
    3. Teksten bør settes sammen i `nb.ts` (AD-9), og vilkåret står to steder.
    4. Typesjekken av `kode` bør gå mot `EKSEPSJONSKODER`.
    5. `lagre` bør gi `Lagringssvar`.
    6. Noen sjekker er svake: `.tallboks` `'4'` og NFR-10-nøklene.
    7. «Utdrag» mangler i ordbanken.
  - **2 utsatt:**
    - W1: formsjekken i `lesLagretKjoring` er bare delvis testet.
    - W2: teksten i AD-12 bør oppdateres (steg 3 bare med bestillingsplan, steg 6 før steg 5).
  - **8 forkastet,** blant annet «en lagringsfeil stopper kjøringen» (stemmer ikke: `nettleserensLager` og `try/catch` fanger alt) og «Ikke lagret» uten forklaring ved bare kapasitet (kan ikke skje i v1).
- Sebastian anbefalte A på alle tre:
  - D1: skriv forrige utdrag tilbake i `catch`.
  - D2: slett nøkkelen når lagringen feiler (`removeItem`).
  - D3: gruppen godkjenner V1–V7 som de er, og det føres i endringsloggen.
- Lagt inn som review-kommentar (COMMENTED) på #66 kl. 07:41: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/66
- Ingen kode eller spec er endret. Funnene er ikke skrevet til spec-en, fordi den mangler en seksjon for oppgaver og ligger på Iduns branch.
- Lukket et punkt fra 30.11 i `issues.md`: Epic 4 bygges av Idun (#66–#70).

### Åpne punkter
- Idun retter D1, D2 og rettingene 1–7 i #66, og gruppen godkjenner V1–V7 i spec-en for 4.1 (føres i endringsloggen) før #66 flettes.
- Test formsjekken i `lesLagretKjoring` for feil i `deler`, `uke`, `kode` og `tidspunkt` før 4.3 bygger på den (W1).
- Oppdater AD-12: steg 3 bare med bestillingsplan, og lagringen (steg 6) før `Kjoring` lages (steg 5) (W2).
- #67–#70 (4.2–4.5) har ingen review ennå. Sjekkpunktet er 9.12.
