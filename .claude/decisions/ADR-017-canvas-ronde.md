# ADR-017: Canvas-ronde — hoofdstuknamen, Aanpak in drie kaarten, Over mij terug, rondere vormen

**Datum:** 2026-12-13
**Fase:** 9
**Status:** Geaccepteerd

## Context
Na fase 8 heeft Sander de site op 11–13 december 2026 bijgesteld in het Claude Design-canvas *Forgeline website (main)*. De momentopname daarvan staat in `design/canvas-fase-9/` en is de visuele bron van waarheid voor fase 9 (`.claude/docs/fase-9-canvas-ronde.md`).

## Beslissing
1. **Hoofdstuknamen in plaats van nummers.** Kolom 2 van het hoofdstukraster toont de naam (Missie, Aanpak, Aanbod, Business cases, Over mij, Contact) in plaats van het oranje nummer. De kicker boven de kop vervalt in hoofdstukken.
2. **Aanpak in drie kaarten:** Analyse (Verkennen + In kaart), Beoordeling (Scoren + Oordeel) en Advies; half tekst, half beeld, in de stijl van de Missie-kaarten. Beoordeling is op desktop gespiegeld.
3. **Over mij terug, Team weg.** De persoonlijke sectie van vóór fase 8 (foto, verhaal, e-mail, drie feiten) komt terug onder `#over-mij`; `#team` stuurt daarheen door.
4. **Rondere vormen:** knoppen 5px, tegels in het chaos-veld van de hero 16px, markeringen (opsomming, menu, labels, ticks, kop van de forge line) rond. Kaarten en panelen blijven 4px.

Beslispunten uit het plan, op hun default:
- **B1:** alle `.fl-btn` krijgen radius 5, behalve de link-variant.
- **B2:** de rail-ticks in Aanpak blijven, nu drie (één per kaart).
- **B3:** de klikbare oordeel-kaart wordt een statische lijst van vier situaties met hun oordeel; `verdict.ts` vervalt.
- **B4:** Over mij staat in de ik-vorm en noemt Sander "Oprichter": een bewuste uitzondering op ADR-016, alleen binnen `#over-mij`.
- **B5:** procesnodes in Advies houden radius 2.
- **B6:** de achtergrond van Aanpak verandert niet.

## Aanvulling (13 dec 2026)
Sander leverde drie illustraties voor Aanpak, één per kaart. Ze vervangen de beeldhelft van elke kaart: de Analyse-placeholder, de oordelenlijst in Beoordeling (B3) en de opleveringenstapel in Advies (dus ook B5 vervalt). De vier oordeel-labels blijven bestaan voor de badges in Business cases. De illustraties zijn decoratief (`alt=""`); de kaarttekst draagt de inhoud.

## Onderbouwing
Het canvas is wat Sander heeft goedgekeurd. Namen in plaats van nummers maken de kolom leesbaar zonder kicker; drie kaarten maken Aanpak korter dan vijf stappen; een statische lijst zegt hetzelfde als de klikkaart zonder interactie die uitleg nodig heeft.

## Overwogen alternatieven
- **Klikkaart houden naast de kaarten:** niet gedaan; het canvas toont "alleen de gebeurtenis en wat we ermee doen".
- **Team en Over mij naast elkaar:** niet gevraagd; Sander wil zijn persoonlijke verhaal terug zoals het was.

## Gevolgen
- Vervangt uit ADR-016 de Team-sectie (nu Over mij) en het verbod op eigendomstaal en ik-vorm **binnen `#over-mij`**. Elders blijft de wij-vorm.
- Vervangt uit ADR-015/016 de stap-opbouw van Aanpak; "abstract, geen pinning" blijft.
- Wijzigt de huisstijlregel "hoekig, nooit groter dan 4px": nieuwe tokens `radius-btn` (5px), `radius-tile` (16px) en `radius-full` (999px) in `design/design-system/tokens.json`.
- Het beeld bij Analyse is een placeholder; Over mij gebruikt een tijdelijk portret (`docs/README.md`, open punten).
