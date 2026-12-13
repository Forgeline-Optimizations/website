# Fase 10 — Brein in de hero, raster dat opkomt, zachte overgangen tussen licht en donker

**Wat deze fase oplevert:** de site op `main`, met fase 9 gemerged (PR #8, commit `29c6cde`), krijgt de aanpassingen die Sander op 13 december 2026 in het Claude Design-canvas heeft gemaakt. Dat zijn vier dingen:
1. **Hero:** het chaos-veld (zeven scheve procesnodes met stippellijnen, op mobiel drie) verdwijnt. Daarvoor in de plaats komt een illustratie van een brein: een achtergrondlaag rechts in de hero die naar links en naar onder wegvloeit.
2. **Geen raster in de hero.** Het raster (`fl-grid-bg`) begint pas in Missie en komt daar geleidelijk op, van niets bovenaan tot volle sterkte op ongeveer 70% van de sectie. Vanaf Aanpak is het raster zoals nu.
3. **Overgangen licht ↔ donker:** de overgangen van en naar de lichte secties Aanbod en Contact zijn niet langer een harde rand. Het zijn zachte verlopen, half in de donkere en half in de lichte sectie. Ze werken altijd, ook zonder JavaScript en op mobiel.
4. Het oude "het licht gaat aan"-effect (`.fl-dawn` + scrub in `aanbod.ts`) vervalt, want punt 3 vervangt het.

**Bron van waarheid:** het canvas *Forgeline website (main)*, versie `1797195930-83b3`, vastgelegd in `design/canvas-fase-10/` (zie stap 0). Het canvas legt alleen het **uiterlijk** vast. De CSS in dit plan is de implementatie in de repo; die is lokaal getest tegen het canvas en geeft hetzelfde beeld. Wat niet in dit plan staat, ziet eruit zoals op de beelden in `design/canvas-fase-10/referentie/`.

**Aanpak:** het canvas toont dezelfde drie illustraties van Sander als `main` (commit `250d31d`). Aan de inhoud van Aanpak verandert niets; uit `Werkwijze.dc.html` komt alleen de onderste overgang.

**Blijft ongewijzigd:**
- de hero-teksten (kicker, kernzin, lead, knoppen, strook "Wat we doen") en het anker `#chaos`;
- de forge line (inclusief het beginpunt onderaan de hero);
- alle inhoud van de overige secties, het menu, de subpagina's en de visitekaart;
- de Lighthouse-gate (≥ 0,95) en de a11y-tests.

**Buiten scope:** nieuwe teksten, het Engels, de subpagina's (404 en "aanvraag ontvangen" houden hun gewone raster), het designsystem-artifact in Claude Design.

---

## Beslispunten (staan op een default)

| # | Punt | Default in dit plan | Waarom |
|---|---|---|---|
| B1 | `.fl-dawn` (licht gaat aan bij scrollen, alleen desktop met JS) | **Verwijderen**; de statische overgangen nemen het over | Twee effecten op dezelfde rand zitten elkaar in de weg; de nieuwe overgang werkt overal |
| B2 | Laden van het breinbeeld | `loading="eager"`, `decoding="async"`, geen `fetchpriority` | Het staat boven de vouw; de h1 blijft het LCP-element. Zakt Lighthouse onder 0,95, dan eerst `fetchpriority="high"` proberen |
| B3 | Anker `#chaos` | Blijft | Menu, redirects, forge line en tests hangen eraan; het is een technische naam |
| B4 | `ProcessNode.astro` en `.fl-node`-CSS | Blijven in de bibliotheek, ook al gebruikt de pagina ze niet meer | Onderdeel van het designsystem; weghalen is een aparte opruimbeslissing |
| B5 | Contact → footer | De **hele** overgang (licht → donker) zit onderaan Contact | De footer is te laag (48px padding boven, logo direct eronder) voor een halve overgang |
| B6 | Breinbeeld als bronbestand | `src/assets/images/hero-brein.png` (1054 × 887, zonder verlies); Astro maakt er WebP-varianten van | Bijgesneden en zonder de "+"-markeringen, zodat het niet botst met het raster van de site |

---

## Stap 0 — Branch, snapshot en inventaris

- Maak vanaf `main` de branch `fase-10-hero-en-overgangen`.
- Pak `canvas-fase-10.zip` (meegeleverd) uit in de repo als `design/canvas-fase-10/`. Voeg een regel toe aan `design/README.md`: "`canvas-fase-10/`: momentopname van het canvas waaruit fase 10 is gebouwd (13 dec 2026); bron van waarheid voor het uiterlijk van de hero en de overgangen."
- Kopieer `design/canvas-fase-10/assets/hero-brein.png` naar `src/assets/images/hero-brein.png`.
- Lees `CLAUDE.md`, `.claude/SOUL.md`, ADR-017 en de bovenste entry van `.claude/memory/session-log.md`. Lees daarnaast de huidige code van:
  - `src/sections/Hero.astro`, `src/scripts/motion/chapters/hero.ts`, `src/data/hero-chaos.ts`, `src/i18n/nl.ts` (blok `hero`);
  - `src/components/site/Chapter.astro`, `src/sections/{Missie,Werkwijze,Aanbod,Cases,OverMij,Contact}.astro`;
  - `src/scripts/motion/chapters/aanbod.ts`, `src/styles/components.css` (`.fl-grid-bg`, `.fl-dawn`), `src/styles/global.css` (`[data-theme]`).
- Bekijk de beelden in `design/canvas-fase-10/referentie/` voordat je begint.

---

## Stap 1 — ADR-018

**Create** `.claude/decisions/ADR-018-hero-brein-en-overgangen.md` (volg `ADR-TEMPLATE.md`):
- **Context:** het chaos-veld in de hero (fase 1–8) was een letterlijk beeld van rommelige processen. Na de herpositionering (ADR-016) wil Sander één rustig, professioneel beeld. Daarnaast voelden de harde randen tussen donker en licht abrupt, en het raster in de hero maakte de bovenkant druk.
- **Besluit:**
  - De hero krijgt een decoratieve illustratie (brein met een oranje lijn) als achtergrondlaag in plaats van het chaos-veld.
  - De hero heeft geen raster; in Missie komt het raster geleidelijk op.
  - Elke overgang tussen een donkere en een lichte sectie is een verloop van 2 × `--chapter-pad`, half in elke sectie (Contact → footer: helemaal in Contact).
  - `.fl-dawn` vervalt.
- **Gevolgen:**
  - `src/data/hero-chaos.ts` en de i18n-sleutels `hero.nodeIndex`, `hero.nodes` en `hero.nodesMobile` vervallen.
  - `hero.ts` animeert alleen nog de strook "Wat we doen".
  - `Chapter.astro` krijgt de props `edgeTop`, `edgeBottom` en `gridFadeIn`.
  - De oranje lijn in het beeld past bij het idee van de forge line. Het beeld is abstract, dus SOUL ("visuals zijn abstract") blijft gelden.

---

## Stap 2 — Hero (`Hero.astro`, `hero.ts`, `hero-chaos.ts`, `nl.ts`)

### 2a. Markup (`src/sections/Hero.astro`)

- **Imports:** haal `ProcessNode` en de import uit `../data/hero-chaos` weg. Voeg toe:
  ```ts
  import { Image } from 'astro:assets';
  import heroBrein from '../assets/images/hero-brein.png';
  ```
- **Section:** `class="hero fl-grid-bg"` → `class="hero"` (geen raster in de hero).
- **Beeldlaag:** zet als **eerste kind** van de `<section>`, vóór `.hero__inner`:
  ```astro
  <!-- Decoratief (ADR-018): brein als achtergrond, vloeit weg naar links en naar onder. -->
  <div class="hero__visual" aria-hidden="true">
    <Image
      src={heroBrein}
      alt=""
      widths={[600, 800, 1054]}
      sizes="(min-width: 900px) min(54vw, 800px), 150vw"
      loading="eager"
      decoding="async"
    />
  </div>
  ```
- **Weghalen:** het hele blok `<!-- Decoratief: dezelfde inhoud staat in de tekst. -->` met `.hero__chaos-wrap` (desktop) en het blok `.hero__chaos-mobile` (mobiel).
- **Blijft staan:** de strook `.hero__strip`, de tekst en `<ForgeLine part="start" />`.
- **Commentaar bovenaan:** "twee kolommen (tekst | chaos-veld)" → "één kolom tekst, met het breinbeeld als achtergrondlaag (ADR-018)".

### 2b. Opmaak (scoped `<style>` in `Hero.astro`)

**Weghalen:** `.hero__chaos-wrap`, `.hero__chaos`, `.hero__wires`, `.hero__chaos-mobile`, `:global(.hero__node)`, `:global(.hero__node--mobile)` en de twee media queries `min-width: 1100px` en `min-width: 1300px` (die zetten alleen `--chaos-scale`).

**Aanpassen:**
```css
.hero__inner {
  /* …bestaande regels… */
  position: relative;
  z-index: 1; /* tekst boven de beeldlaag */
}
@media (min-width: 900px) {
  .hero__inner {
    /* was: grid-template-columns: minmax(0, 1fr) auto; column-gap: var(--space-12); */
    grid-template-columns: minmax(0, 1fr);
  }
  /* Zonder tweede kolom zou de tekst over de hele breedte lopen; 740px houdt de kop op twee regels. */
  .hero__text {
    max-width: 740px;
  }
}
```

**Toevoegen:**
```css
/* Breinbeeld (ADR-018). Geen z-index, opacity of transform op .hero__visual: dan wordt het een eigen
   stacking context en mengt mix-blend-mode niet meer met de achtergrond van de hero. */
.hero__visual {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.hero__visual img {
  position: absolute;
  display: block;
  max-width: none;
  height: auto;
  /* De achtergrond van het beeld (#0e0e0e) is iets donkerder dan --surface (#111); lighten laat die wegvallen. */
  mix-blend-mode: lighten;
  /* Wegvloeien: links naar transparant, onder vóór de strook "Wat we doen". */
  mask-image:
    linear-gradient(to right, transparent 0%, #000 38%),
    linear-gradient(to bottom, transparent 0%, #000 14%, #000 72%, transparent 96%);
  mask-composite: intersect;
}
@media (min-width: 900px) {
  .hero__visual img {
    width: min(54vw, 800px);
    top: var(--space-6); /* 24px */
    /* Rechts uitgelijnd op het kader van 1440px; op bredere schermen schuift het niet naar de rand. */
    right: max(0px, calc(50% - 720px));
    opacity: 0.9;
    mask-image:
      linear-gradient(to right, transparent 0%, #000 42%),
      linear-gradient(to bottom, transparent 0%, #000 12%, #000 60%, transparent 88%);
  }
}
@media (max-width: 899px) {
  /* Mobiel: stil achtergrondbeeld rechtsboven, achter de kop. */
  .hero__visual img {
    width: 150%;
    top: var(--space-2); /* 8px */
    right: -55%;
    opacity: 0.4;
  }
}
```
Gebruik `mask-image` en `mask-composite` zonder `-webkit-` (Lightning CSS/Tailwind voegt prefixen toe). Controleer in de build dat `-webkit-mask-composite: source-in` erin komt. Zo niet, schrijf beide vormen uit, zoals het canvas doet.

**Controle:** op 1440 × 900 en 1280 × 800 past alles nog boven de vouw: kop op 2 regels, strook "Wat we doen" en het beginpunt van de forge line zichtbaar. Het beeld begint op 1440 rond x = 660 en op 1280 rond x = 590; het is daar nog doorzichtig.

### 2c. Beweging (`src/scripts/motion/chapters/hero.ts`)

- Haal alles na het `services`-blok weg: de `hero-chaos`-root, het zweven van de nodes, de lopende stippellijnen en de `ScrollTrigger.create` om te pauzeren.
- Verwijder de import van `ScrollTrigger` als die daarna ongebruikt is. Het `scrollTrigger:`-object in `gsap.from` blijft werken, want de plugin is al geregistreerd in `motion/index.ts`. Controleer dat.
- Nieuw commentaar bovenaan: `// 01 · Hero: de strook "Wat we doen" fadet eenmalig in. Het breinbeeld staat stil (ADR-018).`

### 2d. Data en teksten

- **Delete** `src/data/hero-chaos.ts`.
- `src/i18n/nl.ts`, blok `hero`: verwijder `nodeIndex`, `nodes` en `nodesMobile`, inclusief de twee commentaarregels erboven. Als het i18n-type met de hand is geschreven (niet afgeleid van `nl`), haal ze daar ook weg.
- `src/data/CLAUDE.md`: verwijder de regel over `hero-chaos.ts`.

---

## Stap 3 — Overgangen licht ↔ donker (`Chapter.astro`, `components.css`, secties)

### 3a. CSS (`src/styles/components.css`)

**Weghalen:** het blok `.fl-dawn` / `html.forge-js .fl-dawn` (inclusief het commentaar "Het licht gaat aan").

**Toevoegen** in een nieuw blok onderaan, na de fase 9-aanvullingen. Dit is letterlijk de CSS die in de lokale test hetzelfde beeld gaf als het canvas; ook in `design/canvas-fase-10/assets/overgangen.css`:

```css
/* ======================================================================
   Site-aanvullingen fase 10: overgangen licht/donker en raster in Missie (ADR-018)
   ====================================================================== */

/* Elke overgang is 2 x --chapter-pad hoog: de eerste helft onderaan de donkere sectie, de tweede helft
   bovenaan de lichte (en andersom). De verlooplagen liggen onder het raster en vullen alleen de padding,
   dus nooit achter tekst. Verloop = smoothstep in 6 stappen (uitgerekend, niet op het oog gekozen). */
.fl-edge {
  --edge-top: none;
  --edge-bottom: none;
  background-image:
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px),
    var(--edge-top),
    var(--edge-bottom);
  background-size: 48px 48px, 48px 48px, 100% var(--chapter-pad), 100% var(--chapter-pad);
  background-position: -1px -1px, -1px -1px, top left, bottom left;
  background-repeat: repeat, repeat, no-repeat, no-repeat;
}
/* Donkere sectie, licht hoofdstuk eronder: onderste helft van de overgang (donker -> 50%). */
.fl-edge--bottom-to-light { --edge-bottom: linear-gradient(to bottom, color-mix(in srgb, var(--werkplaatswit) 0.0%, var(--smeedzwart)) 0.0%, color-mix(in srgb, var(--werkplaatswit) 2.0%, var(--smeedzwart)) 16.7%, color-mix(in srgb, var(--werkplaatswit) 7.4%, var(--smeedzwart)) 33.3%, color-mix(in srgb, var(--werkplaatswit) 15.6%, var(--smeedzwart)) 50.0%, color-mix(in srgb, var(--werkplaatswit) 25.9%, var(--smeedzwart)) 66.7%, color-mix(in srgb, var(--werkplaatswit) 37.6%, var(--smeedzwart)) 83.3%, color-mix(in srgb, var(--werkplaatswit) 50.0%, var(--smeedzwart)) 100.0%); }
/* Donkere sectie, licht hoofdstuk erboven: bovenste helft (50% -> donker). */
.fl-edge--top-from-light { --edge-top: linear-gradient(to bottom, color-mix(in srgb, var(--werkplaatswit) 50.0%, var(--smeedzwart)) 0.0%, color-mix(in srgb, var(--werkplaatswit) 37.6%, var(--smeedzwart)) 16.7%, color-mix(in srgb, var(--werkplaatswit) 25.9%, var(--smeedzwart)) 33.3%, color-mix(in srgb, var(--werkplaatswit) 15.6%, var(--smeedzwart)) 50.0%, color-mix(in srgb, var(--werkplaatswit) 7.4%, var(--smeedzwart)) 66.7%, color-mix(in srgb, var(--werkplaatswit) 2.0%, var(--smeedzwart)) 83.3%, color-mix(in srgb, var(--werkplaatswit) 0.0%, var(--smeedzwart)) 100.0%); }
/* Lichte sectie, donker erboven: tweede helft (50% -> licht). */
.fl-edge--top-from-dark { --edge-top: linear-gradient(to bottom, color-mix(in srgb, var(--werkplaatswit) 50.0%, var(--smeedzwart)) 0.0%, color-mix(in srgb, var(--werkplaatswit) 62.4%, var(--smeedzwart)) 16.7%, color-mix(in srgb, var(--werkplaatswit) 74.1%, var(--smeedzwart)) 33.3%, color-mix(in srgb, var(--werkplaatswit) 84.4%, var(--smeedzwart)) 50.0%, color-mix(in srgb, var(--werkplaatswit) 92.6%, var(--smeedzwart)) 66.7%, color-mix(in srgb, var(--werkplaatswit) 98.0%, var(--smeedzwart)) 83.3%, color-mix(in srgb, var(--werkplaatswit) 100.0%, var(--smeedzwart)) 100.0%); }
/* Lichte sectie, donker eronder: eerste helft (licht -> 50%). */
.fl-edge--bottom-to-dark { --edge-bottom: linear-gradient(to bottom, color-mix(in srgb, var(--werkplaatswit) 100.0%, var(--smeedzwart)) 0.0%, color-mix(in srgb, var(--werkplaatswit) 98.0%, var(--smeedzwart)) 16.7%, color-mix(in srgb, var(--werkplaatswit) 92.6%, var(--smeedzwart)) 33.3%, color-mix(in srgb, var(--werkplaatswit) 84.4%, var(--smeedzwart)) 50.0%, color-mix(in srgb, var(--werkplaatswit) 74.1%, var(--smeedzwart)) 66.7%, color-mix(in srgb, var(--werkplaatswit) 62.4%, var(--smeedzwart)) 83.3%, color-mix(in srgb, var(--werkplaatswit) 50.0%, var(--smeedzwart)) 100.0%); }
/* Lichte sectie direct boven de footer: de hele overgang (licht -> donker); de footer is te laag voor een helft (B5). */
.fl-edge--bottom-to-footer { --edge-bottom: linear-gradient(to bottom, color-mix(in srgb, var(--werkplaatswit) 100.0%, var(--smeedzwart)) 0.0%, color-mix(in srgb, var(--werkplaatswit) 92.6%, var(--smeedzwart)) 16.7%, color-mix(in srgb, var(--werkplaatswit) 74.1%, var(--smeedzwart)) 33.3%, color-mix(in srgb, var(--werkplaatswit) 50.0%, var(--smeedzwart)) 50.0%, color-mix(in srgb, var(--werkplaatswit) 25.9%, var(--smeedzwart)) 66.7%, color-mix(in srgb, var(--werkplaatswit) 7.4%, var(--smeedzwart)) 83.3%, color-mix(in srgb, var(--werkplaatswit) 0.0%, var(--smeedzwart)) 100.0%); }

/* Raster komt op in Missie: de hero heeft geen raster; hier fadet het van niets (boven) naar vol (op 70%).
   Het raster staat op een ::before met een masker, omdat een achtergrondlaag zelf geen masker kan krijgen.
   isolation houdt de z-index: -1 binnen de sectie (boven haar eigen achtergrond, onder de inhoud). */
.chapter--grid-fade-in {
  isolation: isolate;
}
.chapter--grid-fade-in::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 48px 48px;
  background-position: -1px -1px;
  mask-image: linear-gradient(to bottom, transparent 0%, rgb(0 0 0 / 0.15) 20%, rgb(0 0 0 / 0.5) 40%, rgb(0 0 0 / 0.85) 58%, #000 70%);
}
```

Waarom dit werkt:
- **De kleur van de sectie zelf** komt uit `[data-theme] { background: var(--surface) }` (`global.css`, laag `base`). `components.css` zit in de laag `components` en wint dus.
- **Geen gevecht met `.fl-grid-bg`:** een sectie met overgang krijgt `fl-edge` in plaats van `fl-grid-bg` (zie 3b), dus `background-image` wordt maar één keer gezet.
- **Het verloop gebruikt `--smeedzwart` en `--werkplaatswit`, niet `--surface`.** Die twee zijn in beide thema's gelijk; `--surface` wisselt per thema.
- **Mobiel:** `--chapter-pad` is daar 96px, dus de overgang schaalt vanzelf mee.

### 3b. `src/components/site/Chapter.astro`

Nieuwe props:
```ts
/** Overgang aan de bovenrand (ADR-018): 'from-light' = donkere sectie onder een lichte; 'from-dark' = lichte onder een donkere. */
edgeTop?: 'from-light' | 'from-dark';
/** Overgang aan de onderrand: 'to-light' / 'to-dark' = halve overgang; 'to-footer' = hele overgang naar de donkere footer. */
edgeBottom?: 'to-light' | 'to-dark' | 'to-footer';
/** Missie: raster komt geleidelijk op in plaats van direct vol. */
gridFadeIn?: boolean;
```
Class-lijst (vervangt de huidige `class:list`):
```astro
class:list={[
  'chapter',
  gridFadeIn ? 'chapter--grid-fade-in' : edgeTop || edgeBottom ? 'fl-edge' : 'fl-grid-bg',
  edgeTop && `fl-edge--top-${edgeTop}`,
  edgeBottom && `fl-edge--bottom-${edgeBottom}`,
  { 'chapter--end': end },
  className,
]}
```
(`gridFadeIn` en `edge*` komen niet samen voor; zet daar een korte opmerking bij.) Werk het commentaar bovenaan bij en de props-tabel in `src/components/CLAUDE.md`.

### 3c. Gebruik in de secties

| Sectie | Thema | Props |
|---|---|---|
| `Missie.astro` | donker | `gridFadeIn` |
| `Werkwijze.astro` | donker | `edgeBottom="to-light"` |
| `Aanbod.astro` | licht | `edgeTop="from-dark" edgeBottom="to-dark"` |
| `Cases.astro` | donker | `edgeTop="from-light"` |
| `OverMij.astro` | donker | `edgeBottom="to-light"` |
| `Contact.astro` | licht | `edgeTop="from-dark" edgeBottom="to-footer"` |

- **`Aanbod.astro`:** verwijder het `fl-dawn`-element en het commentaar erboven.
- **`Werkwijze.astro`:** als de sectie een eigen `background-color` of `background` zet (in het canvas staat `--smeedzwart` als handmatige aanpassing), laat `background-color` staan. Een `background`-shorthand zou de verlooplaag wissen: maak er `background-color` van.

### 3d. `src/scripts/motion/chapters/aanbod.ts`

Verwijder de `dawn`-query en het `gsap.to(dawn, …)`-blok. Pas het commentaar bovenaan aan: alleen "de drie kaarten komen binnen (fade + 16px omhoog)". De kaartenanimatie blijft ongewijzigd.

---

## Stap 4 — Documentatie

- `CLAUDE.md`: huidige fase → **Fase 10 — Hero en overgangen** (zie `.claude/docs/`). Kopieer dit plan naar `.claude/docs/fase-10-hero-en-overgangen.md` en zet het in `.claude/docs/README.md`.
- `docs/storyboard.md`:
  - Hero (de regels over het chaos-veld, ±r. 61–62): vervang door "Rechts het breinbeeld als achtergrondlaag (ADR-018), wegvloeiend naar links en onder; geen raster in de hero."
  - Mobiel (±r. 96): "Hero: `display` 44/48, breinbeeld als stille achtergrond rechtsboven (40%)."
  - Voeg een korte paragraaf "Overgangen" toe met de tabel uit 3c.
- `docs/content-nl.md`: verwijder de rijen `hero.nodes` en `hero.nodeIndex` en de zin over de drie mobiele chaos-nodes.
- `.claude/memory/session-log.md`: nieuwe entry bovenaan.

---

## Tests

### Aanpassen

- `tests/unit/i18n.test.ts`: verwijder de import uit `hero-chaos` en de tests `chaos nodes match` en `mobile hero nodes`.
- `tests/e2e/canvas-ronde.spec.ts`: de test `hero tiles radius 16 at …` vervalt (er zijn geen tegels meer). Vervang hem door de breinbeeld-test hieronder. De knoppen- en markeringstests blijven.
- `tests/e2e/sections.spec.ts`, test `mobile layout`: `#chaos .fl-node:visible` heeft 3 → `#chaos .hero__visual img` is zichtbaar. De controle op horizontaal scrollen blijft; die bewaakt de `width: 150%` van het mobiele beeld.
- Zoek met `grep -rn "dawn\|hero-chaos\|chaos-wrap\|hero__node" tests src` naar resten.

### Nieuw: `tests/e2e/hero-en-overgangen.spec.ts`

```ts
// Fase 10 (ADR-018): breinbeeld in de hero, geen raster in de hero, raster komt op in Missie, overgangen licht/donker.
```
1. **Breinbeeld** (1440 × 900 en 390 × 844):
   - `#chaos .hero__visual` heeft `aria-hidden="true"`;
   - de `img` erin heeft `alt=""`, is zichtbaar, `mix-blend-mode` is `lighten`;
   - `#chaos .fl-node` telt 0.
2. **Kop op twee regels** bij 1440 × 900 en 1280 × 800: de hoogte van `#chaos h1` ≤ 2 × de computed `line-height` + 2px. Op dezelfde maten is de onderkant van `.hero__services` < `innerHeight`.
3. **Geen raster in de hero:** de computed `backgroundImage` van `#chaos` is `none`.
4. **Raster in Missie:**
   - `#missie` heeft de class `chapter--grid-fade-in`;
   - `getComputedStyle(#missie, '::before')` geeft een `backgroundImage` met `linear-gradient` en een `maskImage` (of `webkitMaskImage`) die niet `none` is.
5. **Overgangen:** per sectie de verwachte classes uit de tabel in 3c. Voor `#aanbod` en `#contact` bevat de computed `backgroundImage` vier lagen (tel `linear-gradient(` ≥ 4).
6. **Geen dawn meer:** `.fl-dawn` telt 0.

### Draaien

`npm run test`, `npm run test:e2e`, Lighthouse (≥ 0,95 op beide profielen) en axe. Het verloop zit alleen in de padding, dus het tekstcontrast verandert niet. Een fout van axe op Aanbod of Contact betekent dat er tekst in de overgang staat: los dat op in de padding, niet in de kleuren.

---

## Acceptatiecriteria

- [ ] Hero op 1440 × 900 en 1280 × 800 ziet eruit als `referentie/desktop-01-hero.jpg` en `desktop-01-hero-1280.jpg`:
  - het brein rechts, wegvloeiend naar links en vóór de strook "Wat we doen";
  - kop op twee regels;
  - geen raster.
- [ ] Hero mobiel ziet eruit als `referentie/mobiel-01-hero.jpg`:
  - brein als stille achtergrond rechtsboven;
  - geen horizontaal scrollen.
- [ ] Hero → Missie ziet eruit als `referentie/desktop-02-hero-naar-missie.jpg`: het raster komt geleidelijk op, zonder harde rand.
- [ ] De vier overgangen (Aanpak → Aanbod, Aanbod → Business cases, Over mij → Contact, Contact → footer) zien eruit als `referentie/desktop-overgang-*.jpg` en `mobiel-overgang-*.jpg`:
  - geen harde rand;
  - geen tekst in het verloop.
- [ ] Werkt zonder JavaScript: alles hierboven is statische CSS.
- [ ] `hero-chaos.ts`, `.fl-dawn` en de i18n-sleutels voor de nodes zijn weg; er verwijst niets meer naar.
- [ ] Alle tests groen; Lighthouse ≥ 0,95; axe zonder fouten.

---

## Samenvatting

| Bestand | Actie |
|---|---|
| `design/canvas-fase-10/` | Nieuw: momentopname van het canvas + `assets/` + `referentie/` |
| `src/assets/images/hero-brein.png` | Nieuw (uit het pakket) |
| `.claude/decisions/ADR-018-hero-brein-en-overgangen.md` | Nieuw |
| `src/sections/Hero.astro` | Chaos-veld weg, breinbeeld erin, geen raster, tekst max 740px |
| `src/scripts/motion/chapters/hero.ts` | Alleen nog de strook "Wat we doen" |
| `src/data/hero-chaos.ts` | Verwijderd |
| `src/i18n/nl.ts` | `hero.nodeIndex`, `hero.nodes` en `hero.nodesMobile` weg |
| `src/styles/components.css` | `.fl-dawn` weg; nieuw blok `.fl-edge*` en `.chapter--grid-fade-in` |
| `src/components/site/Chapter.astro` | Props `edgeTop`, `edgeBottom` en `gridFadeIn` |
| `src/sections/{Missie,Werkwijze,Aanbod,Cases,OverMij,Contact}.astro` | Props volgens tabel 3c; `fl-dawn` uit Aanbod |
| `src/scripts/motion/chapters/aanbod.ts` | Dawn-scrub weg |
| `CLAUDE.md`, `docs/storyboard.md`, `docs/content-nl.md`, `src/data/CLAUDE.md`, `src/components/CLAUDE.md`, `.claude/docs/` | Bijgewerkt |
| `tests/unit/i18n.test.ts`, `tests/e2e/{canvas-ronde,sections}.spec.ts` | Aangepast |
| `tests/e2e/hero-en-overgangen.spec.ts` | Nieuw |
