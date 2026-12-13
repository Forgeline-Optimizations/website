# Canvas fase 10 — momentopname 13 december 2026

Bron van waarheid voor het **uiterlijk** van fase 10 (zie `.claude/docs/fase-10-hero-en-overgangen.md`):
- het breinbeeld in de hero;
- geen raster in de hero; het raster komt op in Missie;
- zachte overgangen licht ↔ donker rond Aanbod en Contact.

Canvas: *Forgeline website (main)* in Claude Design, versie `1797195930-83b3`.

## Inhoud

| Map / bestand | Wat |
|---|---|
| `canvas/*.dc.html`, `canvas/canvas.json` | De artboards zoals ze in het canvas staan. `/_blob/<id>`-verwijzingen wijzen naar uploads in het canvas en zijn hier niet bruikbaar. |
| `assets/hero-brein.png` | Het breinbeeld zoals de site het gebruikt: bijgesneden (1054 × 887) en zonder de "+"-markeringen. Kopiëren naar `src/assets/images/hero-brein.png`. |
| `assets/origineel-graphite-brain.png` | Sanders origineel (1774 × 887), alleen ter referentie. |
| `assets/overgangen.css` | De CSS voor de overgangen en het raster in Missie, lokaal getest tegen het canvas. Dezelfde CSS staat in stap 3a van het plan. |
| `referentie/*.jpg` | Hoe het eruit moet zien: hero (1440 × 900, 1280 × 800, mobiel), hero → Missie, en de vier overgangen op desktop en mobiel. |

## Waar de canvas-CSS staat

Het canvas zet de stijlen per artboard in `<helmet><style>`:
- **Hero:** `Main.dc.html`, blok "Hero-visual".
- **Missie:** `Missie.dc.html`, `#missie::before`.
- **Overgangen:** `Werkwijze`, `Aanbod`, `Cases`, `Team` (= Over mij) en `Contact`, tussen `/* overgang-licht-donker */` en `/* einde overgang */`.

Bouw dit **niet** letterlijk na met id-selectors. Gebruik de herbruikbare classes uit het plan; die geven hetzelfde beeld.

## Let op

- `Werkwijze.dc.html` toont dezelfde drie illustraties als `main` (`src/assets/images/aanpak-*.png`); alleen de onderste overgang is nieuw.
- Op het canvas staan de secties als losse frames met ruimte ertussen. Een overgang zie je daar als twee helften. Op de site sluiten ze aan; zie `referentie/`.
