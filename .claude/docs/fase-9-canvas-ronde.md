# Fase 9 — Canvas-ronde: hoofdstuknamen, Aanpak in drie kaarten, Over mij terug, rondere vormen

**Wat deze fase oplevert:** de site op `main` krijgt de aanpassingen die Sander op 11–13 december 2026 in het Claude Design-canvas heeft gemaakt. Dat zijn vier dingen:
1. De oranje hoofdstuknummers worden hoofdstuknamen.
2. "Aanpak" wordt drie brede kaarten in de stijl van de Missie-kaarten.
3. "Team" maakt weer plaats voor de persoonlijke sectie "Over mij" van vóór fase 8.
4. De vormen worden ronder: knoppen radius 5, de tegels in de hero radius 16 en alle markeringsvierkantjes worden rondjes.

**Bron van waarheid:** het canvas *Forgeline website (main)*, vastgelegd in `design/canvas-fase-9/` (zie stap 0). De map `referentie/` bevat per sectie een beeld op desktop en mobiel. Wat in dit plan niet staat, ziet eruit zoals op die beelden. Alle teksten in dit plan zijn definitief; neem ze letterlijk over.

**Blijft ongewijzigd:** de hero (behalve radius van tegels en knop), de kernzin, Missie (behalve de hoofdstuknaam), Aanbod (behalve hoofdstuknaam en knop), Business cases, Contact, de footer, het menu (behalve "Team" → "Over mij"), subpagina's, visitekaart, de forge line en de scroll-animaties in de rest van de pagina, en de Lighthouse-gate.

**Buiten scope:** nieuwe foto's, Engelse versie, het designsystem-artifact in Claude Design zelf bijwerken (alleen `design/design-system/tokens.json` in de repo).

---

## Beslispunten (staan op een default)

| # | Punt | Default in dit plan | Waarom |
|---|---|---|---|
| B1 | Welke knoppen radius 5 | **Alle** `.fl-btn` (behalve de link-variant), dus ook "Vraag een audit aan", de verzendknop en de knoppen op subpagina's | In het canvas zijn alle drie de zichtbare primaire knoppen 5 gemaakt; één regel houdt het consequent |
| B2 | Rail-ticks per stap in Aanpak | Blijven, maar nu drie (één per kaart) | Het canvas is statisch; het scroll-gevoel langs de lijn wil Sander houden |
| B3 | Klikbare oordeel-kaart | Wordt een **statische lijst** van vier situaties met hun oordeel; `verdict.ts` vervalt | Zo staat het in het canvas: "alleen de gebeurtenis en wat we ermee doen" |
| B4 | Over mij in ik-vorm met "Oprichter" | Bewuste uitzondering op ADR-016 binnen `#over-mij` | Sander wil zijn persoonlijke verhaal terug zoals het was |
| B5 | Procesnodes in "Advies" | Houden radius 2 | Alleen de tegels in de hero zijn rond gemaakt |
| B6 | Achtergrond van Aanpak | Geen wijziging | De handmatige aanpassing in het canvas (`--smeedzwart`) is gelijk aan de huidige achtergrond |

---

## Paginaopbouw na deze fase

| # | Anker | Sectie | Naam in de hoofdstukkolom | Thema |
|---|---|---|---|---|
| 01 | `#chaos` | Hero | — | donker |
| 02 | `#missie` | Missie | Missie | donker |
| 03 | `#werkwijze` | Aanpak | Aanpak | donker |
| 04 | `#aanbod` | Aanbod | Aanbod | licht |
| 05 | `#cases` | Business cases | Business cases | donker |
| 06 | `#over-mij` | Over mij (**vervangt `#team`**) | Over mij | donker |
| 07 | `#contact` | Contact | Contact | licht |

Menu: **Missie · Aanpak · Aanbod · Business cases · Over mij** + knop **Kennismaken**.

---

## Stap 0 — Branch, snapshot en inventaris

- Branch `fase-9-canvas-ronde`.
- Pak `canvas-fase-9.zip` (meegeleverd) uit in de repo als `design/canvas-fase-9/`. Voeg een regel toe aan `design/README.md`: "`canvas-fase-9/`: momentopname van het canvas waaruit fase 9 is gebouwd (13 dec 2026); bron van waarheid voor fase 9."
- Lees `CLAUDE.md`, `.claude/SOUL.md`, ADR-015, ADR-016, de bovenste entry van `.claude/memory/session-log.md`, en de huidige code van:
  - `src/components/site/Chapter.astro`, `src/components/ui/SectionHeader.astro`, `src/sections/*.astro`;
  - `src/scripts/motion/chapters/*`, `src/scripts/verdict.ts`, `src/data/verdicts.ts`, `src/data/team.ts`;
  - `src/i18n/nl.ts`, `src/layouts/BaseLayout.astro`, `src/styles/{tokens,components,layout}.css`, `src/components/site/ForgeLine.astro`.
- Bekijk de beelden in `design/canvas-fase-9/referentie/` voordat je begint.

---

## Stap 1 — ADR-017, SOUL en designsystem

**Create** `.claude/decisions/ADR-017-canvas-ronde.md`:
- *Context:* na fase 8 heeft Sander de site bijgesteld in Claude Design (canvas, snapshot in `design/canvas-fase-9/`).
- *Beslissing:* de vier punten uit de intro, plus B1–B6.
- *Gevolg:*
  - Vervangt uit ADR-016: de Team-sectie (nu Over mij), en het verbod op eigendomstaal en ik-vorm **binnen `#over-mij`**. Elders blijft de wij-vorm.
  - Vervangt uit ADR-015/016: de stap-opbouw van Aanpak.
  - Wijzigt de huisstijlregel "hoekig, nooit groter dan 4px": knoppen 5px, hero-tegels 16px en markeringen rond.

**Edit** `.claude/SOUL.md`:
- *Niet-onderhandelbaar:* "Geen eigendomstaal of functietitels voor teamleden" → "Geen eigendomstaal of functietitels voor teamleden; uitzondering: de persoonlijke sectie Over mij (ADR-017)."
- *Documentatietoon:* "wij-vorm" → "wij-vorm; alleen Over mij staat in de ik-vorm".
- Voeg toe bij de vormregels: "Knoppen radius 5px, hero-tegels 16px, markeringen (opsomming, menu, scroll-lijn) rond. Kaarten en panelen blijven 4px."

**Edit** `design/design-system/tokens.json`, onderdeel `radius`:
- *note* wordt: "Overwegend strak. Kaarten en panelen 4px; knoppen 5px; hero-tegels 16px; markeringen rond (ADR-017)."
- Voeg drie tokens toe:
  - `radius-btn`: `5px`, gebruik "Knoppen."
  - `radius-tile`: `16px`, gebruik "Tegels in het chaos-veld van de hero."
  - `radius-full`: `999px`, gebruik "Markeringen: opsomming, menu, ticks en kop van de forge line."
- Pas het gebruik van `radius-sm` aan: "Invoervelden, badges, processtappen."

Draai daarna `npm run tokens` en controleer dat `src/styles/tokens.css` de drie nieuwe variabelen heeft. Breid `tests/unit/sync-tokens.test.ts` uit: `--radius-btn: 5px`, `--radius-tile: 16px` en `--radius-full: 999px` staan in de gegenereerde CSS.

---

## Stap 2 — Rondere vormen (`components.css`, `Hero.astro`, `ForgeLine.astro`)

**Waarom:** in het canvas zijn de knoppen, de hero-tegels en alle markeringsvierkantjes ronder gemaakt.

| Wat | Waar | Wijziging |
|---|---|---|
| Alle knoppen | `.fl-btn` in `components.css` | `border-radius: var(--radius-btn)`. De link-variant (`.fl-btn--link`) houdt `var(--radius-0)`. |
| Tegels in het chaos-veld (desktop en mobiel) | `:global(.hero__node)` in `Hero.astro` | `border-radius: var(--radius-tile)` |
| Opsommingstekens Aanbod | `.fl-service__list li::before` | `border-radius: var(--radius-full)` |
| Menu-markeringen | `.fl-nav__chapters a::before`, `.fl-nav__menu-list a::before` | idem |
| Label-vierkantjes (o.a. 01–04 in de hero, "Scroll · volg de lijn") | `.fl-tag::before` | idem |
| Ticks op de rail en het startpunt | `.fl-tick` (dekt ook `.chapter__tick`, `.fl-forge-start__tick`, `.chapter__end`, `.wk-tick`) | idem |
| Kop van de forge line (met JS) | `<rect class="fl-forge__head">` in `ForgeLine.astro` | `rx="6" ry="6"` (cirkel van 12px). Controleer dat het script dat de kop verplaatst nog `x`/`y` zet en niet `width`/`height` overschrijft. |

Zet de markeringsregels bij elkaar in één blok onderaan de markeringssectie van `components.css`, met de opmerking `/* Markeringen rond (ADR-017) */`.

Zoek ook naar knoppen of markeringen met een eigen radius in componentstijlen (`grep -rn "radius" src/sections src/components`) en laat die de nieuwe tokens volgen. Kaarten (`radius-md`) blijven 4px.

---

## Stap 3 — Hoofdstuknamen in plaats van nummers (`Chapter.astro`, `SectionHeader.astro`, `layout.css`, `nl.ts`)

**Waarom:** Sander wil op de plek van het oranje getal de naam van het hoofdstuk. Het kleine label boven de kop (kicker) zou dan dubbel zijn en vervalt.

**`Chapter.astro`:**
- De prop `kicker` vervalt; er komt een verplichte prop `name: string` bij. `num` blijft bestaan, maar alleen voor `data-chapter`; het nummer wordt niet meer getoond.
- Vervang
  ```astro
  <div class="fl-numeral chapter__num" aria-hidden="true">{num}</div>
  ```
  door
  ```astro
  <p class="chapter__num chapter__name">{name}</p>
  ```
  Niet meer `aria-hidden`: de naam is nu zichtbare tekst.
- Geef `SectionHeader` geen kicker meer mee.

**`SectionHeader.astro`:** maak `kicker` optioneel en render de `<p class="fl-kicker">` alleen als er een kicker is. Werk het commentaar bovenin bij: "In hoofdstukken staat de naam in kolom 2 (`.chapter__name`); een kicker is alleen nog voor losse koppen."

**CSS (in `layout.css`, bij `.chapter__num`):**
```css
.chapter__name {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 30px;
  line-height: 34px;
  letter-spacing: -0.01em;
  color: var(--forge);
  overflow-wrap: normal;
}
[data-theme='light'] .chapter__name {
  color: var(--ink);
}
@media (min-width: 900px) {
  .chapter__name {
    padding-right: var(--space-4); /* "Business cases" breekt op twee regels binnen de kolom van 160px */
  }
}
```
De kolomindeling (`grid-column`/`grid-row` van `.chapter__num`) blijft gelijk; daardoor verschuift er verder niets, ook niet in Aanbod.

**`nl.ts`:** hernoem in elk hoofdstuk `kicker` naar `name`:
- `missie.name: 'Missie'`
- `werkwijze.name: 'Aanpak'`
- `aanbod.name: 'Aanbod'`
- `cases.name: 'Business cases'`
- `overMij.name: 'Over mij'` (stap 5)
- `contact.name: 'Contact'`

`hero.kicker` en de `kicker`s van de drie ServiceCards in Aanbod ("Instap", "Bouwen", "Onderhoud") blijven.

Pas alle `<Chapter>`-aanroepen aan: `name={d.name}` en geen `kicker`.

---

## Stap 4 — Aanpak in drie kaarten (`Werkwijze.astro`, `chapters/werkwijze.ts`, `nl.ts`)

**Waarom:** in het canvas zijn de vijf stappen samengevoegd tot drie brede kaarten:
1. **Analyse**: Verkennen en In kaart samen.
2. **Beoordeling**: Scoren en Oordeel samen.
3. **Advies**: blijft.

Elke kaart is half tekst, half beeld, in dezelfde stijl als de vier Missie-kaarten. De middelste is op desktop gespiegeld. Zie `referentie/desktop-03-aanpak.jpg` en `referentie/mobiel-03-aanpak.jpg`.

### 4a. Teksten (`nl.ts`, sleutel `werkwijze`, volledig vervangen)

```ts
werkwijze: {
  name: 'Aanpak',
  title: 'Eerst een eerlijke diagnose',
  lead: 'Elk traject begint met een Automation Audit. In drie tot vier weken brengen we in kaart waar tijd verloren gaat en geven we per processtap een eerlijk oordeel. Daarna weet je wat automatiseren oplevert, en wat niet.',
  tiles: [
    {
      id: 'analyse',
      label: 'Analyse',
      title: 'Een brede analyse van je bedrijf',
      text: 'We beginnen bij de beslisser: wat wil je bereiken, en waar gaat het bedrijf naartoe? Daarna brengen we samen met het management en de mensen die het werk doen alle processen en systemen in kaart, uitzonderingen inbegrepen.',
    },
    {
      id: 'beoordeling',
      label: 'Beoordeling',
      title: 'Niet alles moet automatisch. En niet alles heeft AI nodig.',
      text: 'Per processtap wegen we tijd, foutgevoeligheid, afhankelijkheid, impact op de klant en automatiseerbaarheid. Daarna krijgt elke stap een van vier uitkomsten.',
    },
    {
      id: 'advies',
      label: 'Advies',
      title: 'Een plan dat je kunt uitvoeren',
      text: 'Je krijgt de kansen op volgorde van opbrengst, een quick win om mee te beginnen en een roadmap, gepresenteerd in een sessie van ongeveer een uur.',
      deliverableIndex: 'Opgeleverd',
      deliverables: ['Proces- en systeemoverzicht', 'Scoretabel per probleem', 'Kansen met kosten en baten', 'Quick-win-voorstel', 'Roadmap'],
    },
  ],
  verdict: {
    labels: {
      rules: 'Automatiseren · zonder AI',
      ai: 'Automatiseren · met AI',
      wait: 'Eerst standaardiseren',
      no: 'Niet automatiseren',
    },
    items: {
      overtypen: { title: 'Gegevens overtypen tussen systemen' },
      rommelig: { title: 'Een proces dat iedereen anders doet' },
      documenten: { title: 'Wisselende documenten en e-mails lezen' },
      persoonlijk: { title: 'Persoonlijk contact en afwegingen' },
    },
  },
},
```

Weg zijn: `steps`, `verdict.stepsLabel`, en `shortTitle`/`reason` per item. `src/data/verdicts.ts`: `defaultVerdict` vervalt; de lijst `verdicts` (id + uitkomst) blijft en bepaalt de volgorde.

### 4b. Beeld

Kopieer `design/canvas-fase-9/assets/aanpak-analyse.svg` naar `src/assets/images/aanpak-analyse.svg`. Toon het met een gewone `<img>` op basis van de geïmporteerde url:
```ts
import analyse from '../assets/images/aanpak-analyse.svg';
```
Gebruik `alt=""` (decoratief), `width="640"`, `height="400"` en `loading="lazy"`.

Het is een neutrale placeholder in de huisstijl; Sander kan hem later vervangen door een foto. Zet die afspraak in de kop van `Werkwijze.astro`.

### 4c. Markup (`Werkwijze.astro`, vervangt de hele `<ol class="fl-steps">`)

```astro
<Chapter id="werkwijze" num="03" name={d.name} theme="dark" title={d.title} lead={d.lead}>
  <Fragment slot="rail">
    {d.tiles.map((tile) => <span class="fl-tick wk-tick" data-forge-tick={tile.id} aria-hidden="true" />)}
  </Fragment>

  <ol class="wk-tiles">
    <li class="fl-card fl-card--line wk-tile" data-step="analyse" data-motion="step-analyse">
      <div class="wk-tile__text">
        <p class="fl-label wk-tile__label">{analyse.label}</p>
        <h3 class="wk-tile__title">{analyse.title}</h3>
        <p class="wk-tile__body">{analyse.text}</p>
      </div>
      <div class="wk-tile__media">
        <img src={analyseImg.src} alt="" width="640" height="400" loading="lazy" />
      </div>
    </li>

    <li class="fl-card fl-card--line wk-tile wk-tile--flip" data-step="beoordeling" data-motion="step-beoordeling">
      <div class="wk-tile__text">…label, h3, tekst…</div>
      <div class="wk-tile__media wk-tile__media--panel">
        <ul class="wk-verdicts">
          {verdicts.map((v) => (
            <li class="wk-verdicts__item">
              <span class="wk-verdicts__title">{d.verdict.items[v.id].title}</span>
              <Badge verdict={v.verdict} label={d.verdict.labels[v.verdict]} />
            </li>
          ))}
        </ul>
      </div>
    </li>

    <li class="fl-card fl-card--line wk-tile" data-step="advies" data-motion="step-advies">
      <div class="wk-tile__text">…label, h3, tekst…</div>
      <div class="wk-tile__media wk-tile__media--panel">
        <div class="wk-report">…bestaande lijn + ProcessNode-lijst, ongewijzigd…</div>
      </div>
    </li>
  </ol>
</Chapter>
```

Verwijder:
- de markup en CSS van `wk-intake`, `wk-record`, `wk-score`, `fl-steps`/`fl-step` en de klikbare `fl-verdict`;
- `<script>import '../scripts/verdict'</script>`, en het bestand `src/scripts/verdict.ts` zelf;
- de `.fl-verdict*`-stijlen in `components.css` als niets anders ze nog gebruikt (`grep -rn "fl-verdict" src`).

### 4d. Opmaak (scoped in `Werkwijze.astro`)

```css
.wk-tiles { list-style: none; margin: var(--space-12) 0 0; padding: 0; display: grid; gap: var(--space-6); }
.wk-tile { padding: 0; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr); }
.wk-tile__text { padding: var(--space-8); display: flex; flex-direction: column; justify-content: center; gap: var(--space-2); }
.wk-tile__label { margin: 0; color: var(--ink-muted); }
/* Zelfde typografie als de kaarten in Missie (.missie__principle), een maat groter. */
.wk-tile__title { margin: 0; font-family: var(--font-display); font-weight: 600; font-size: 24px; line-height: 30px; color: var(--ink); }
.wk-tile__body { margin: 0; font-size: 16px; line-height: 25px; color: var(--ink-muted); }
.wk-tile__media { aspect-ratio: 16 / 10; min-height: 0; }
.wk-tile__media img { display: block; width: 100%; height: 100%; object-fit: cover; }
.wk-tile__media--panel { aspect-ratio: auto; padding: var(--space-8); display: flex; align-items: center; justify-content: center; background: var(--surface-sunken); }

@media (min-width: 900px) {
  .wk-tile { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); min-height: 280px; }
  .wk-tile__media { aspect-ratio: auto; height: 100%; }
  /* Middelste kaart gespiegeld: beeld links, tekst rechts; het oranje streepje van fl-card--line staat boven de tekst. */
  .wk-tile--flip .wk-tile__media { order: -1; }
  .wk-tile--flip::before { left: calc(50% + var(--space-6)); }
}

/* Beoordeling: per regel de situatie, met het oordeel eronder. */
.wk-verdicts { list-style: none; margin: 0; padding: 0; width: 100%; border-top: 1px solid var(--line); }
.wk-verdicts__item { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-2); padding: var(--space-4) 0; border-bottom: 1px solid var(--line); }
.wk-verdicts__title { font-family: var(--font-display); font-weight: 600; font-size: 17px; line-height: 22px; color: var(--ink); }
.wk-verdicts__item :global(.fl-badge) { white-space: nowrap; }

/* Advies: de lijn stopt bij de laatste stap (Roadmap) en loopt niet meer door onder de kaart. */
.wk-report { width: 100%; max-width: 340px; }
.wk-report__line { bottom: var(--space-6); } /* was calc(-1 * var(--space-12)) */
```

Controleer of `::before` van `.fl-card--line` (het oranje streepje) bij `overflow: hidden` zichtbaar blijft. Het staat binnen de kaart, dus dat hoort zo te zijn.

**Mobiel (< 900px):** alle drie de kaarten tekst boven en beeld eronder, ook Beoordeling. Er wordt niet gespiegeld.

### 4e. Beweging (`chapters/werkwijze.ts`)

- **Rail-ticks:** drie ticks, op hoogte van `.wk-tile__label` van hun kaart. Vervang `.fl-step__label` in `placeTicks` en houd de rest gelijk. Een tick licht op zodra zijn kaart bereikt is.
- **Desktop:**
  - Elke kaart fadet eenmalig in (`autoAlpha 0 → 1`, `y 16 → 0`) bij `top 80%`.
  - In Beoordeling komen de vier regels gestaffeld in (stagger 0,08).
  - Advies houdt de bestaande tijdlijn: de lijn tekent zich en de nodes gaan één voor één naar `automated`, ook terug bij terugscrollen.
  - Geen pinning en geen scrub op Analyse.
- **Mobiel:** alleen fades per kaart (`toggleActions 'play none none reverse'`); de flow in Advies loopt via CSS.
- **Reduced motion / geen JS:** eindtoestand: alles zichtbaar en alle Advies-nodes `automated`.
- Werk het commentaar bovenin bij: "drie kaarten (ADR-017)".

---

## Stap 5 — Over mij terug, Team weg

**Waarom:** Sander wil zijn persoonlijke verhaal met foto terug, zoals het vóór fase 8 was (commit `362a77c`). Zie `referentie/desktop-06-over-mij.jpg` en `referentie/mobiel-06-over-mij.jpg`.

**Terugzetten uit `362a77c`** (`git show 362a77c:<pad>`):
- `src/sections/OverMij.astro`. Pas aan:
  - `<Chapter id="over-mij" num="06" name={d.name} theme="dark" title={d.title}>`, dus zonder kicker;
  - de kop wordt `// 06 · Over mij — persoonlijke sectie, bewust in de ik-vorm (ADR-017).`
- `src/scripts/motion/chapters/over-mij.ts`, ongewijzigd behalve het nummer in de kop.
- De `.fl-profile`-regels uit `362a77c:src/styles/components.css`: alles met `fl-profile` behalve `.fl-profile__facts`, dat nog bestaat. Let op de `@media`-blokken. Laat `.fl-form` buiten de mobiele regel die je terugzet.
- De i18n-sleutel `overMij` uit `362a77c:src/i18n/nl.ts`, met twee wijzigingen:
  - `kicker: 'Wie ik ben'` vervalt en `name: 'Over mij'` wordt de hoofdstuknaam;
  - de oude `name` (de persoonsnaam "Sander Nales") heet nu `personName`, om botsing met de hoofdstuknaam te voorkomen. Pas `OverMij.astro` daarop aan: `<h3 class="fl-profile__name">{d.personName}</h3>`.

  De rest letterlijk. Het resultaat:

```ts
overMij: {
  name: 'Over mij',
  title: 'Eén aanspreekpunt, van kaart tot code',
  personName: 'Sander Nales',
  role: 'Oprichter · procesautomatisering & AI',
  p1: 'Ik ben opgeleid als werktuigbouwkundige en software-engineer. Daardoor kijk ik eerst naar het proces op de werkvloer en pas daarna naar de software.',
  p2: 'Je hebt één aanspreekpunt: ik doe de audit, bouw de oplossing en onderhoud hem. Wat ik bouw, test en documenteer ik, zodat het blijft werken als ik de deur uit ben.',
  facts: [
    { label: 'Achtergrond', value: 'Werktuigbouwkunde' },
    { label: 'Studie', value: 'CSE · TU Delft' },
    { label: 'Werkwijze', value: 'Vaste prijs, vaste scope' },
  ],
  photoAlt: 'Sander Nales, oprichter van Forgeline Optimizations',
},
```

De foto `src/assets/images/sander-portrait-tijdelijk.jpg` staat nog in de repo. Het e-mailadres komt uit `site.personalEmail`.

**Verwijderen:**
- `src/sections/Team.astro`
- `src/data/team.ts`
- `src/scripts/motion/chapters/team.ts`
- de i18n-sleutel `team`

**Aanpassen:**
- `src/pages/index.astro`: volgorde `Hero, Missie, Werkwijze, Aanbod, Cases, OverMij, Contact`.
- `src/scripts/motion/index.ts`: `team` → `overMij` (zelfde plek in de lijst).
- `nl.ts` → `nav.chapters`: `{ id: 'team', label: 'Team' }` → `{ id: 'over-mij', label: 'Over mij' }`. Dit geldt voor de desktoplinks en het mobiele menu, want ze lezen dezelfde lijst.
- `src/layouts/BaseLayout.astro`, redirect-script voor oude ankers:
  - verwijder `'over-mij': 'team'`;
  - voeg toe `team: 'over-mij'`;
  - de fase-7-ankers blijven naar `werkwijze` gaan;
  - voeg toe `verkennen`, `kaart`, `score`, `oordeel` en `advies` → `werkwijze`, voor wie een link naar een oude stap heeft.
- `.chapter--compact` (layout.css): de klasse zat op Team. Zet hem op Over mij alleen als de sectie anders hoger wordt dan ± één scherm.

---

## Stap 6 — Documentatie

- `CLAUDE.md`:
  - fase 9 in de fasetabel;
  - ADR-017 bij "Belangrijkste beslissingen";
  - secties en ankers (`#over-mij` i.p.v. `#team`);
  - modulekaart (`verdict.ts` weg, `over-mij.ts` terug, `team.ts` weg).
- `docs/storyboard.md`: bovenaan "Sinds fase 9 (ADR-017): hoofdstuknamen, Aanpak in drie kaarten, Over mij terug; visuele bron: `design/canvas-fase-9/`." Beschrijf de nieuwe Aanpak (stap 4) en Over mij.
- `docs/README.md`, open punten:
  - vervalt: teamfoto's (B2 uit fase 8);
  - nieuw: "Analyse-beeld in Aanpak is een placeholder; vervangen door een eigen foto als die er is";
  - nieuw: "Over mij gebruikt een tijdelijk portret".
- `.claude/docs/README.md`: fase 9 toevoegen; sla dit plan op als `.claude/docs/fase-9-canvas-ronde.md`.
- `src/sections/CLAUDE.md`, `src/scripts/CLAUDE.md`, `src/data/CLAUDE.md`, `src/components/CLAUDE.md`: inventaris bijwerken. Noem in `src/sections/CLAUDE.md` dat kolom 2 van `.chapter__inner` nu de hoofdstuknaam bevat.

---

## Tests

### Aanpassen

| Bestand | Wijziging |
|---|---|
| `tests/unit/i18n.test.ts` | `every verdict has text`: alleen `title` per item. `every team member has text` vervalt. Nieuw: `every chapter has a name` (`missie`, `werkwijze`, `aanbod`, `cases`, `overMij`, `contact` hebben een niet-lege `name`). Nieuw: `werkwijze has three tiles` (ids `analyse`, `beoordeling`, `advies`). |
| `tests/unit/sync-tokens.test.ts` | De drie nieuwe radius-tokens (stap 1) |
| `tests/e2e/sections.spec.ts` | Volgorde: `team` → `over-mij`; titels: `team` → `nl.overMij.title`. Vervallen: `no JS shows all verdicts`, `with JS one verdict panel is open` en de test op `.fl-verdict__step`. Nieuw: `verdict list shows four outcomes`, met en zonder JS vier `.wk-verdicts__item`, elk met een `.fl-badge`. |
| `tests/e2e/verdict.spec.ts` | **Verwijderen** (de klikkaart bestaat niet meer) |
| `tests/e2e/werkwijze.spec.ts` | Herschrijven, zie hieronder |
| `tests/e2e/motion.spec.ts` | De controle op `.wk-intake__box` vervalt. `advies`-nodes blijven. Nav-anker `['Team', 'team']` → `['Over mij', 'over-mij']`. |
| `tests/e2e/a11y.spec.ts` | `team` → `over-mij` |
| `tests/e2e/smoke.spec.ts` | Nav toont "Over mij" i.p.v. "Team" |
| `tests/e2e/herpositionering.spec.ts` | `mobile menu`: link "Over mij" → `#over-mij`. `we-form`: verwijder ook `#over-mij` uit de kloon voordat je zoekt. `no ownership language`: zoek in de tekst van de pagina **zonder** `#over-mij`. `team of three` vervalt. |

### `tests/e2e/werkwijze.spec.ts` (herschreven)

| Test | Controleert |
|---|---|
| `three tiles in order` | `#werkwijze .wk-tile[data-step]` = analyse, beoordeling, advies, elk met één `h3` |
| `core message` | Bevat "Niet alles moet automatisch" en "niet alles heeft AI nodig" |
| `beoordeling is mirrored on desktop` | Op 1440 breed: `.wk-tile__media` van beoordeling ligt links van zijn `.wk-tile__text`. Bij analyse en advies is het andersom. |
| `same order on mobile` | Op 390 breed: in alle drie de kaarten staat `.wk-tile__text` boven `.wk-tile__media` |
| `advies line stops at roadmap` | De onderkant van `.wk-report__line` ligt niet lager dan de onderkant van de laatste `.fl-node` |
| `four outcomes, no explanations` | Vier `.wk-verdicts__item`; ze bevatten geen tekst van de oude `reason`-velden |
| `rail has three ticks` | Drie `.wk-tick` in de rail van `#werkwijze` |
| `old anchors redirect` | `/#oordeel` en `/#verkennen` → `#werkwijze`; `/#team` → `#over-mij` |

### Nieuw: `tests/e2e/canvas-ronde.spec.ts`

| Test | Controleert |
|---|---|
| `chapter names instead of numbers` | Elk hoofdstuk heeft `.chapter__name` met de naam uit `nl`; nergens op de pagina staat een `.fl-numeral` met twee cijfers; er is geen `.fl-section-head .fl-kicker` meer |
| `buttons radius 5` | Berekende `border-radius` van `.fl-nav .fl-btn--primary`, de primaire hero-knop en de knop in Aanbod is `5px` |
| `hero tiles radius 16` | Alle `.hero__node` hebben `16px` (desktop 1440 en mobiel 390) |
| `markers are round` | `::before` van `.fl-nav__chapters a`, `.fl-service__list li` en `.fl-tag`, en `.fl-tick`, hebben `border-radius` `50%` of ≥ de halve breedte (lees met `getComputedStyle(el, '::before')`) |
| `over mij is back` | `#over-mij` bevat een `img` met alt `nl.overMij.photoAlt`, de naam "Sander Nales" en het e-mailadres uit `site.personalEmail` |
| `nav says Over mij` | Menu-link met tekst "Over mij" en `href="#over-mij"` |

Daarna: `npm run check`, `npm run test`, `npm run test:e2e` en `npm run lhci` (≥ 0,95, desktop en mobiel). Axe mag geen serious of critical meldingen geven.

Vergelijk tot slot `npm run preview` op 1440 × 900 en 390 × 844 met `design/canvas-fase-9/referentie/`. Met JavaScript staan secties pas na scrollen in hun eindtoestand, dus scroll erdoorheen of vergelijk met JS uit.

---

## Acceptatiecriteria

- [ ] Op de plek van de oranje nummers staan de hoofdstuknamen (Missie, Aanpak, Aanbod, Business cases, Over mij, Contact). Er is geen kicker boven de koppen; de nummers 01–04 in de hero blijven.
- [ ] Aanpak heeft drie kaarten (Analyse, Beoordeling, Advies) in de stijl van de Missie-kaarten, met de teksten uit stap 4a. Beoordeling is op desktop gespiegeld; op mobiel staat overal de tekst boven.
- [ ] Beoordeling toont vier situaties met alleen hun oordeel. Er is geen klikkaart en geen uitleg meer.
- [ ] De oranje lijn in Advies stopt bij Roadmap.
- [ ] Over mij staat terug zoals vóór fase 8 (foto, verhaal, e-mail, drie feiten). Het menu zegt "Over mij"; `#team` stuurt door naar `#over-mij`.
- [ ] Knoppen hebben radius 5, hero-tegels 16, en markeringen zijn rond (opsomming, menu, labels, ticks, kop van de lijn). Kaarten blijven 4px.
- [ ] Tokens, ADR-017, SOUL en docs zijn bijgewerkt; `design/canvas-fase-9/` staat in de repo.
- [ ] Alle tests, axe en Lighthouse zijn groen.

## Samenvatting

| Bestand | Actie | Wat |
|---|---|---|
| `design/canvas-fase-9/` | **Create** | Snapshot van het canvas, illustratie, referentiebeelden |
| `.claude/decisions/ADR-017-canvas-ronde.md` | **Create** | Besluiten fase 9 |
| `.claude/SOUL.md`, `design/design-system/tokens.json`, `src/styles/tokens.css` | **Edit** | Vormregels, radius-tokens |
| `src/styles/components.css`, `src/styles/layout.css` | **Edit** | Knoppen, markeringen, `.chapter__name`, `.fl-profile` terug, `.fl-verdict*` weg |
| `src/components/site/Chapter.astro`, `src/components/ui/SectionHeader.astro` | **Edit** | Naam i.p.v. nummer, kicker optioneel |
| `src/components/site/ForgeLine.astro` | **Edit** | Ronde kop |
| `src/sections/Hero.astro` | **Edit** | Tegels radius 16 |
| `src/sections/Werkwijze.astro`, `src/scripts/motion/chapters/werkwijze.ts` | **Edit** | Drie kaarten |
| `src/assets/images/aanpak-analyse.svg` | **Create** | Beeld bij Analyse |
| `src/scripts/verdict.ts` | **Delete** | Klikkaart vervalt |
| `src/data/verdicts.ts` | **Edit** | `defaultVerdict` weg |
| `src/sections/OverMij.astro`, `src/scripts/motion/chapters/over-mij.ts` | **Create** (uit `362a77c`) | Over mij terug |
| `src/sections/Team.astro`, `src/data/team.ts`, `src/scripts/motion/chapters/team.ts` | **Delete** | Team vervalt |
| `src/sections/{Missie,Aanbod,Cases,Contact}.astro` | **Edit** | `name` i.p.v. `kicker` |
| `src/i18n/nl.ts` | **Edit** | `name` per hoofdstuk, `werkwijze`, `overMij` terug, `team` weg, nav |
| `src/pages/index.astro`, `src/scripts/motion/index.ts`, `src/layouts/BaseLayout.astro` | **Edit** | Volgorde, registratie, redirects |
| Docs (`CLAUDE.md`, `docs/*`, `.claude/docs/README.md`, `src/*/CLAUDE.md`, `design/README.md`) | **Edit** | Documentatie |
| `tests/unit/*`, `tests/e2e/*` | **Edit / Create / Delete** | Zie Tests |
