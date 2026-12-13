# Module: sections

**Verantwoordelijkheid:** de zeven hoofdstukken van de one-pager, elk één `<section>` met anker-id. Niet: losse pagina's (dat is `src/pages/`), gedrag (dat is `src/scripts/`).
**Fase:** 2 — ✓ (fase 3 voegt gedrag toe aan Werkwijze en Contact; fase 7 vervangt Inzicht/Standaard/Automatisch/Oordeel door Werkwijze, [ADR-015](../../.claude/decisions/ADR-015-verhaal-inkorten.md))

## Inventaris

| Bestand | Anker | Artboard | Thema |
|---|---|---|---|
| `Hero.astro` | `#chaos` | `design/storyboard/Main.dc.html` (+ `MobielHero`) | donker |
| `Werkwijze.astro` | `#werkwijze` | `design/canvas-fase-9/` (fase 9; spec in `docs/storyboard.md`) | donker |
| `Missie.astro` | `#missie` | geen (fase 8) | donker |
| `Aanbod.astro` | `#aanbod` | `Aanbod.dc.html` (+ `MobielAanbod`) | licht |
| `Cases.astro` | `#cases` | geen (fase 8) | donker |
| `OverMij.astro` | `#over-mij` | `design/canvas-fase-9/` (fase 9; terug van vóór fase 8) | donker |
| `Contact.astro` | `#contact` | `Contact.dc.html` | licht |

`Inzicht.astro`, `Standaard.astro`, `Automatisch.astro`, `Oordeel.astro` bestonden tot fase 7 (ankers `#inzicht`/`#standaard`/`#automatisch`/`#oordeel`); vervangen door `Werkwijze.astro`. `BaseLayout.astro` herschrijft die oude hashes naar `#werkwijze`, de fase-8-stappen (`#verkennen`/`#kaart`/`#score`/`#advies`) ook naar `#werkwijze`, en `#team` (fase 8) naar `#over-mij`. Missie en Cases gebruiken `class="chapter--compact"` (layout.css) en `data-motion-item` op alles wat eenmalig infadet.

### Werkwijze.astro

Drie kaarten (`wk-tiles` > `fl-card fl-card--line wk-tile[data-step]`): `analyse`, `beoordeling`, `advies` ([ADR-017](../../.claude/decisions/ADR-017-canvas-ronde.md)). Elke kaart is `.wk-tile__text` + `.wk-tile__media`; vanaf 900px naast elkaar, `beoordeling` gespiegeld (`.wk-tile--flip`). Elke kaart toont een illustratie (`src/assets/images/aanpak-{analyse,beoordeling,advies}.png`, via `<Image>`, `alt=""`: decoratief, de tekst draagt de inhoud); de oordelenlijst en de opleveringenstapel zijn daarvoor vervallen (ADR-017, aanvulling). `Chapter.astro`'s `rail`-slot bevat drie `fl-tick`s (`data-forge-tick`), alleen zichtbaar onder `html.forge-js`; `werkwijze.ts` zet hun hoogte en `[data-lit]`.

### OverMij.astro

Persoonlijke sectie, bewust in de ik-vorm (ADR-017). Portret uit `src/assets/images/sander-portrait-tijdelijk.jpg`, e-mail uit `site.personalEmail`, teksten uit `t().overMij` (`personName` is de persoonsnaam; `name` is de hoofdstuknaam).

## Vaste structuur van elke sectie (behalve Hero)

Deze structuur zit in **`src/components/site/Chapter.astro`** (props `id`, `num`, `theme`, `name`, `title`, `lead?`, `end?`); een sectie levert alleen de inhoud onder de kop als slot. Chapter rendert ook de tick in de rail en `data-forge-anchor="chapter"`. Wat hij rendert:

```astro
<section id="aanbod" class="chapter" data-chapter="03" data-theme="light" aria-labelledby="aanbod-title">
  <div class="chapter__inner">
    <div class="chapter__rail" aria-hidden="true"></div>       <!-- kolom 1: plek voor de forge line -->
    <p class="chapter__num chapter__name">Aanbod</p>             <!-- kolom 2: hoofdstuknaam -->
    <div class="chapter__body">                                 <!-- kolom 3 -->
      <SectionHeader title={…} lead={…} titleId="aanbod-title" />
      <div class="chapter__visual" data-motion="aanbod">…</div>
    </div>
  </div>
</section>
```
- `data-chapter` en `data-motion` zijn de haakjes voor `src/scripts/motion/`. Gebruik geen andere selectors voor animatie.
- Kolom 2 van `chapter__inner` bevat sinds fase 9 de **hoofdstuknaam** (`.chapter__name`, ADR-017) op de plek van het oude oranje nummer, op dezelfde rij als de kop. Er staat geen kicker meer boven de kop; `num` is alleen nog `data-chapter`.
- **`rail`-slot (fase 7):** `Chapter.astro` heeft ook een named slot `rail`, leeg bij de meeste hoofdstukken. Werkwijze gebruikt hem voor drie extra `fl-tick`s (één per kaart), zodat een hoofdstuk met meerdere stappen zijn eigen rail-markeringen kan toevoegen zonder de chapter-shell over te typen.

## Ontwerpkeuzes
- **Board → flow-layout.** De absolute posities in de artboards worden flex/grid met de tussenruimtes van het board (bijv. nodes 218px uit elkaar → `gap` = 218 − 168 = 50px; gebruik `var(--space-12)` = 48px). Doel: op 1440 breed binnen ± 32px gelijk aan het board.
- **Hero is de uitzondering:** twee kolommen (tekst | chaos-veld) zonder rail en zonder nummer. Het chaos-veld is het enige element met absolute posities binnen een vaste doos van 600 × 580 (schaalt mee met `aspect-ratio` en een `scale()` onder 1280px). Coördinaten in `src/data/hero-chaos.ts`.
- **Lijnen tussen nodes** zijn inline SVG (`aria-hidden`), gepositioneerd binnen dezelfde container als de nodes. Gebruik `viewBox` in dezelfde px-maat als de container zodat de board-coördinaten één-op-één bruikbaar zijn.
- **Voorbeeldlabels** ("Voorbeeld · …") waren verplicht in de oude Automatisch en Oordeel (fase 2–6). Sinds fase 7 (ADR-015) heeft Werkwijze bewust géén voorbeeldlabel en géén verzonnen getallen: abstract in plaats van één bedrijfsvoorbeeld.
- **Mobiel (< 900px):** één kolom; rail-kolom 16px met lijn op x = 16; naam boven de kop; rijen nodes worden stapels; zie `docs/storyboard.md` → Mobiel.

## Haakjes voor beweging (fase 4, uitgebreid in fase 7)
- `data-motion="…"` op het blok van elk hoofdstuk (Werkwijze: `data-motion="step-…"` per kaart); motion zoekt daarbinnen op klasse.
- **Aanbod:** `.fl-dawn` (`data-motion="dawn"`, `data-theme="light"`) hangt boven de sectie, over de onderrand van Werkwijze: een verloop naar licht, ter hoogte van de hoofdstuk-padding (niet 30vh zoals het plan: dat zou over het verdict-blok vallen). Alleen zichtbaar onder `forge-js`.

## Zoals gebouwd (fase 2, Werkwijze toegevoegd in fase 7)
- **Breekpunten per sectie.** Onder 900px mobiel. Contact en de dienstenladder (Aanbod) vallen terug op de stapel onder **1200px**: daaronder is de inhoudskolom (1260 − 48 − 200) te smal. Op 1440 is de inhoudskolom 1012px, niet de 1060 van het board.
- **Sectiespecifieke layout** staat in een scoped `<style>` in de sectie; gedeelde patronen (`.fl-columns`, badge, profiel, `.fl-next`) in `components.css`.
- **Hero:** chaos-veld is een vaste doos van 600 × 580 met `scale()` per breekpunt (0,62 / 0,7 / 0,8); geen container-query-deling (Firefox kan geen lengte door lengte delen). Mobiel: drie nodes in een doos van 334 × 200, labels uit `hero.nodesMobile` (eigen, kortere lijst, niet een subset van `hero.nodes`).
- **Forge line:** `ForgeLine part="start"` in de Hero (vierkant + scroll-cue, lijn naar de onderrand), `part="end"` in Contact (L-vormige haak naar de verzendknop; `Chapter end` knipt hem af met `overflow: clip` en verbergt de eigen rail).
- **Werkwijze:** drie kaarten met tekst en illustratie, met en zonder JS gelijk (fase 9; de klikkaart, `verdict.ts` en de oordelenlijst bestaan niet meer).
- **Tekst met inline link** (privacy-checkbox): op één regel houden met `<!-- prettier-ignore -->`, anders komt er een spatie vóór de punt.

## Afhankelijkheden
- Gebruikt: `src/components/ui/*`, `src/components/site/{Chapter,ForgeLine}.astro`, `src/i18n`, `src/data/*`.
- Gebruikt door: `src/pages/index.astro`.
