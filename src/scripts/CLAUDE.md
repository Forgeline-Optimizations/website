# Module: scripts

**Verantwoordelijkheid:** al het client-side gedrag. `contact-form.ts` (fase 3; `verdict.ts` vervallen in fase 9), `nav-progress.ts` (fase 2/4), `motion/` (fase 4). Niet: inhoud of opmaak.
**Fase:** 2–4 — ✓

## Bestanden
| Bestand | Rol | Fase |
|---|---|---|
| `nav-progress.ts` | `initNavProgress()`: IntersectionObserver zet `aria-current="step"`/`is-done` en het `data-theme` van de nav, op beide linklijsten (balk en menu); `--progress` voor de mobiele balk (scroll via `requestAnimationFrame`) | 2 ✓ |
| `contact-form.ts` | `initContactForm(form)`: zet zelf `novalidate` (zonder JS blijft browservalidatie het vangnet), Nederlandse fouten per `[data-field]` uit `data-messages`, `aria-invalid`/`aria-describedby`, `fetch` (JSON) naar Web3Forms, dan `location.assign` naar het **pad** van `redirect` (zelfde domein, ook lokaal); bij een fout de `[data-form-status]`-melding en velden behouden. E-mail strenger dan de browser: `naam@domein` zonder punt is fout | 3 ✓ |
| `visitekaart.ts` | Voor `/visitekaart` (los plan): logt een Plausible-doel per `[data-plausible-goal]`-knop via `window.plausible(naam)`. De knoppen zelf zijn gewone `tel:`/`mailto:`/`download`-links; dit voegt alleen het tellen toe | — |
| `motion/index.ts` | GSAP + ScrollTrigger, één `gsap.matchMedia()` (desktop/mobiel; reduced = niets), zet `html.forge-js`, roept de hoofdstukken in paginavolgorde aan, daarna de lijn; `ScrollTrigger.refresh()` na `document.fonts.ready`. Sinds fase 7 pint geen enkel hoofdstuk meer (Werkwijze had de enige kandidaten, en scrubt nu per stap i.p.v. te pinnen) | 4 ✓ |
| `motion/context.ts` | Types (`MotionContext`, `Setup`) en `readTokens()` (duur in s, `--glow-forge`). Los van `index.ts` tegen kringverwijzingen | 4 ✓ |
| `motion/forge-path.ts` | Rekenwerk zonder DOM (unit-getest): pad uit rechte H/V-stukken, exacte lengtes, `lengthAtY` (scrollhoogte → getekende lengte; horizontale stukken krijgen `bendSpan` virtuele hoogte zodat een bocht niet in één frame verschijnt), `partial`, `toD` | 4 ✓ |
| `motion/forge-line.ts` | Pad door de anchors (`start` → buigt 80px onder de bovenkant van het eerste hoofdstuk (Missie) naar de rail → omlaag → haak naar `end`); opgelicht deel = nieuw `d`-pad tot de lengte (geen dasharray); kopje op 60% (mobiel 70%) van het scherm, aan het eind van de pagina altijd volledig. Opnieuw meten bij `refresh` en via `ResizeObserver` op `<main>` | 4 ✓ |
| `motion/chapters/*.ts` | Eén `setup(c)` per hoofdstuk; geeft optioneel een cleanup terug voor wat GSAP niet zelf terugzet (`data-state`, klassen). Staten wisselen via `data-state` + de CSS-transities uit het design system, niet via getweende kleuren | 4 ✓ |
| `motion/brain/` | `chapters/hero.ts` start het WebGL 2-brein op desktop. `mesh.worker.ts` bouwt de geometrie uit `shape.ts` buiten de hoofdthread. `renderer.ts` tekent met de shaders uit `shaders.ts`. Het canvas neemt de poster pas na het eerste frame over. | — |
| `motion/chapters/werkwijze.ts` | Eén `setup(c)` voor de drie kaarten van Werkwijze (fase 9, [ADR-017](../../.claude/decisions/ADR-017-canvas-ronde.md)), **geen pin**: elke kaart fadet eenmalig in bij `top 80%`, in Beoordeling gestaffeld per oordeel; Advies scrubt (`top 80%` → `center 50%`) en zet `data-state` in `onUpdate`, zodat het ook terugdraait. Zet bij elke refresh de rail-ticks op de hoogte van hun kaartlabel. Mobiel: alleen fades per kaart | 7, 8, 9 ✓ |
| `motion/chapters/over-mij.ts` | Over mij (terug in fase 9): foto en tekst faden eenmalig in, de oranje streep onder de foto groeit aan (`--fl-stripe`) | 9 ✓ |
| `motion/fade-items.ts` | Eenmalige fade per `[data-motion-item]` (`ScrollTrigger.batch`), gebruikt door `chapters/{missie,cases}.ts` | 8 ✓ |

## Ontwerpkeuzes
- **Progressive enhancement.** Elk script begint met de HTML zoals die zonder JS werkt, en voegt alleen gedrag toe. Het `<html>` krijgt in `BaseLayout` als eerste inline script `document.documentElement.classList.add('js')`; CSS voor JS-afhankelijke staten hangt aan `.js`.
- **Motion lazy laden.** `motion/index.ts` wordt geïmporteerd via `requestIdleCallback` (fallback `setTimeout(…, 1)`) na `load`, zodat GSAP de eerste paint niet blokkeert.
- **Eén `gsap.matchMedia()`** in `motion/index.ts` met drie contexten (desktop, mobiel, reduced). Hoofdstukmodules exporteren `function setup(ctx: MotionContext): void` en maken nooit zelf media queries.
- **Selectors alleen via `data-motion` en `data-chapter`.** Klassen kunnen veranderen; data-attributen zijn het contract tussen markup en motion.
- **Geen layout-thrashing:** posities voor het lijnpad één keer meten bij `ScrollTrigger.refresh` en bij `ResizeObserver` op `<main>`, niet per frame.

## Valkuilen (fase 4, nog steeds van toepassing in `werkwijze.ts`)
- **`from()` leest eindwaarden lazy.** Verandert een staat vlak daarna de transform, dan wordt dát de eindwaarde. Gebruik `fromTo` met expliciete eindwaarden.
- **CSS-transitie op transform** (`.fl-node`) laat GSAP naijlen: onder `html.forge-js` alleen nog `border-color, box-shadow`.

## Afhankelijkheden
- `gsap` (incl. ScrollTrigger), optioneel `lenis` (alleen met ADR-005-voorwaarden).
- Leest data-attributen uit `src/sections/` en `src/components/site/ForgeLine.astro`.
