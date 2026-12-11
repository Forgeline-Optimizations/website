# Storyboard — de forge line

Vastgelegd op storyboard-versie `1791838245-b376` (live: https://claude.ai/artifact/KrJVBy6i4DRLV83pWunzfN, snapshot: `design/storyboard/`). Dit document is de uitgeschreven versie van het board: layout, inhoud per hoofdstuk en de scroll-beweging (de oranje notities op het board). Teksten staan in `docs/content-nl.md`.

**Sinds fase 8 ([ADR-016](../.claude/decisions/ADR-016-herpositionering-team.md)): zeven secties; Werkwijze volgt de audit in vijf stappen; Missie, Business cases en Team zijn nieuw.**

**Hoofdstukken 02–05 van het oorspronkelijke storyboard (Inzicht, Standaard, Automatisch, Oordeel) zijn vervangen door één hoofdstuk Werkwijze (fase 7, [ADR-015](../.claude/decisions/ADR-015-verhaal-inkorten.md)).** De sectie "02 · Werkwijze" hieronder is daarvan de spec; de oude `.dc.html`-artboards voor die vier hoofdstukken zijn historisch (zie `design/README.md`).

## Het idee in één zin

De bezoeker volgt één doorlopende oranje lijn van boven naar beneden; die lijn loopt van chaos (losse, scheve stappen met verwarde stippellijnen) via inzicht en standaardisatie naar automatisering gaat, en eindigt in de verzendknop van het contactformulier.

## Pagina-opbouw (desktop, 1440 breed)

| # | Anker | Artboard | Thema | Hoogte (min.) |
|---|---|---|---|---|
| 01 | `#chaos` | `Main.dc.html` | donker | `100svh` |
| 02 | `#missie` | geen (fase 8) | donker | ± 1 scherm |
| 03 | `#werkwijze` | geen (fase 8) | donker | ± 3 schermen |
| 04 | `#aanbod` | `Aanbod.dc.html` | **licht** | `100svh` |
| 05 | `#cases` | geen (fase 8) | donker | ± 1,5 scherm |
| 06 | `#team` | geen (fase 8) | donker | ± 1 scherm |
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
Logo horizontaal wit (licht thema: zwart), vijf hoofdstuklabels (Missie · Aanpak · Aanbod · Business cases · Team) met vierkante voortgangspunten, knop "Kennismaken". Staat: gepasseerd = `is-done` (oranje rand), huidig = `aria-current="step"` (oranje gevuld), komend = grijs. Chaos en Contact hebben geen eigen label; bij Contact staan alle vijf op `is-done`. Onder 1100px vervangt een menuknop (`<details>`, werkt zonder JS) de labels. In licht-secties wisselt de balk mee naar het lichte thema.

## Per hoofdstuk

### 01 · Chaos (hero) — `Main.dc.html`
- **Links** (x 120, y 176, b 680): kicker, `display`-kop (72/76, 2–4 regels), lead (max 560), primaire knop + tekstlink (linkt naar `#werkwijze`).
- **Fase 8:** h1 = kernzin-titel, daaronder de subtitel; onder de twee kolommen, over de volle breedte, de strook "Wat we doen" met vier onderdelen. Alles past boven de vouw op 1440 × 900 en 1280 × 800. Het chaos-veld staat op schaal 0,8 (0,7 onder 1300px).
- **Rechts** (x 800, y 150, 600 × 580): zeven `ProcessNode`s in `chaos`-staat, elk met eigen rotatie (−6° … +5°), verbonden door tien gestippelde curves (`sb-wire--chaos`). Exacte posities en paden: kopieer de getallen uit het artboard naar `src/data/hero-chaos.ts`. Labels zijn abstract (fase 7): geen concreet proces, zie `t().hero.nodes`.
- **Onderaan** (x 720, y 806): het beginpunt van de forge line: vierkant van 12px met `glow-forge`, label "Scroll · volg de lijn".
- **Geen rail links** in de hero; de lijn begint pas onderaan het midden.

### 02 · Missie (fase 8)
De missie is de lead. Links twee tekstblokken (visie, ambitie), rechts vier principes als kaarten (2 × 2) met een oranje haarlijn van 24px. Twee kolommen vanaf 1200px.

### 03 · Werkwijze / Aanpak (fase 8, [ADR-016](../.claude/decisions/ADR-016-herpositionering-team.md))
De Automation Audit in vijf algemene stappen, zonder voorbeeldproces of verzonnen getallen. Vaste hoofdstukopbouw met `.fl-steps`; vanaf 1100px tekst (340px) links en visual rechts, daaronder gestapeld.

1. **Verkennen** — twee chips (soorten vragen) lopen via een samenvoeg-SVG naar een paneel met vier vierkantjes.
2. **In kaart** — vijf naamloze nodes; de middelste is gemarkeerd en verbonden met een kaart met zes velden en even lange balken (geen waarden).
3. **Scoren** — echte tabel met vijf criteria; de schaal van vijf vakjes blijft altijd leeg. Mobiel een lijst.
4. **Oordeel** — `VerdictCard` met vier soorten werk en vier uitkomsten. Standaard open: `overtypen`.
5. **Advies** — vijf opleveringen als verticale stapel; de oranje lijn loopt onderaan door richting Aanbod.

### 04 · Aanbod — `Aanbod.dc.html` (licht)
- Drie `ServiceStep`-kaarten naast elkaar; alleen de Audit krijgt de oranje bovenrand.
- Onder de kaarten, na een haarlijn: de prijs/subsidie-regel links, knop "Vraag een audit aan" rechts.

### 05 · Business cases (fase 8)
Vier kaarten (2 × 2): probleem, wat we bouwen, en waar het past het oordeel-label uit stap 4. Daaronder één omlijnde referentie en een link naar het formulier. Volgorde en publicatie: `src/data/cases.ts`.

### 06 · Team (fase 8)
Drie kolommen: monogram-tegel (4:5), naam, functieomschrijving, tekst; daaronder de feitenrij. Geen eigendomstaal of titels.

### 07 · Contact — `Contact.dc.html`
- Licht: kop, formulier (2 kolommen, 680 breed) en rechts het blok "Wat er daarna gebeurt" (320 breed, `surface-raised`).
- De forge line loopt links langs het hele hoofdstuk en buigt onderaan (y 740) met een rechte hoek naar rechts, richting de verzendknop.
- Donkere footer eronder over de volle breedte.

## Mobiel (< 900px) — `Mobiel*.dc.html`
- Navigatie 60px: het icoon (32px), de menuknop en "Kennismaken"; voortgang als 2px oranje balk onder de navigatie (breedte = scrollvoortgang).
- De forge line is een dunne verticale lijn op x = 16 langs alle hoofdstukken; inhoud begint op x = 40.
- Hero: `display` 44/48, drie chaos-nodes onder de tekst (`hero.nodesMobile`, los van de zeven desktoplabels).
- Werkwijze: vijf stappen onder elkaar (tekst boven, visual eronder); stap "Oordeel" toont alle vier chips (`shortTitle`) in een horizontaal scrollbare rij, geen verborgen chip meer (fase 7: geen `verdictsMobile`-filter).
- Aanbod: kaarten onder elkaar, zonder opsommingen; korte prijsregel.
- Hoofdstukken zonder mobiel artboard (Missie, Werkwijze, Business cases, Team, Contact): één kolom; rijen van nodes worden verticale stapels; formulier één kolom.

## Beweging

Regels: één bewegend idee per scherm; alles in `gsap.matchMedia()`; met reduced motion of zonder JS staat alles in de eindtoestand zoals op het board. Duur en easing uit de tokens (`dur-slow` 640ms, `ease-in-out`, enz.).

| # | Trigger | Wat beweegt |
|---|---|---|
| 01 | bij laden | Nodes "zweven" licht (±2–3px, langzaam, willekeurige fase); gestippelde lijnen lopen in elkaar (`stroke-dashoffset` langzaam). Beginpunt van de lijn pulseert niet, maar gloeit. |
| 01→02 | eerste scroll | De forge line tekent zich vanaf het beginpunt naar beneden en buigt naar de rail-positie links (in hoofdstuk 02, Missie). |
| 01 | bij laden | De strook "Wat we doen" fadet eenmalig in, gestaffeld. |
| 02, 05, 06 | in beeld | Blokken, kaarten en personen faden eenmalig in (`fade-items.ts`). Geen scrub. |
| 03 · Verkennen | `top 80%` → `center 50%`, scrub, geen pin | Chips faden in, de lijnen lopen samen, de vier vierkantjes vullen zich één voor één (ook terug). |
| 03 · In kaart | idem | De middelste node licht op, de verbinding tekent zich, daarna de balken. |
| 03 · Scoren | idem | Een oranje markering loopt van rij 1 naar 5; aan het eind zijn alle rijen gelijk. |
| 03 · Oordeel | in beeld | De kaart fadet eenmalig in en draait nooit terug (hij is interactief). |
| 03 · Advies | scrub | De lijn tekent zich omlaag; de opleveringen gaan één voor één aan (ook terug). |
| 03 → rail | per stap | Een `fl-tick` ter hoogte van het stap-label licht op. |
| 03→04 | overgang | "Het licht gaat aan": verloop naar licht over de onderrand van #werkwijze. |
| 04 | in beeld | De kaarten komen binnen (fade + 16px omhoog). |
| 07 | in beeld | De lijn loopt naar de verzendknop, die één keer kort opgloeit. |
| nav | doorlopend | Voortgangspunten volgen de actieve sectie (IntersectionObserver, ook zonder GSAP). Mobiel: breedte van de 2px-balk = scrollvoortgang. |

Mobiel: alleen de lijn (tekent mee met scrollen), fades per stap/sectie, de flow in stap 5 van Werkwijze en de verdict-interactie. Geen pinning, geen node-choreografie — ook niet meer in Werkwijze (fase 7, ADR-015: pins verlengen de scrollafstand, en de pagina moest juist korter).

## Na verzenden
Redirect naar `/request-received`: zelfde stijl (donker), kop + lead, de drie vervolgstappen, link terug. De forge line staat er volledig getekend in de rail, met een oranje eindvierkant.
