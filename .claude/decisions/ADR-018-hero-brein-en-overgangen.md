# ADR-018: Brein in de hero, raster dat opkomt, zachte overgangen tussen licht en donker

**Datum:** 2026-12-13
**Fase:** 10
**Status:** Geaccepteerd

## Context
Het chaos-veld in de hero (fase 1–8) liet letterlijk zien hoe rommelig processen kunnen zijn. Na de herpositionering ([ADR-016](ADR-016-herpositionering-team.md)) wil Sander één rustig, professioneel beeld. Twee andere dingen voelden ook niet goed:
- de harde randen tussen de donkere en de lichte secties waren abrupt;
- het raster maakte de bovenkant van de pagina druk.

Sander paste dit op 13 december 2026 aan in het Claude Design-canvas, versie `1797195930-83b3`. De snapshot staat in `design/canvas-fase-10/`.

## Beslissing
- **Hero:** het chaos-veld gaat eruit. In de plaats komt een decoratieve illustratie van een brein met een oranje lijn (`src/assets/images/hero-brein.png`). Het beeld is een achtergrondlaag rechts in de hero en vloeit weg naar links en naar onder (`mask-image` en `mix-blend-mode: lighten`).
- **Raster:** de hero heeft geen raster. In Missie komt het raster geleidelijk op (`.chapter--grid-fade-in`), van niets bovenaan tot vol op 70% van de sectie.
- **Overgangen:** elke overgang tussen een donkere en een lichte sectie is een verloop van 2 × `--chapter-pad`, voor de helft in elke sectie (`.fl-edge*`, via de props `edgeTop` en `edgeBottom` op `Chapter.astro`). De overgang van Contact naar de footer zit helemaal in Contact, omdat de footer te laag is voor een halve overgang. Alles is statische CSS en werkt dus ook zonder JS en op mobiel.
- **`.fl-dawn`:** het oude "het licht gaat aan"-effect (scrub in `aanbod.ts`) vervalt.

## Onderbouwing
- Eén stil beeld zegt "doordacht" beter dan zeven bewegende scheve nodes.
- De oranje lijn in het brein past bij het idee van de forge line. Het beeld is abstract, dus de SOUL-regel "visuals zijn abstract" blijft gelden.
- Een statisch verloop werkt overal. De dawn werkte alleen op desktop met JS, en twee effecten op dezelfde rand zitten elkaar in de weg.

## Overwogen alternatieven
- **Dawn houden naast de verlopen:** niet gedaan; dan bewegen twee lagen op dezelfde rand.
- **Halve overgang in de footer:** niet gedaan; de footer heeft maar 48px padding boven het logo.
- **Het canvas letterlijk overnemen met id-selectors:** niet gedaan; herbruikbare classes geven hetzelfde beeld.

## Gevolgen
- `src/data/hero-chaos.ts` en de i18n-sleutels `hero.nodeIndex`, `hero.nodes` en `hero.nodesMobile` vervallen.
- `hero.ts` animeert alleen nog de strook "Wat we doen".
- `Chapter.astro` krijgt de props `edgeTop`, `edgeBottom` en `gridFadeIn`. `gridFadeIn` en `edge*` gaan niet samen.
- `ProcessNode.astro` en de `.fl-node`-CSS blijven in de bibliotheek, ook al gebruikt de pagina ze niet meer (B4 in het plan).
- In scoped Astro-CSS worden geen browserprefixen toegevoegd, in de globale CSS wel. Daarom schrijft `Hero.astro` `-webkit-mask-*` zelf uit.
