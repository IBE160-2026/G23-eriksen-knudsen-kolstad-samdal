# Rettelser på Story 3.5 (#59) etter Carmen, og åpen adresse til brukertesten

## 2026-12-02 kl. 01:00 — Idun-Samdal

### Oppgave
Rette Carmens kommentarer på #59 (to runder), og se på hvordan brukertesten får en adresse uten innlogging.

### Resultat
- **#59, runde 1** (`bb4a07f`): nullstillingen sier at 3.3 er flettet og at Esc virker fra hele siden, men at «Lukk» brukes likevel. Avsnitt 10: de utdaterte punktene om D1, D5, G1 og K2 er erstattet. Avsnitt 1 har ingen egen tabell og viser til del 4 (B1–B11) i #60. «Hjulene kommer for sent» og «Hjulene kommer først i uke 2» er godkjente eksempler for A. Den doble «Uenighet noteres …» er fjernet. EXPERIENCE.md linje 371 viser til B7 i #60. Datoene er skrevet ut i dokumentet.
- **#59, runde 2** (`88e9947`): B7 står som forslag (Carmen: ja, ikke avgjort ennå), også i EXPERIENCE.md. Ny kontroll 2b i sjekklisten for bygget: «Adressen er åpnet i et privat vindu uten innlogging og viser appen», og krav 2 sier at adressen skal være åpen uten innlogging. Avsnitt 10 sier at K2/V1, V2, V7 og V10 er «meldt av Idun» til Oda har bekreftet skriftlig. Kommentar postet begge ganger, Carmen satt til ny kontroll.
- **Åpen testadresse:** jeg sjekket at produksjonsadressen svarer 200 (åpen), mens en branch-forhåndsvisning svarer 302 til Vercel-innlogging. To løsninger er foreslått for Carmen: (A) et eget Vercel-prosjekt fra samme repo med `brukertest` som produksjonsbranch (anbefalt, `main` trenger ikke fryses), eller (B) slå av Vercel Authentication for forhåndsvisninger (gjør alle PR-forhåndsvisninger åpne). Jeg har ikke tilgang til Vercel herfra, så oppsettet må gjøres i Vercel av en med tilgang til teamet `cosi4`.
- Carmen støtter at Idun lager testbygget (B8), med Sebastian ved behov. Det er ikke ført inn i #60 ennå (#60 er flettet, så det krever en liten dokument-PR).

### Åpne punkter
- Idun velger A eller B og setter opp Vercel (eller ber Sebastian). Deretter kan `brukertest`-branchen lages fra `main` (`3996828`), og commit og sjekksum av testeksempel 01 skrives inn i avsnitt 2.
- B4, B6 og B11 trenger navn innen 3. desember. Dokument-PR for #60 (B8 og navnene).
- Oda har ikke skrevet «ja» til K2/V1, V2, V7 og V10 i #60.
- #59 venter på Carmens nye kontroll. #58 venter på del A og B (Carmen og Sebastian) og funnlogg (Oda). #62 venter på Sebastians manuelle kontroll.
