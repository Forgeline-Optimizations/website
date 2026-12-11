# Module: scripts

**Verantwoordelijkheid:** al het client-side gedrag. `verdict.ts` en `contact-form.ts` (fase 3), `nav-progress.ts` (fase 2/4), `motion/` (fase 4). Niet: inhoud of opmaak.
**Fase:** 2–4 — ✓

## Bestanden
| Bestand | Rol | Fase |
|---|---|---|
| `nav-progress.ts` | `initNavProgress()`: IntersectionObserver zet `aria-current="step"`/`is-done` en het `data-theme` van de nav, op beide linklijsten (balk en menu); `--progress` voor de mobiele balk (scroll via `requestAnimationFrame`) | 2 ✓ |
| `verdict.ts` | `initVerdict(root)`: stapknoppen ↔ paneel; `aria-pressed`, `data-active` op het paneel (niet `hidden`: `.fl-verdict__panel` heeft `display: flex`), pijltjestoetsen over de zichtbare knoppen (generiek, overslaat alleen knoppen die daadwerkelijk verborgen zijn — sinds fase 7 zijn op mobiel alle vier zichtbaar, geen `verdictsMobile`-filter meer). Na de eerste keuze zet hij `data-switched` op de root; alleen dan vervaagt een nieuw paneel in | 3 ✓ |
| `contact-form.ts` | `initContactForm(form)`: zet zelf `novalidate` (zonder JS blijft browservalidatie het vangnet), Nederlandse fouten per `[data-field]` uit `data-messages`, `aria-invalid`/`aria-describedby`, `fetch` (JSON) naar Web3Forms, dan `location.assign` naar het **pad** van `redirect` (zelfde domein, ook lokaal); bij een fout de `[data-form-status]`-melding en velden behouden. E-mail strenger dan de browser: `naam@domein` zonder punt is fout | 3 ✓ |
| `visitekaart.ts` | Voor `/visitekaart` (los plan): logt een Plausible-doel per `[data-plausible-goal]`-knop via `window.plausible(naam)`. De knoppen zelf zijn gewone `tel:`/`mailto:`/`download`-links; dit voegt alleen het tellen toe | — |
| `motion/index.ts` | GSAP + ScrollTrigger, één `gsap.matchMedia()` (desktop/mobiel; reduced = niets), zet `html.forge-js`, roept de hoofdstukken in paginavolgorde aan, daarna de lijn; `ScrollTrigger.refresh()` na `document.fonts.ready`. Sinds fase 7 pint geen enkel hoofdstuk meer (Werkwijze had de enige kandidaten, en scrubt nu per stap i.p.v. te pinnen) | 4 ✓ |
| `motion/context.ts` | Types (`MotionContext`, `Setup`) en `readTokens()` (duur in s, `--glow-forge`). Los van `index.ts` tegen kringverwijzingen | 4 ✓ |
| `motion/forge-path.ts` | Rekenwerk zonder DOM (unit-getest): pad uit rechte H/V-stukken, exacte lengtes, `lengthAtY` (scrollhoogte → getekende lengte; horizontale stukken krijgen `bendSpan` virtuele hoogte zodat een bocht niet in één frame verschijnt), `partial`, `toD` | 4 ✓ |
| `motion/forge-line.ts` | Pad door de anchors (`start` → buigt 80px onder de bovenkant van het eerste hoofdstuk (Missie) naar de rail → omlaag → haak naar `end`); opgelicht deel = nieuw `d`-pad tot de lengte (geen dasharray); kopje op 60% (mobiel 70%) van het scherm, aan het eind van de pagina altijd volledig. Opnieuw meten bij `refresh` en via `ResizeObserver` op `<main>` | 4 ✓ |
| `motion/chapters/*.ts` | Eén `setup(c)` per hoofdstuk; geeft optioneel een cleanup terug voor wat GSAP niet zelf terugzet (`data-state`, klassen). Staten wisselen via `data-state` + de CSS-transities uit het design system, niet via getweende kleuren | 4 ✓ |
| `motion/chapters/werkwijze.ts` | Eén `setup(c)` voor de vijf stappen van Werkwijze (fase 8, [ADR-016](../../.claude/decisions/ADR-016-herpositionering-team.md)), **geen pin**: elke stap scrubt (`top 80%` → `center 50%`), staten via attributen in `onUpdate` zodat ze ook terugdraaien. Zet bij elke refresh de rail-ticks op de hoogte van hun stap-label. De verdict-kaart fadet in en draait nooit terug (interactief). Mobiel: alleen fades | 7, 8 ✓ |
| `motion/fade-items.ts` | Eenmalige fade per `[data-motion-item]` (`ScrollTrigger.batch`), gebruikt door `chapters/{missie,cases,team}.ts` | 8 ✓ |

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
