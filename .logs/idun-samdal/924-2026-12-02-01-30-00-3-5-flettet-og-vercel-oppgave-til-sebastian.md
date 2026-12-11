# Story 3.5 (#59) flettet til main, og Vercel-oppgave til Sebastian

## 2026-12-02 kl. 01:30 — Idun-Samdal

### Oppgave
Sjekke #59 etter Carmens nye kontroll, flette den til main, og gi Sebastian oppgaven med å lage alternativ A (eget Vercel-prosjekt) for brukertesten.

### Resultat
- **#59:** Carmen godkjente formelt (APPROVED 22:50) som prosedyre. Hun støtter alternativ A for Vercel. Oda hadde ikke svart. PR-en var utkast, så jeg markerte den som klar og flettet den med squash etter Iduns ønske: `d90a2ad` på `main`.
- **Issue #63** opprettet og tildelt Sebastian: opprett et eget Vercel-prosjekt i teamet `cosi4` fra samme repo (for eksempel `cosi-mrp-brukertest`), sett `brukertest` som produksjonsbranch, sjekk at produksjonsadressen er åpen uten innlogging, og skriv adressen i en kommentar. Frist: senest 4. desember, helst før prøvetesten 5. desember.
- **`brukertest`-branchen er ikke laget.** Iduns beskjed: vent til Vercel-prosjektet finnes.
- Hentet `main` inn i `Idun/Branch`.

### Åpne punkter
- Sebastian setter opp Vercel-prosjektet (#63). Deretter lager Idun `brukertest` fra `main`, kontrollerer adressen i privat vindu, og skriver commit og sjekksum av testeksempel 01 inn i avsnitt 2 i `brukertest-resultat.md` (kontroll 2b).
- B4, B6 og B11 trenger navn innen 3. desember. B8 (Idun lager testbygget) og navnene må føres inn i #60-dokumentet via en liten dokument-PR.
- Oda har ikke skrevet «ja» til K2/V1, V2, V7 og V10 i #60, og ikke svart på #59.
- Forhåndsprøven av panelet og prøvetesten 5. desember gjenstår. #58 venter på del A (Carmen), del B (Sebastian) og funnlogg (Oda). #62 venter på Sebastians manuelle kontroll.
