# Vercel-tilgang og tilgjengelighetstest 3.4

## 2026-12-02 kl. 19:23 — Odawol

### Oppgave
Få Claude til å lese det som skjer i Vercel, sjekke siste deploy, se på story 3.4 i Vercel og lage en stegliste og en nettside for å følge opp tastatur- og NVDA-testen.

### Plan
- Logge inn med Vercel CLI (`npx vercel login`) på gruppens konto `sebbamr`. Det er avtalt at Oda bruker den.
- Sjekke deployer, byggelogg og kjørelogger med `vercel ls`, `vercel inspect --logs` og `vercel logs`.
- Finne story 3.4 (PR #58) og preview-deployen dens med `gh pr checks 58`.
- Lage en avkrysningsside fra testskjemaet `.docs/brukertest/tilgjengelighetstest.md` på `story/3.4-tilgjengelighetstest`.

### Resultat
- Vercel CLI er logget inn som `sebbamr`, med teamet COSI (`cosi4`) og prosjektet `g23-eriksen-knudsen-kolstad-samdal`. Repoet er ikke koblet med `vercel link`.
- Siste produksjonsdeploy (1.12 kl. 23:53, `main` `d90a2ad`) er Ready. Bygget gikk uten feil, og ingen av de 17 siste deployene har feilet. Det var ingen kjørelogger, siden appen er en statisk Vite-app og Hobby-planen bare tar vare på cirka 30 minutter.
- PR #58 (story 3.4) har en preview-deploy som er Ready (`7c61625`), men den endrer bare testskjemaet. Testen bør kjøres på produksjonsadressen.
- Nettsiden for å følge testen: https://claude.ai/artifact/JZVic3oNwDJNyGWzUSvCHc. Den har del A–D, forberedelser og etterarbeid, funnlogg og eksport til Markdown. Svarene lagres i artefaktens database (samlingene `steg` og `funn`), så Claude kan lese dem og føre dem inn i skjemaet. Siden er privat til den deles.

### Åpne punkter
- Kjør del A–D av tilgjengelighetstesten med nettsiden, og før resultatene inn i skjemaet i PR #58.
