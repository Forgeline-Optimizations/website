# Storyboard — de forge line

Vastgelegd op storyboard-versie `1791838245-b376` (live: https://claude.ai/artifact/KrJVBy6i4DRLV83pWunzfN, snapshot: `design/storyboard/`). Dit document is de uitgeschreven versie van het board: layout, inhoud per hoofdstuk en de scroll-beweging (de oranje notities op het board). Teksten staan in `docs/content-nl.md`.

**Sinds fase 9 ([ADR-017](../.claude/decisions/ADR-017-canvas-ronde.md)): hoofdstuknamen, Aanpak in drie kaarten, Over mij terug; visuele bron: `design/canvas-fase-9/`.**
**Sinds fase 10 ([ADR-018](../.claude/decisions/ADR-018-hero-brein-en-overgangen.md)): breinbeeld in de hero, raster komt op in Missie, zachte overgangen licht ↔ donker; visuele bron: `design/canvas-fase-10/`.**

**Sinds fase 8 ([ADR-016](../.claude/decisions/ADR-016-herpositionering-team.md)): zeven secties; Werkwijze volgt de audit in vijf stappen; Missie, Business cases en Team zijn nieuw.**

**Hoofdstukken 02–05 van het oorspronkelijke storyboard (Inzicht, Standaard, Automatisch, Oordeel) zijn vervangen door één hoofdstuk Werkwijze (fase 7, [ADR-015](../.claude/decisions/ADR-015-verhaal-inkorten.md)).** De sectie "02 · Werkwijze" hieronder is daarvan de spec; de oude `.dc.html`-artboards voor die vier hoofdstukken zijn historisch (zie `design/README.md`).

## Het idee in één zin

De bezoeker volgt één doorlopende oranje lijn van boven naar beneden; die lijn loopt van chaos (losse, scheve stappen met verwarde stippellijnen) via inzicht en standaardisatie naar automatisering gaat, en eindigt in de verzendknop van het contactformulier.

## Pagina-opbouw (desktop, 1440 breed)

| # | Anker | Artboard | Thema | Hoogte (min.) |
|---|---|---|---|---|
| 01 | `#chaos` | `Main.dc.html` | donker | `100svh` |
| 02 | `#missie` | geen (fase 8) | donker | ± 1 scherm |
| 03 | `#werkwijze` | `design/canvas-fase-9/` (fase 9) | donker | ± 2 schermen |
| 04 | `#aanbod` | `Aanbod.dc.html` | **licht** | `100svh` |
| 05 | `#cases` | geen (fase 8) | donker | ± 1,5 scherm |
| 06 | `#over-mij` | `design/canvas-fase-9/` (fase 9) | donker | ± 1 scherm |
| 07 | `#contact` | `Contact.dc.html` | **licht** (formulier) + donkere footer | auto |

Alle artboards zijn 1440 × 900 (Contact 1440 × 1240). Elk artboard toont het moment waarop dat hoofdstuk het scherm vult. De navigatiebalk staat op elk artboard om de voortgangsstatus te laten zien; op de site is het **één** vaste (`position: sticky`) balk.

### Raster van een hoofdstuk

Op het board staan in elk hoofdstuk dezelfde vier kolomposities (nu 02–07):

| Element | x op het board | Op de site |
|---|---|---|
| Forge line (rail, 2px) | 120 | kolom 1 (40px), lijn gecentreerd |
| Hoofdstuknummer (`numeral`, 96px) | 160 | kolom 2 (160px) |
| Kop (kicker + h2 + lead) | ± 320 | kolom 3, max `measure` |
| Inhoudsblok (visual, kaarten, formulier) | 320 – 1380 | kolom 3, volle breedte |

```css
/* src/styles/layout.css — benadert het board binnen ± 32px op 1440 breed */
.chapter__inner {
  max-width: 1260px;
  margin-inline: auto;
  padding-inline: var(--space-6);
  display: grid;
  grid-template-columns: 40px 160px minmax(0, 1fr);
  column-gap: 0;
}
```

Op het board staat het nummer naast de kop (flex, `gap: 48px`); het inhoudsblok begint ± 120px onder de kop.

### Navigatie
Logo horizontaal wit (licht thema: zwart), vijf hoofdstuklabels (Missie · Aanpak · Aanbod · Business cases · Over mij) met ronde voortgangspunten, knop "Kennismaken". Staat: gepasseerd = `is-done` (oranje rand), huidig = `aria-current="step"` (oranje gevuld), komend = grijs. Chaos en Contact hebben geen eigen label; bij Contact staan alle vijf op `is-done`. Onder 1100px vervangt een menuknop (`<details>`, werkt zonder JS) de labels. In licht-secties wisselt de balk mee naar het lichte thema.

## Per hoofdstuk

### 01 · Chaos (hero) — `Main.dc.html`
- **Links** (x 120, y 176, b 680): kicker, `display`-kop (72/76, 2–4 regels), lead (max 560), primaire knop + tekstlink (linkt naar `#werkwijze`).
- **Fase 8:** h1 = kernzin-titel, daaronder de subtitel; onder de twee kolommen, over de volle breedte, de strook "Wat we doen" met vier onderdelen. Alles past boven de vouw op 1440 × 900 en 1280 × 800.
- **Rechts** staat het grafietkleurige 3D-brein uit `Forgeline-Brain.html`. Het vloeit naar links en onder weg. Op mobiel, bij verminderde beweging en zonder JavaScript of WebGL 2 blijft de bijbehorende poster zichtbaar.
- **Onderaan** (x 720, y 806): het beginpunt van de forge line: vierkant van 12px met `glow-forge`, label "Scroll · volg de lijn".
- **Geen rail links** in de hero; de lijn begint pas onderaan het midden.

### 02 · Missie (fase 8)
De missie is de lead. Links twee tekstblokken (visie, ambitie), rechts vier principes als kaarten (2 × 2) met een oranje haarlijn van 24px. Twee kolommen vanaf 1200px.

### 03 · Werkwijze / Aanpak (fase 9, [ADR-017](../.claude/decisions/ADR-017-canvas-ronde.md))
De Automation Audit in drie brede kaarten (`.wk-tile`), in de stijl van de Missie-kaarten: half tekst, half beeld, met de oranje haarlijn boven de tekst. Vanaf 900px tekst en beeld naast elkaar; de middelste kaart is gespiegeld (beeld links). Mobiel: overal tekst boven, beeld eronder. Geen voorbeeldproces, geen verzonnen getallen.

1. **Analyse** (Verkennen + In kaart) — rechts een illustratie: een hand die een processchema tekent (`src/assets/images/aanpak-analyse.png`).
2. **Beoordeling** (Scoren + Oordeel) — links een illustratie: een loep op één processtap, met de mens erin (`aanpak-beoordeling.png`).
3. **Advies** — rechts een illustratie: een hand die het startpunt van een route prikt (`aanpak-advies.png`).

De illustraties zijn van Sander en vervangen de oordelenlijst en de opleveringenstapel van het canvas (13 dec 2026).

### 04 · Aanbod — `Aanbod.dc.html` (licht)
- Drie `ServiceStep`-kaarten naast elkaar; alleen de Audit krijgt de oranje bovenrand.
- Onder de kaarten, na een haarlijn: de prijs/subsidie-regel links, knop "Vraag een audit aan" rechts.

### 05 · Business cases (fase 8)
Vier kaarten (2 × 2): probleem, wat we bouwen, en waar het past het oordeel-label uit stap 4. Daaronder één omlijnde referentie en een link naar het formulier. Volgorde en publicatie: `src/data/cases.ts`.

### 06 · Over mij (fase 9, terug van vóór fase 8)
Links het portret (4:5, grijswaarden, oranje streep eronder), rechts naam, rol, twee alinea's in de ik-vorm, het persoonlijke e-mailadres en drie feiten. Bewuste uitzondering op de wij-vorm ([ADR-017](../.claude/decisions/ADR-017-canvas-ronde.md)).

### 07 · Contact — `Contact.dc.html`
- Licht: kop, formulier (2 kolommen, 680 breed) en rechts het blok "Wat er daarna gebeurt" (320 breed, `surface-raised`).
- De forge line loopt links langs het hele hoofdstuk en buigt onderaan (y 740) met een rechte hoek naar rechts, richting de verzendknop.
- Donkere footer eronder over de volle breedte.

## Overgangen (fase 10)

Tussen donker en licht geen harde rand maar een verloop van 2 × `--chapter-pad`, half in elke sectie; statische CSS, dus ook zonder JS en op mobiel. De hero heeft geen raster; in Missie komt het op.

| Sectie | Thema | Props op `Chapter` |
|---|---|---|
| Missie | donker | `gridFadeIn` |
| Werkwijze (Aanpak) | donker | `edgeBottom="to-light"` |
| Aanbod | licht | `edgeTop="from-dark" edgeBottom="to-dark"` |
| Business cases | donker | `edgeTop="from-light"` |
| Over mij | donker | `edgeBottom="to-light"` |
| Contact | licht | `edgeTop="from-dark" edgeBottom="to-footer"` (hele overgang, de footer is te laag) |

## Mobiel (< 900px) — `Mobiel*.dc.html`
- Navigatie 60px: het icoon (32px), de menuknop en "Kennismaken"; voortgang als 2px oranje balk onder de navigatie (breedte = scrollvoortgang).
- De forge line is een dunne verticale lijn op x = 16 langs alle hoofdstukken; inhoud begint op x = 40.
- Hero: `display` 44/48, breinbeeld als stille achtergrond rechtsboven (40%).
- Werkwijze: vijf stappen onder elkaar (tekst boven, visual eronder); stap "Oordeel" toont alle vier chips (`shortTitle`) in een horizontaal scrollbare rij, geen verborgen chip meer (fase 7: geen `verdictsMobile`-filter).
- Aanbod: kaarten onder elkaar, zonder opsommingen; korte prijsregel.
- Hoofdstukken zonder mobiel artboard (Missie, Business cases, Contact; voor Werkwijze en Over mij zie `design/canvas-fase-9/referentie/`): één kolom; rijen van nodes worden verticale stapels; formulier één kolom.

## Beweging

Regels: één bewegend idee per scherm; alles in `gsap.matchMedia()`; met reduced motion of zonder JS staat alles in de eindtoestand zoals op het board. Duur en easing uit de tokens (`dur-slow` 640ms, `ease-in-out`, enz.).

| # | Trigger | Wat beweegt |
|---|---|---|
| 01 | bij laden en muisbeweging | Op desktop kantelt het brein licht mee met de muis en volgt een lichtpunt de oranje lijn. Slepen heeft geen effect. Het beeld komt na 4,5 seconden zonder muisbeweging tot rust. Het beginpunt van de forge line gloeit. |
| 01→02 | eerste scroll | De forge line tekent zich vanaf het beginpunt naar beneden en buigt naar de rail-positie links (in hoofdstuk 02, Missie). |
| 01 | bij laden | De strook "Wat we doen" fadet eenmalig in, gestaffeld. |
| 02, 05 | in beeld | Blokken en kaarten faden eenmalig in (`fade-items.ts`). Geen scrub. |
| 06 | in beeld | Foto en tekst faden eenmalig in; de oranje streep onder de foto groeit aan. |
| 03 · kaarten | `top 80%`, eenmalig | Elke kaart fadet in (16px omhoog). Geen pin. |
| 03 → rail | per kaart | Een `fl-tick` ter hoogte van het kaartlabel licht op. |
| 04 | in beeld | De kaarten komen binnen (fade + 16px omhoog). |
| 07 | in beeld | De lijn loopt naar de verzendknop, die één keer kort opgloeit. |
| nav | doorlopend | Voortgangspunten volgen de actieve sectie (IntersectionObserver, ook zonder GSAP). Mobiel: breedte van de 2px-balk = scrollvoortgang. |

Mobiel: alleen de lijn (tekent mee met scrollen), en fades per stap/sectie. Geen pinning, geen node-choreografie — ook niet meer in Werkwijze (fase 7, ADR-015: pins verlengen de scrollafstand, en de pagina moest juist korter).

## Na verzenden
Redirect naar `/request-received`: zelfde stijl (donker), kop + lead, de drie vervolgstappen, link terug. De forge line staat er volledig getekend in de rail, met een oranje eindvierkant.
