# ADR-016: Herpositionering — team, wij-vorm en zeven secties

**Datum:** 2026-12-11
**Fase:** 8
**Status:** Geaccepteerd; Team-sectie, eigendomstaal binnen `#over-mij` en de stappen van Werkwijze vervangen door [ADR-017](ADR-017-canvas-ronde.md)

## Context
Het *General Business Plan* van 9 december 2026 is de nieuwe bron van waarheid voor de inhoud en Forgeline werkt sinds december 2026 met een team van drie. Feedback op de site: de bovenkant zegt niet direct wat het bedrijf doet, en de voorbeelden maken de site minder professioneel.

## Beslissing
- **Kernzin:** titel "Nieuwe technologie, betrouwbaar ingezet." (h1) en subtitel "Zodat je team meer aankan en de kwaliteit gewaarborgd blijft." (direct eronder). Als één zin met komma aan het begin van de meta-description en als visitekaart-tagline. Eén bron: `kernzin` in `src/i18n/nl.ts`.
- **Wij-vorm** in alle sitetekst.
- **Zeven secties:** Chaos, Missie (nieuw), Werkwijze (menu: "Aanpak"), Aanbod, Business cases (nieuw), Team (vervangt Over mij), Contact.
- **Werkwijze volgt de Automation Audit** in vijf algemene stappen (verkennen, in kaart, scoren, oordeel, advies), zonder voorbeeldproces.
- **Snelmenu:** onder 1100px een `<details>`-menu dat zonder JS werkt.
- **Eigendom:** juridisch blijft Forgeline de eenmanszaak van Sander Nales. Footer, privacyverklaring en voorwaarden zijn ongewijzigd; de site gebruikt geen eigendomstaal of functietitels voor teamleden.

## Gevolgen
- ADR-015 blijft gelden voor het principe "abstract, geen pinning"; de vier stappen daaruit zijn vervangen.
- `#over-mij` wordt doorgestuurd naar `#team`.

## Afwijkingen van het plan tijdens de implementatie
- `--space-5` bestaat niet in de tokens en tokens blijven ongewijzigd: 20px staat als `--hero-gap` in `Hero.astro`.
- De curves in stap Verkennen worden met `clip-path` onthuld in plaats van `stroke-dashoffset`: dat laatste botst met het stippelpatroon.
- Werkwijze gaat pas vanaf 1100px naar twee kolommen (was 900px): daaronder is de visual-kolom te smal voor de scoretabel.
- `hyphens: auto` op de h1 breekt alleen woorden vanaf 14 letters, anders breekt Chrome ook "betrouwbaar" af.
- De pagina is op 1440 × 900 ± 10,4 schermen in plaats van ± 8,5; Business cases is ± 1,5 scherm. De vastgestelde teksten en kaarten passen niet in minder zonder inhoud te schrappen.
