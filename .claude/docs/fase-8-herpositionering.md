# Fase 8 — Herpositionering: team, wij-vorm en een duidelijkere pagina

**Wat deze fase oplevert:** de site volgt het *General Business Plan* van 9 december 2026. Alle teksten gaan van de ik-vorm naar de wij-vorm, de bovenkant zegt in één oogopslag wat Forgeline doet, er komen twee nieuwe secties (Missie en Business cases), Over mij wordt Team, en de navigatie wordt een snelmenu dat ook op mobiel werkt. Het hoofdstuk Werkwijze houdt het scroll-gevoel, maar vertelt nu het verloop van de Automation Audit in algemene stappen, zonder voorbeeldproces.

**Aanleiding:** het bedrijf werkt sinds december 2026 met drie mensen, het businessplan is de nieuwe bron van waarheid, en de site moet professioneler: minder voorbeeldinhoud, scherpere teksten, snellere navigatie.

**Bron van waarheid voor inhoud:** het businessplan (*Forgeline Optimizations — General Business Plan*, 9 dec 2026). Waar de huidige site daarvan afwijkt, wint het businessplan. Alle teksten in dit plan zijn definitief voor deze fase; neem ze letterlijk over in `src/i18n/nl.ts`.

**Blijft ongewijzigd:** merk, design system, tokens, logo, de forge line en het scroll-verhaal, de lichte Aanbod-sectie (opbouw en kaarten), het contactformulier (werking), de footer met bedrijfsgegevens, `/privacy`, `/voorwaarden` en de Lighthouse-gate.

**Eigendom (belangrijk):** juridisch blijft Forgeline Optimizations de eenmanszaak van Sander Nales. Footer (adres, KvK, btw), privacyverklaring, algemene voorwaarden, `site.ts` en de juridische Markdown blijven **ongewijzigd**. De site noemt Stan en Sten wel als team, maar gebruikt nergens woorden die eigendom suggereren: geen "oprichters", "eigenaren", "partners", "vennoten" en geen CEO/CCO/CTO-titels.

**Kernzin (vastgesteld door Sander, 11 dec 2026):**

> **Nieuwe technologie, betrouwbaar ingezet.**
> Zodat je team meer aankan en de kwaliteit gewaarborgd blijft.

Dit is waar Forgeline voor staat, en het beantwoordt de open vraag uit het businessplan ("wat is ons verkoopargument in één zin?"). De kernzin bestaat uit twee delen:
- **Titel:** "Nieuwe technologie, betrouwbaar ingezet." Dit is de h1 bovenaan, zonder dubbele punt.
- **Subtitel:** "Zodat je team meer aankan en de kwaliteit gewaarborgd blijft." Deze staat direct onder de h1.

In lopende tekst (`meta.description`, tagline van `/visitekaart`) worden ze één zin met een komma: "Nieuwe technologie, betrouwbaar ingezet, zodat je team meer aankan en de kwaliteit gewaarborgd blijft." Beide delen staan **één keer** in `nl.ts` en worden overal vandaan gelezen (stap 2). Niet herformuleren, niet inkorten.

**Buiten scope:** Engelse versie, echte case studies als Markdown, nieuwe teamfoto's, wijzigingen aan `/visitekaart` behalve de tagline (wordt de kernzin), wijzigingen aan de juridische teksten.

---

## Beslispunten (staan op een default; Sander kan ze later in `nl.ts` of de data omzetten)

| # | Punt | Default in dit plan | Waarom |
|---|---|---|---|
| B1 | Rollen in Team | Functieomschrijvingen ("Techniek & implementatie"), geen titels | Eigendom blijft bij Sander; titels suggereren een andere structuur |
| B2 | Foto's in Team | Monogram-tegels voor alle drie, tot er drie professionele foto's zijn | Eén echte foto naast twee lege vakken oogt onaf |
| B3 | Referentie lunchregistratie-app | Anoniem opnemen, zonder klantnaam | Businessplan noemt het als track record; **check toestemming opdrachtgever** vóór livegang |
| B4 | Kaart "Grip op AI-gebruik" (token-dashboard) | Opgenomen (`published: true`) | Staat in het businessplan als instap-tool; op `false` zetten verbergt hem |
| B5 | Auditprijs verrekenen bij implementatie | Niet op de site | Status in businessplan is *Direction*, nog niet besloten |
| B6 | Missie- en visieteksten | Werkteksten uit het businessplan | Samenvoegen tot één tekst is nog een open actie |
| B7 | Garantie bij implementatie | "Garantieperiode na oplevering" (geen "30 dagen") | Businessplan noemt geen termijn |
| B8 | Doelgroep | "Kleine mkb-bedrijven", geen aantal medewerkers | Open vraag in businessplan; eerder websitebesluit |
| B9 | "Contact" in het menu | Geen aparte tekstlink; de oranje knop "Kennismaken" gaat naar `#contact` | Twee links naar hetzelfde doel in één balk oogt rommelig |

---

## Nieuwe paginaopbouw

| # | Anker | Sectie | Thema | Status |
|---|---|---|---|---|
| 01 | `#chaos` | Hero | donker | **Aangepast:** nieuwe kop en lead, strook "Wat we doen" met vier onderdelen |
| 02 | `#missie` | Missie | donker | **Nieuw** |
| 03 | `#werkwijze` | Aanpak | donker | **Herschreven:** vijf algemene stappen van de audit, geen voorbeeldproces |
| 04 | `#aanbod` | Aanbod | licht | **Teksten aangescherpt**, opbouw gelijk |
| 05 | `#cases` | Business cases | donker | **Nieuw** |
| 06 | `#team` | Team | donker | **Vervangt** `#over-mij` |
| 07 | `#contact` | Contact | licht | Wij-vorm, verder gelijk |

Navigatie: **Missie · Aanpak · Aanbod · Business cases · Team** + knop **Kennismaken**. Doellengte desktop: ± 8,5 schermhoogtes in totaal (nu ± 7,5); de twee nieuwe secties zijn elk maximaal ± 1 scherm.

---

## Stap 0 — Inventaris en branch

**Waarom:** sinds fase 7 zijn er nog fixes en de visitekaart bij gekomen; controleer dat de bestandsnamen hieronder kloppen.

**Wat:** branch `fase-8-herpositionering`. Lees `CLAUDE.md`, `.claude/SOUL.md`, de bovenste entry van `.claude/memory/session-log.md`, ADR-005, ADR-008, ADR-009, ADR-014, ADR-015, en de huidige code van `src/sections/`, `src/components/site/NavBar.astro`, `src/components/site/Chapter.astro`, `src/scripts/nav-progress.ts`, `src/scripts/motion/`, `src/i18n/nl.ts`, `src/layouts/BaseLayout.astro`. Noteer afwijkingen in de session-log voordat je begint.

**Bekende bug om mee te nemen:** op mobiel (390px) loopt het woord "geautomatiseerde" in de huidige h1 buiten beeld. De nieuwe kop lost dit grotendeels op, maar voeg ook een vangnet toe (stap 5).

---

## Stap 1 — ADR-016 en SOUL bijwerken

**Waarom:** de site gaat van een eenmanszaak-verhaal naar een team-verhaal; dat raakt de toon en de opbouw die in SOUL en ADR-015 zijn vastgelegd.

**Create** `.claude/decisions/ADR-016-herpositionering-team.md`:
- *Context:* businessplan 9 dec 2026; team van drie; feedback dat de bovenkant niet direct zegt wat het bedrijf doet en dat voorbeelden de site minder professioneel maken.
- *Beslissing:* kernzin met titel "Nieuwe technologie, betrouwbaar ingezet." (h1) en subtitel "Zodat je team meer aankan en de kwaliteit gewaarborgd blijft." (direct onder de h1); als één zin met komma aan het begin van de meta-description en als visitekaart-tagline; één bron in `nl.ts`; wij-vorm; zeven secties (tabel hierboven); Werkwijze volgt de audit in vijf algemene stappen; snelmenu met disclosure op smalle schermen; juridisch blijft het de eenmanszaak van Sander (footer, privacy, voorwaarden ongewijzigd), geen eigendomstaal of titels op de site.
- *Gevolg:* ADR-015 blijft geldig voor het principe "abstract, geen pinning", maar de vier stappen daaruit zijn vervangen. `#over-mij` wordt doorgestuurd naar `#team`.

**Edit** `.claude/SOUL.md`:
- *Problem:* "Forgeline Optimizations (eenmanszaak van Sander Nales)" → "Forgeline Optimizations (eenmanszaak van Sander Nales, gerund door een team van drie)".
- *Wie deze site leest:* "(10–100 medewerkers)" → "(kleine mkb-bedrijven)"; "om te checken of Sander serieus is" → "om te checken of het bedrijf serieus is".
- *Wat de site moet doen:* "deze persoon is precies…" → "dit team is precies, eerlijk en kan het echt bouwen". Voeg eronder toe: "De kernzin is: *Nieuwe technologie, betrouwbaar ingezet. Zodat je team meer aankan en de kwaliteit gewaarborgd blijft.* Elke tekst op de site moet daarmee kloppen."
- *Documentatietoon:* "Sitetekst: Nederlands, ik-vorm naar je" → "Sitetekst: Nederlands, wij-vorm, je-vorm naar de bezoeker".
- Voeg toe onder *Niet-onderhandelbaar:* "Geen eigendomstaal of functietitels voor teamleden (geen oprichters, eigenaren, partners, CEO/CCO/CTO)."
- Vervang "Verzonnen voorbeeldgetallen staan altijd gelabeld als *Voorbeeld*" door "Geen voorbeeldprocessen of verzonnen getallen; visuals zijn abstract."

---

## Stap 2 — Teksten in `src/i18n/nl.ts`

**Waarom:** alle tekst komt uit i18n (ADR-008). Dit is de volledige nieuwe inhoud; secties die hier niet staan (legal, footer, 404-titel) blijven gelijk, behalve waar vermeld.

**Verwijder:** `overMij`, `common.example` (niet meer gebruikt), `werkwijze.steps` in de oude vorm, `hero.nodeIndex` blijft.

**Kernzin als één bron:** definieer hem bovenaan `nl.ts`, buiten het object, en verwijs ernaar. Zo kunnen de plekken nooit uit elkaar lopen.

```ts
// Waar Forgeline voor staat (ADR-016). Titel = h1, subtitel = regel eronder; `zin` is de lopende-tekstvorm
// voor de meta-description en de visitekaart. Wijzigen kan alleen hier.
const kernzinTitel = 'Nieuwe technologie, betrouwbaar ingezet.';
const kernzinSubtitel = 'Zodat je team meer aankan en de kwaliteit gewaarborgd blijft.';
const kernzin = {
  titel: kernzinTitel,
  subtitel: kernzinSubtitel,
  // "ingezet." + "Zodat" → "ingezet, zodat"
  zin: `${kernzinTitel.slice(0, -1)}, ${kernzinSubtitel[0].toLowerCase()}${kernzinSubtitel.slice(1)}`,
} as const;

export const nl = {
  kernzin,
  // …
} as const;
```
Controleer dat `kernzin.zin` exact "Nieuwe technologie, betrouwbaar ingezet, zodat je team meer aankan en de kwaliteit gewaarborgd blijft." oplevert (unit-test, zie Tests).

```ts
meta: {
  title: 'Forgeline Optimizations · Procesautomatisering & AI voor het mkb',
  description: `${kernzin.zin} Procesautomatisering en AI voor het mkb.`,
},
nav: {
  label: 'Hoofdnavigatie',
  skip: 'Ga naar de inhoud',
  cta: 'Kennismaken',
  menu: 'Menu',
  chapters: [
    { id: 'missie', label: 'Missie' },
    { id: 'werkwijze', label: 'Aanpak' },
    { id: 'aanbod', label: 'Aanbod' },
    { id: 'cases', label: 'Business cases' },
    { id: 'team', label: 'Team' },
  ],
},
common: {
  scrollCue: 'Scroll · volg de lijn',
},

hero: {
  kicker: 'Procesautomatisering & AI voor het mkb',
  kickerShort: 'Procesautomatisering & AI',
  title: kernzin.titel,
  subtitle: kernzin.subtitel,
  lead: 'Eerst een eerlijke analyse. Daarna automatiseren we alleen wat zich terugverdient, met of zonder AI. Voor kleine mkb-bedrijven in productie, handel en dienstverlening.',
  ctaPrimary: 'Plan een kennismaking',
  ctaSecondary: 'Bekijk onze aanpak',
  servicesLabel: 'Wat we doen',
  services: [
    { num: '01', title: 'Processen in kaart', text: 'Zichtbaar maken en samen één werkwijze afspreken.' },
    { num: '02', title: 'Automatiseren', text: 'Met vaste regels waar het kan, met AI waar het iets toevoegt.' },
    { num: '03', title: 'Maatwerkapplicaties', text: 'Kleine applicaties voor als geen standaardpakket past.' },
    { num: '04', title: 'Systemen koppelen', text: 'Geen overtypen meer, en bedrijfsdata die vindbaar is.' },
  ],
  nodeIndex: 'Stap ?',
  nodes: ['Handmatige stap', 'Kopiëren en plakken', 'Welke versie klopt?', 'Overtypen',
          'Wachten op antwoord', 'Losse lijstjes', 'Dubbel werk'],          // ongewijzigd
  nodesMobile: ['Handmatige stap', 'Overtypen', 'Welke versie klopt?'],    // ongewijzigd
},

missie: {
  kicker: 'Missie',
  title: 'Technologie waar het iets oplevert, niet overal',
  lead: 'We helpen organisaties meer te bereiken met dezelfde mensen en middelen: we zoeken de kansen en maken ze waar met de juiste inzet van technologie.',
  vision: {
    label: 'Waar we in geloven',
    text: 'Met de juiste inzet van technologie bereiken mensen meer, en houden ze tijd over voor het werk dat er echt toe doet.',
  },
  ambition: {
    label: 'Wat we willen bereiken',
    text: 'Minder werkdruk en herhalend werk, meer productiviteit in een krappe arbeidsmarkt, en werkplekken waar mensen zich kunnen ontwikkelen.',
  },
  principlesLabel: 'Zo werken we',
  principles: [
    { title: 'Eerst het probleem', text: 'We beginnen bij wat er in je bedrijf misgaat, niet bij een tool. AI zetten we alleen in waar het echt iets toevoegt.' },
    { title: 'Standaardiseren vóór automatiseren', text: 'Zonder afgesproken werkwijze geen automatisering. Wie chaos automatiseert, krijgt snellere chaos.' },
    { title: 'Gebouwd om te blijven draaien', text: 'Getest, gedocumenteerd en overgedragen. Geen demo, maar iets waar je team elke dag op kan bouwen.' },
    { title: 'De mens blijft aan zet', text: 'Waar oordeel of persoonlijk contact telt, blijft een mens betrokken. De beslissingen blijven bij jou.' },
  ],
},

werkwijze: {
  kicker: 'Aanpak',
  title: 'Eerst een eerlijke diagnose',
  lead: 'Elk traject begint met een Automation Audit. In drie tot vier weken brengen we in kaart waar tijd verloren gaat en geven we per processtap een eerlijk oordeel. Daarna weet je wat automatiseren oplevert, en wat niet.',
  steps: [
    {
      id: 'verkennen', num: '01', label: 'Verkennen',
      title: 'De vraag achter de vraag',
      text: 'Wil je iets doen met AI, of wil je efficiënter werken maar weet je niet waar? Allebei een goed begin. We starten bij de beslisser: wat wil je bereiken, en waar gaat het bedrijf naartoe? Vooraf kijken we welke systemen je gebruikt en of die te koppelen zijn, zodat er geen tijd gaat naar wat niet kan.',
      entries: ['Iets doen met AI', 'Efficiënter werken, maar waar?'],
      checklistLabel: 'Vooraf in beeld',
      checklist: ['Doelen en toekomstplannen', 'Organisatie en rollen', 'Systemen en koppelingen', 'Volumes en rapportages'],
    },
    {
      id: 'kaart', num: '02', label: 'In kaart',
      title: 'Meelopen met wie het werk doet',
      text: 'Samen met het management zetten we de processen op papier. Daarna lopen we mee met de mensen die het werk doen. We vragen naar de laatste keer, niet naar hoe het zou moeten, en noteren ook de uitzonderingen.',
      cardLabel: 'Per processtap',
      fields: ['Wat er gebeurt', 'Hoe vaak', 'Hoe lang', 'In welk systeem', 'Wie het doet', 'Uitzonderingen'],
    },
    {
      id: 'score', num: '03', label: 'Scoren',
      title: 'Elke stap krijgt een score',
      text: 'Per processtap wegen we vijf dingen. Zo zie je in één overzicht waar de meeste tijd, fouten en risico zitten, en wat technisch haalbaar is.',
      tableCaption: 'Waarop we elke processtap scoren',
      criteria: [
        { name: 'Tijd', text: 'Hoe vaak × hoe lang, in uren per maand' },
        { name: 'Foutgevoeligheid', text: 'Hoe vaak het misgaat, en wat dat kost' },
        { name: 'Afhankelijkheid', text: 'Of het werk op één persoon draait' },
        { name: 'Impact op de klant', text: 'Of je klant het merkt als het misgaat of traag is' },
        { name: 'Automatiseerbaarheid', text: 'Of er een koppeling is en de invoer digitaal binnenkomt' },
      ],
    },
    {
      id: 'oordeel', num: '04', label: 'Oordeel',
      title: 'Niet alles moet automatisch. En niet alles heeft AI nodig.',
      text: 'Elke stap krijgt een van vier uitkomsten. Of een stap helemaal kan verdwijnen, beslis jij; wij stellen die vraag wel. Klik op een soort werk en zie hoe we het beoordelen.',
    },
    {
      id: 'advies', num: '05', label: 'Advies',
      title: 'Een plan dat je kunt uitvoeren',
      text: 'Je krijgt de kansen op volgorde van wat ze opleveren, een quick win om mee te beginnen en een roadmap, met een indicatie van de implementatiekosten. We presenteren de uitkomsten in een sessie van ongeveer een uur, met een managementsamenvatting.',
      deliverableIndex: 'Opgeleverd',
      deliverables: ['Proces- en systeemoverzicht', 'Scoretabel per probleem', 'Kansen met kosten en baten', 'Quick-win-voorstel', 'Roadmap'],
    },
  ],
  verdict: {
    stepsLabel: 'Soorten werk',
    labels: {
      rules: 'Automatiseren · zonder AI',
      ai: 'Automatiseren · met AI',
      wait: 'Eerst standaardiseren',
      no: 'Niet automatiseren',
    },
    items: {
      overtypen: { /* title, shortTitle, reason: ongewijzigd */ },
      rommelig: { /* ongewijzigd */ },
      documenten: { /* ongewijzigd */ },
      persoonlijk: {
        title: 'Persoonlijk contact en afwegingen',
        shortTitle: 'Persoonlijk contact',
        reason: 'Klanten willen een mens spreken, en afwegingen horen bij jou. Wij maken de informatie overzichtelijk; de beslissing blijft van jou.',
      },
    },
  },
},

aanbod: {
  kicker: 'Aanbod',
  title: 'Van diagnose tot draaiende oplossing',
  lead: 'We beginnen met een audit tegen een vaste prijs. De beste kans daaruit bouwen we, en daarna houden we hem draaiend.',
  services: [
    {
      num: '01', kicker: 'Instap', title: 'Automation Audit',
      text: 'Een gestructureerde diagnose van je processen en systemen, met per stap een eerlijk oordeel.',
      items: ['Proces- en systeemoverzicht', 'Kansen met kosten en baten, plus een quick win', 'Wat je níet moet automatiseren'],
      meta: '3–4 weken · vaste prijs',
    },
    {
      num: '02', kicker: 'Bouwen', title: 'Implementatie',
      text: 'We bouwen de beste kans uit de audit, testen hem en dragen hem over aan je team.',
      items: ['Plan, bouw en tests', 'Documentatie en overdracht', 'Garantieperiode na oplevering'],
      meta: 'Vaste scope · vaste prijs',
    },
    {
      num: '03', kicker: 'Onderhoud', title: 'Care & Development',
      text: 'We houden het draaiend en verbeteren het, maand na maand.',
      items: ['Monitoring en fixes', 'Kleine verbeteringen', 'Periodieke procescheck'],
      meta: 'Maandelijks abonnement',
    },
  ],
  note: 'Prijzen bespreken we in een eerste gesprek. Afhankelijk van je regio en sector is een deel van het advieswerk subsidiabel; we wijzen je de weg.',
  noteMobile: 'Prijzen bespreken we in een eerste gesprek.',
  cta: 'Vraag een audit aan',
},

cases: {
  kicker: 'Business cases',
  title: 'Waar we bedrijven mee helpen',
  lead: 'De vragen waar we het vaakst mee aan de slag gaan. Of en hoe het bij jou past, blijkt uit de audit.',
  problemLabel: 'Het probleem',
  solutionLabel: 'Wat we bouwen',
  items: {
    kennis: {
      title: 'Bedrijfskennis direct vindbaar',
      problem: 'Informatie zit verspreid over mappen, mailboxen en hoofden.',
      solution: 'Een AI-assistent die antwoord geeft uit je eigen documenten en systemen, binnen je eigen omgeving. Het makkelijkst in Microsoft 365; Google Drive of een eigen server kan ook.',
    },
    koppelen: {
      title: 'Systemen die met elkaar praten',
      problem: 'Gegevens worden overgetypt tussen ERP, boekhouding, webshop en Excel.',
      solution: 'Een koppeling die gegevens één keer vastlegt en overal bijwerkt. Mogelijk zodra een systeem een API of een andere veilige route naar de data heeft.',
    },
    opvolging: {
      title: 'Aanvragen sneller opgevolgd',
      problem: 'Aanvragen blijven liggen in een volle mailbox.',
      solution: 'Binnenkomende aanvragen automatisch vastleggen, op tijd opvolgen en het gesprek voorbereiden. Een mens beslist wat er de deur uitgaat.',
    },
    tokens: {
      title: 'Grip op AI-gebruik',
      problem: 'Het AI-gebruik groeit, maar niemand ziet waar de kosten heen gaan.',
      solution: 'Een overzicht van waar je AI-tokens naartoe gaan, en waar het slimmer en goedkoper kan.',
    },
  },
  reference: {
    label: 'Referentie',
    title: 'Maatwerk webapplicatie voor lunchregistratie',
    text: 'Voor een opdrachtgever bouwden we een webapplicatie waarmee medewerkers hun lunch registreren. Gebouwd op Microsoft Azure, met inloggen via het Microsoft-account van het bedrijf, en opgeleverd met documentatie en een verwerkersovereenkomst.',
    meta: 'Maatwerkapplicatie · Microsoft Azure',
  },
  cta: 'Herken je dit? Plan een kennismaking',
},

team: {
  kicker: 'Team',
  title: 'Eén team, van analyse tot code',
  lead: 'Bedrijfskunde, klantcontact en techniek in één team. Wie je oplossing bouwt, blijft ook je vaste aanspreekpunt.',
  people: {
    stan: {
      name: 'Stan Lageman',
      role: 'Bedrijfsanalyse & strategie',
      text: 'Brengt de organisatie in kaart voordat er iets gebouwd wordt: processen, rollen en waar de waarde zit.',
    },
    sten: {
      name: 'Sten Poetskoke',
      role: 'Klantrelaties & marketing',
      text: 'Je eerste aanspreekpunt, van kennismaking tot een samenwerking die goed blijft lopen.',
    },
    sander: {
      name: 'Sander Nales',
      role: 'Techniek & implementatie',
      text: 'Werktuigbouwkundige en software-engineer (TU Delft). Leidt de technische analyse en bouwt de oplossingen.',
    },
  },
  facts: [
    { label: 'Aanpak', value: 'Eerst analyse, dan bouwen' },
    { label: 'Prijzen', value: 'Vaste prijs, vaste scope' },
    { label: 'Contact', value: 'info@forgelineoptimizations.nl' },
  ],
},
```

**Wijzig in bestaande sleutels (wij-vorm):**

| Sleutel | Nieuw |
|---|---|
| `contact.next.steps` | `['We reageren binnen twee werkdagen.', 'We plannen een kennismaking van 20 minuten.', 'Je krijgt een voorstel voor een audit, met vaste prijs.']` |
| `received.metaDescription` | `'Je aanvraag is binnen. We reageren binnen twee werkdagen.'` |
| `received.lead` | `'We lezen je bericht persoonlijk en reageren binnen twee werkdagen.'` |
| `visitekaart.tagline` | `kernzin.zin` |

`contact.title`, `contact.lead`, formuliervelden, `contact.privacy` ("Ik ga akkoord…" is de bezoeker die spreekt, dat blijft), `footer`, `legal` en `notFound`: ongewijzigd.

Pas `src/i18n/types.ts` aan als het `Dictionary`-type de nieuwe sleutels niet automatisch afleidt. Gebruik in de secties dezelfde type-cast als `Werkwijze.astro` nu doet voor tuples met verschillende vorm.

---

## Stap 3 — Data

**Waarom:** volgorde en publicatiestatus horen in `src/data/`, tekst in i18n (zelfde patroon als `verdicts.ts`).

**Create** `src/data/cases.ts`:
```ts
// Welke business cases op de site staan, in welke volgorde, en welk oordeel-label ze dragen.
// Teksten: t(locale).cases.items[id]. `verdict` is optioneel: niet elke case past in één label.
import type { Verdict } from './verdicts';

export const cases = [
  { id: 'kennis', verdict: 'ai', published: true },
  { id: 'koppelen', verdict: 'rules', published: true },
  { id: 'opvolging', verdict: 'ai', published: true },
  { id: 'tokens', verdict: undefined, published: true }, // B4: op false zetten om te verbergen
] as const satisfies readonly { id: string; verdict: Verdict | undefined; published: boolean }[];

export const showReference = true; // B3: alleen true met toestemming van de opdrachtgever
```

**Create** `src/data/team.ts`:
```ts
// Volgorde van het team en optionele foto's. Zolang niet alle drie een foto hebben, tonen we
// voor iedereen een monogram (B2): één foto naast twee lege vakken oogt onaf.
export const team = [
  { id: 'stan', initials: 'SL' },
  { id: 'sten', initials: 'SP' },
  { id: 'sander', initials: 'SN' },
] as const;
export const usePhotos = false;
```

`src/data/verdicts.ts`: ongewijzigd (ids en uitkomsten blijven gelijk). `src/data/site.ts`: ongewijzigd; `personalEmail` blijft bestaan voor de visitekaart maar wordt niet meer op de hoofdpagina getoond.

---

## Stap 4 — Navigatie: snelmenu (`NavBar.astro`, `nav-progress.ts`, `components.css`)

**Waarom:** met vijf onderdelen moet de bezoeker direct kunnen springen, ook op mobiel, waar de hoofdstuklinks nu helemaal verborgen zijn.

**Desktop (≥ 1100px):** de bestaande `ol.fl-nav__chapters` met de vijf labels uit `nav.chapters`, ongewijzigde stijl (vierkantje + label, actief = oranje gevuld, gepasseerd = oranje rand). Knop "Kennismaken" rechts, ongewijzigd.

**Smal (< 1100px):** de inline lijst verdwijnt; in de plaats een disclosure-menu tussen logo en knop:
```astro
<details class="fl-nav__menu" data-nav-menu>
  <summary class="fl-label fl-nav__menu-btn">
    <span class="fl-nav__menu-icon" aria-hidden="true"></span>{d.nav.menu}
  </summary>
  <ol class="fl-nav__menu-list">
    {d.nav.chapters.map((c) => <li><a href={`#${c.id}`} data-nav-chapter={c.id}>{c.label}</a></li>)}
  </ol>
</details>
```
- `<details>` werkt zonder JS (progressive enhancement). Het paneel opent als volle breedte onder de nav (`position: absolute; inset-inline: 0; top: 100%`), achtergrond `surface` van het actieve thema, haarlijn `line` onder, links 18px Saira 600 met dezelfde vierkantjes, ruime tikvlakken (min. 44px hoog).
- Icoon: drie horizontale strepen van 2px, rechte hoeken, `currentColor`; open = kruis. Geen icoonbibliotheek.
- JS (klein script in `NavBar.astro`): sluit het menu bij klik op een link, bij `Escape` (focus terug op `summary`) en bij klik buiten het menu.
- `nav-progress.ts`: werkt al met `[data-nav-chapter]`; zorg dat `aria-current`/`is-done` op beide lijsten worden gezet (er zijn nu twee links per hoofdstuk). Update het commentaar "Over mij en Contact hebben geen label" → "Hero en Contact hebben geen label".
- Mobiel: het logo-icoon en de 2px-voortgangsbalk blijven zoals ze zijn.

---

## Stap 5 — Hero: in één oogopslag (`Hero.astro`)

**Waarom:** de bezoeker moet zonder scrollen zien *waar we voor staan* (de kernzin), *wat* we doen, *voor wie*, en *hoe je contact opneemt*.

**Gemeten (11 dec, prototype op de huidige build):** met de kernzin als titel + subtitel past alles in de huidige tweekoloms opbouw. De titel valt op twee regels, en het chaos-veld kan bijna op de oude grootte blijven. De strook "Wat we doen" eindigt op 737px (1440 × 900) en 679px (1280 × 800), dus ruim binnen het eerste scherm.

**Opbouw desktop (≥ 900px):** de bestaande twee kolommen blijven, plus één nieuwe rij:
1. **Rij 1, zoals nu:** tekstkolom | chaos-veld. De tekstkolom bevat in deze volgorde: kicker, h1 (`kernzin.titel`), **subtitel** (`kernzin.subtitel`, nieuw), lead, knoppen (primair "Plan een kennismaking" → `#contact`, secundair `d.ctaSecondary` → `#werkwijze`). `gap` in de tekstkolom: `var(--space-5)`. Chaos-veld: `--chaos-scale` 0,8 vanaf 1300px en 0,7 tussen 1100 en 1300px (nu 1 en 0,8).
2. **Rij 2, nieuw, volle breedte** (`grid-column: 1 / -1`): de strook **Wat we doen**. `fl-label` "Wat we doen" als `sr-only` (de strook spreekt voor zich), daaronder `<ol class="hero__services">` met vier kolommen (`grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: var(--space-8)`), `border-top: 1px solid var(--line)`, `padding-top: var(--space-5)`. Per item: klein oranje vierkantje (zoals de nav-markers) + `fl-label` met `num` in `forge`, titel (Saira 600, 18/24, `ink`), tekst (14/21, `ink-muted`).

**De h1 en de subtitel:**
```css
.hero__title {            /* naast fl-display: lettertype, gewicht en kleur blijven daarvan */
  font-size: clamp(40px, 4.6vw, 68px);
  line-height: 1.05;
  text-wrap: balance;
}
.hero__subtitle {
  margin: 0;
  font-family: var(--font-display);   /* Saira; gebruik de bestaande token-naam */
  font-weight: 500;
  font-size: clamp(20px, 1.9vw, 28px);
  line-height: 1.25;
  color: var(--ink);                  /* sterker dan de lead (ink-muted), zwakker dan de h1 door maat en gewicht */
  max-width: 560px;
  text-wrap: balance;
}
.hero .fl-lead { max-width: 560px; }  /* lead mag iets kleiner: 16/25 */
```
Gemeten met deze waarden: h1 66px en twee regels op 1440 ("Nieuwe technologie, / betrouwbaar ingezet."), 59px en twee regels op 1280, 40px en vier regels op 390. De subtitel valt overal op twee regels. Geen horizontale overloop. Breek de titel niet met `<br>`; `text-wrap: balance` regelt de regelval. De subtitel is een `<p>`, geen kop: de h1 is de enige kop in de hero.

**Hiërarchie in één blik:** titel (groot, wit) → subtitel (middel, wit, Saira) → lead (klein, grijs, Arial) → knop. Dat zijn drie tekstlagen; houd de afstand tussen h1 en subtitel kleiner (`var(--space-3)`) dan die tussen subtitel en lead (`var(--space-5)`), zodat titel en subtitel als één geheel lezen.

**"Scroll · volg de lijn":** het startpunt van de forge line en dit label liggen onder in de hero. Controleer op 1280 × 800 dat ze niet over de strook vallen; zo nodig komen ze onder de strook en mag de hero iets hoger zijn dan het scherm.

**Mobiel (< 900px):** kicker, h1 (40px), subtitel (20px), lead, primaire knop, dan de vier diensten als verticale lijst (vierkantje + titel + tekst), daarna de drie chaos-nodes zoals nu.

**Vangnet tegen overlopen:** in de stijl van `.fl-display` (of lokaal in de hero): `overflow-wrap: break-word; hyphens: auto;` (de pagina heeft `lang="nl"`). Test: geen horizontale scroll op 360px en 390px breed.

**Beweging (`chapters/hero.ts`):** bestaande chaos-animatie blijft. De strook fadet in na de tekst (`autoAlpha 0 → 1, y 12 → 0`, gestaffeld per item, eenmalig). Reduced motion / geen JS: direct zichtbaar.

---

## Stap 6 — Nieuwe sectie Missie (`src/sections/Missie.astro`, `#missie`)

**Waarom:** het businessplan heeft een missie, visie en kernprincipes; de bezoeker die wil weten *waarom* dit bedrijf anders werkt, vindt dat hier, kort.

**Structuur:** `<Chapter id="missie" num="02" theme="dark" kicker title lead>` (lead = de missie). Daaronder `.chapter__visual.missie` met twee kolommen op desktop (`grid-template-columns: minmax(0, 360px) minmax(0, 1fr); column-gap: var(--space-16)`):
- **Links:** twee blokken (`vision`, `ambition`): `fl-label` + alinea (17/27, `ink-muted`). Tussen de blokken `var(--space-8)`.
- **Rechts:** `fl-label` "Zo werken we" + 2 × 2 raster van vier principes. Elk principe is een `fl-card` in de donkere variant met een oranje haarlijn van 24px bovenaan (zelfde detail als de actieve ServiceCard), `h3` (20/26, Saira 600) en tekst (15/23, `ink-muted`).
- **Mobiel:** alles onder elkaar; principes als één kolom.

**Beweging:** nieuw `src/scripts/motion/chapters/missie.ts`: blokken en kaarten faden eenmalig in (`autoAlpha`, `y: 16`, stagger 0,08). Geen scrub, geen pin. Reduced motion / geen JS: zichtbaar.

**Lengte:** maximaal ± 1 schermhoogte op desktop.

---

## Stap 7 — Werkwijze herschrijven: de audit in vijf algemene stappen (`Werkwijze.astro`, `chapters/werkwijze.ts`)

**Waarom:** Sander wil het scrollen houden, maar zonder voorbeeldproces (geen "Binnenkomst → Verwerken", geen "Collega A/B/C"). De stappen volgen nu hoe we de audit echt uitvoeren: verkennen, in kaart brengen, scoren, oordeel, advies. De visuals zijn abstract: ze laten zien *wat we vastleggen en hoe we beoordelen*, niet een verzonnen bedrijf.

**Houd:** `Chapter` met rail-ticks per stap (`data-forge-tick`), `ol.fl-steps` met `li.fl-step`, de stap-opmaak (label `num · label`, `h3`, tekst links; visual rechts), geen pinning, scrub per stap (`start: 'top 80%'`, `end: 'center 50%'`, `scrub: 0.6`). Chapter-nummer wordt `03`.

**Hoogte:** vijf stappen in plaats van vier. Verlaag de `padding-block` van `.fl-step` naar `var(--space-12)` zodat het hoofdstuk ± 3 schermen blijft.

**Verwijder:** de markup en CSS van `wk-map`, `wk-std` (banen, samenvoeg-SVG) en de horizontale `wk-auto`-rij; hergebruik de lijn-stijl van `wk-auto` in de verticale variant van stap 05.

### 01 · Verkennen — `data-step="verkennen"`, visual `.wk-intake`
- Links boven elkaar twee `fl-chip`'s met `entries` (de twee soorten vragen), via een korte samenvoeg-SVG (twee stippel-curves → één doorgetrokken lijn, zelfde stijl als de oude `wk-std__merge`) naar een paneel rechts.
- Paneel: `fl-card` donker, kop `fl-label` "Vooraf in beeld", daaronder een lijst van vier regels; elke regel heeft een vierkantje van 10 × 10 (rand `line-strong`) + tekst (15/23).
- *Beweging:* chips faden in, curves tekenen zich (stroke-dashoffset), daarna worden de vierkantjes één voor één gevuld met `forge` (ook terug bij terugscrollen). Eindtoestand: alle vier gevuld.

### 02 · In kaart — `data-step="kaart"`, visual `.wk-record`
- Boven: een horizontale lijn met vijf kleine, **naamloze** nodes (vierkant 28 × 28, rand `line-strong`, poortjes links/rechts zoals `ProcessNode port`). De middelste is gemarkeerd.
- Vanuit de middelste node loopt een verticale verbindingslijn naar een kaart eronder: `fl-label` "Per processtap" en zes regels: label links (`fields`), rechts een lege balk (6px hoog, `line`-kleur, **gelijke breedte voor alle regels**, zodat niets op een waarde lijkt).
- *Beweging:* de middelste node krijgt `forge`-rand, de verbindingslijn tekent zich, daarna tekenen de balken zich van 0 naar 100% breedte, één voor één. Eindtoestand: alles getekend.

### 03 · Scoren — `data-step="score"`, visual `.wk-score`
- Een echte `<table>` met `<caption class="sr-only">` (`tableCaption`), kolommen *Criterium* | *Wat we wegen* (kolomkoppen `fl-label`), vijf rijen uit `criteria`. Rechts in elke rij een decoratieve schaal van vijf lege vierkantjes (8 × 8, rand `line-strong`, `aria-hidden`), **nooit gevuld**: het is een schaal, geen score.
- *Beweging:* een oranje markering (2px links van de rij + rij-achtergrond `surface-raised`) loopt van rij 1 naar rij 5 mee met de scroll. Eindtoestand: geen markering, alle rijen gelijk.
- Mobiel: de tabel wordt een lijst van blokken (criterium vet, uitleg eronder); de schaal vervalt.

### 04 · Oordeel — `data-step="oordeel"`, visual `.wk-verdict`
- De bestaande `VerdictCard` met vier soorten werk en vier uitkomsten, ongewijzigd in markup en gedrag (`verdict.ts`). Alleen het `data-step`-id wordt `oordeel` (was `advies`) en de tekst komt uit de nieuwe stap.
- *Beweging:* zoals nu: eenmalige fade-in, nooit terugdraaien (zie commentaar in `werkwijze.ts` over het verdwijnen bij tikken op mobiel).

### 05 · Advies — `data-step="advies"`, visual `.wk-report`
- Verticale stapel van vijf `ProcessNode`'s (`deliverables`), met links de oranje lijn (verticale variant van `wk-auto__line` met `fl-wire--flow`). Begintoestand `state="standard"`; eindtoestand `state="automated"` met index `deliverableIndex` ("Opgeleverd").
- *Beweging:* de lijn tekent zich van boven naar beneden; de nodes gaan één voor één naar `automated` (ook terug bij terugscrollen). Onderaan loopt de lijn door uit de kaart: de brug naar het lichte Aanbod ("het licht gaat aan", bestaande `fl-dawn`).

**Mobiel (< 900px), alle stappen:** tekst boven, visual eronder; alleen fades per stap (zoals nu), behalve de flow-animatie van stap 05 die via CSS loopt.
**Zonder JS / reduced motion:** alle eindtoestanden; alle vier verdict-panelen onder elkaar (bestaande `html:not(.js)`-regels).

---

## Stap 8 — Aanbod (`Aanbod.astro`)

**Waarom:** Sander vindt deze witte sectie mooi; alleen de tekst wordt scherper en klopt nu met het businessplan (de audit duurt 3–4 weken, niet één week).

**Wat:** alleen het hoofdstuknummer `03` → `04`. Teksten komen uit stap 2. Geen wijziging aan `ServiceCard`, layout of beweging. Controleer dat de drie kaarten even hoog blijven nu de eerste kaart een iets langere bullet heeft.

---

## Stap 9 — Nieuwe sectie Business cases (`src/sections/Cases.astro`, `#cases`)

**Waarom:** de bezoeker wil zien welke concrete problemen we oplossen. Dit zijn de focus-use-cases uit het businessplan, algemeen beschreven, plus de ene echte referentie. Geen verzonnen klanten of getallen.

**Structuur:** `<Chapter id="cases" num="05" theme="dark" kicker title lead>`, daaronder:
- `<ul class="fl-cases">`: raster 2 × 2 op desktop (`grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6)`), één kolom op mobiel. Alleen cases met `published: true`, in de volgorde van `cases.ts`.
- **Nieuw component** `src/components/ui/CaseCard.astro`: `fl-card` donker, `padding: var(--space-8)`. Inhoud: `h3` (titel, 22/28, Saira 600); `fl-label` "Het probleem" + probleemregel (15/23, `ink-muted`); `fl-label` "Wat we bouwen" + oplossing (15/23, `ink`); onderaan, als `verdict` gezet is, de bestaande `Badge` met het label uit `werkwijze.verdict.labels`. Zo komt "met AI / zonder AI" uit de aanpak terug in de cases.
- **Referentie** (alleen als `showReference`): één brede kaart onder het raster, omlijnd (`line-strong`), zonder vulling; `fl-label` "Referentie", `h3`, tekst, en `meta` als `fl-label` onderaan.
- Onder de kaarten: `Button variant="link" href="#contact" arrow` met `cases.cta`.

**Beweging:** nieuw `chapters/cases.ts`: kaarten faden eenmalig in, gestaffeld. Geen scrub.

**Lengte:** ± 1 schermhoogte op desktop.

---

## Stap 10 — Team vervangt Over mij (`src/sections/Team.astro`, `#team`)

**Waarom:** het bedrijf is een team van drie; de site praat in de wij-vorm. Juridisch verandert er niets (zie *Eigendom* bovenaan).

**Structuur:** `<Chapter id="team" num="06" theme="dark" kicker title lead>`, daaronder:
- `<ul class="fl-team">`: drie kolommen op desktop, één kolom op mobiel. Per persoon:
  - Monogram-tegel (4:5, `surface-raised`, haarlijn `line`, initialen in Saira 700, 48px, `ink-muted`, `aria-hidden`). Als `usePhotos` true is: `astro:assets` `Image` met `alt="{naam}, {rol}"`.
  - `h3` naam (Saira 600, 22/28), `fl-label` rol, tekst (15/23, `ink-muted`).
- Daaronder de `facts`-rij in de bestaande `fl-profile__facts`-stijl.
- Geen persoonlijk e-mailadres op deze sectie (alleen `info@` via de facts en de footer).

**Verwijder:** `src/sections/OverMij.astro`, `src/scripts/motion/chapters/over-mij.ts`. Het tijdelijke portret blijft in `src/assets/images/` (niet verwijderen; wordt mogelijk later gebruikt).
**Create:** `chapters/team.ts` (eenmalige fade per persoon, gestaffeld).

---

## Stap 11 — Contact en pagina samenstellen

- `Contact.astro`: hoofdstuknummer `05` → `07`. Teksten uit stap 2; verder niets wijzigen.
- `src/pages/index.astro`: volgorde `Hero, Missie, Werkwijze, Aanbod, Cases, Team, Contact`.
- `src/scripts/motion/index.ts`: `chapters = [hero, missie, werkwijze, aanbod, cases, team, contact]` (volgorde = paginavolgorde).
- `src/layouts/BaseLayout.astro`: breid het bestaande redirect-script voor oude ankers uit: `#over-mij` → `#team` (naast de bestaande fase-7-ankers → `#werkwijze`).
- **Forge line:** `buildPath` en de anchors per `Chapter` horen generiek te werken. Controleer visueel dat de lijn door alle zeven secties loopt, dat de rail-ticks van Werkwijze (nu vijf) op hoogte van de stap-labels staan, en dat de `fl-dawn` aan de bovenrand van Aanbod nog klopt.
- **Thema's:** controleer dat de nav het juiste thema overneemt bij de overgang Aanbod (licht) → Business cases (donker).

---

## Stap 12 — Documentatie bijwerken

- `CLAUDE.md`: intro ("in zeven hoofdstukken"), architectuur (zeven secties en ankers), modulekaart, fase 8 in de fasetabel en mijlpalen, ADR-016 in "Belangrijkste beslissingen", conventie-voorbeeld bij Bestanden (`Team.astro` ↔ `#team`). Zet de nog openstaande fase-5-taken onder een kopje "Nog open uit fase 5", zodat de huidige fase 8 is.
- `docs/storyboard.md`: bovenaan "Sinds fase 8 (ADR-016): zeven secties; Werkwijze volgt de audit in vijf stappen; Missie, Business cases en Team zijn nieuw." Beschrijf de nieuwe secties en de beweging per stap (uit stap 5–10).
- `docs/README.md` → Open punten: punt 7 (doelgroep) opgelost: "kleine mkb-bedrijven"; punt 10 vervalt. Noteer als opgelost: "Kernzin vastgesteld (11 dec 2026): titel + subtitel, staat als `kernzin` in `nl.ts`". Voeg toe: teamfoto's (B2), toestemming referentie (B3), definitieve missie-/visietekst (B6), audit-verrekening (B5).
- `.claude/docs/README.md`: fase 8 toevoegen; dit plan opslaan als `.claude/docs/fase-8-herpositionering.md`.
- `src/sections/CLAUDE.md`, `src/scripts/CLAUDE.md`, `src/data/CLAUDE.md`, `src/components/CLAUDE.md`: inventaris bijwerken.

---

## Tests

### Aanpassen
| Bestand | Wijziging |
|---|---|
| `tests/unit/i18n.test.ts` | `every verdict has text` blijft; nieuw: `every published case has text` (elke id in `cases.ts` heeft `title/problem/solution`); `every team member has text`; `no prices` blijft |
| `tests/e2e/sections.spec.ts` | `chapters in order` = chaos, missie, werkwijze, aanbod, cases, team, contact; `themes`: aanbod en contact-formulier licht, rest donker |
| `tests/e2e/smoke.spec.ts` | nav (desktop 1440) toont Missie · Aanpak · Aanbod · Business cases · Team + "Kennismaken" |
| `tests/e2e/verdict.spec.ts` | locators via `[data-step="oordeel"]` i.p.v. `advies`; verder gelijk |
| `tests/e2e/motion.spec.ts` | `reduced motion = end state` op stap `advies`: alle vijf nodes `automated`; stap `verkennen`: vier gevulde vierkantjes; `anchors still land` met nav "Aanpak" en "Team" |
| `tests/e2e/werkwijze.spec.ts` | herschrijven, zie hieronder |
| `tests/e2e/a11y.spec.ts` | axe ook met het mobiele menu open |

### `tests/e2e/werkwijze.spec.ts` (herschreven)
| Test | Controleert |
|---|---|
| `five steps in order` | `data-step` = verkennen, kaart, score, oordeel, advies; elk met één `h3` |
| `core message` | bevat "Niet alles moet automatisch" en "niet alles heeft AI nodig" |
| `ai vs rules distinct` | zoals nu, met `[data-step="oordeel"]` |
| `no example process` | `#werkwijze` bevat geen "Collega", "Binnenkomst", "Verwerken" |
| `no concrete numbers` | `#werkwijze` bevat geen `/\d+\s?(min|uur|×\s?\d)/` (let op: "Hoe vaak × hoe lang" mag) |
| `score is a real table` | `[data-step="score"] table` met `caption` en 5 rijen in `tbody` |
| `old anchors redirect` | `/#oordeel` → `#werkwijze`; `/#over-mij` → `#team` |

### Nieuw — `tests/e2e/herpositionering.spec.ts`
| Test | Controleert |
|---|---|
| `hero says what we do` | op 1440 × 900 en 1280 × 800: h1, lead, primaire knop én alle vier `.hero__services li` hebben `boundingBox().y + height ≤ innerHeight` |
| `kernzin in the hero` | de h1 van `/` is exact `nl.kernzin.titel` (zonder dubbele punt) en beslaat op 1440 en 1280 breed maximaal twee regels; het element direct na de h1 is `.hero__subtitle` met exact `nl.kernzin.subtitel` |
| `kernzin everywhere` | `<meta name="description">` begint met `nl.kernzin.zin`; `/visitekaart` toont `nl.kernzin.zin` |

In `tests/unit/i18n.test.ts` komt er ook een test `kernzin.zin` bij: die is exact "Nieuwe technologie, betrouwbaar ingezet, zodat je team meer aankan en de kwaliteit gewaarborgd blijft.", en `kernzin.titel` bevat geen dubbele punt.
| `no horizontal overflow` | op 360 en 390 breed: `scrollWidth ≤ innerWidth` op de hele pagina |
| `mobile menu` | op 390: `summary` "Menu" zichtbaar; openen → vijf links; klik "Business cases" → URL `#cases`, menu dicht; opnieuw openen + `Escape` → dicht en focus op `summary` |
| `menu without JS` | met `javaScriptEnabled: false`: menu opent via `summary` en de links werken |
| `we-form` | `#main` bevat geen losse woorden `ik`, `mij`, `mijn` (regex `\b(ik|mij|mijn)\b`, hoofdletterongevoelig), met uitzondering van het privacy-label in het formulier |
| `no ownership language` | de pagina bevat geen `/oprichter|eigenaar|vennoot|\bCEO\b|\bCCO\b|\bCTO\b/i` |
| `legal unchanged` | footer toont nog steeds KvK, btw en het adres uit `site.ts` |
| `team of three` | `#team` heeft drie `h3`'s met de drie namen |
| `cases respect data` | aantal `.fl-cases > li` = aantal `published: true` in `cases.ts` |

Representatieve test:
```ts
test('hero says what we do, above the fold', async ({ page }) => {
  for (const size of [{ width: 1440, height: 900 }, { width: 1280, height: 800 }]) {
    await page.setViewportSize(size);
    await page.goto('/');
    const items = page.locator('#chaos .hero__services li');
    await expect(items).toHaveCount(4);
    for (const el of [page.locator('#chaos h1'), page.locator('#chaos a[href="#contact"]'), items.last()]) {
      const box = (await el.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(size.height);
    }
  }
});
```

Daarna: `npm run check`, `npm run test`, `npm run test:e2e`, `npm run lhci` (≥ 0,95 op alle vier categorieën, desktop en mobiel) en axe zonder serious/critical. Let op uit de session-log: `astro preview` mag maar één keer tegelijk draaien; stop een eigen preview voordat je e2e start.

---

## Acceptatiecriteria
- [ ] Bovenaan staat de titel "Nieuwe technologie, betrouwbaar ingezet." als h1 (maximaal twee regels op desktop, geen dubbele punt), direct daaronder de subtitel. De lopende-tekstvorm staat aan het begin van de meta-description en op de visitekaart. Alles uit één bron in `nl.ts`.
- [ ] Bovenaan staat in één oogopslag wat Forgeline doet: kop, lead en de vier onderdelen van "Wat we doen" zijn zichtbaar zonder te scrollen op 1440 × 900 en 1280 × 800.
- [ ] Het menu toont Missie · Aanpak · Aanbod · Business cases · Team + "Kennismaken"; onder 1100px via een menuknop die ook zonder JS werkt.
- [ ] Alle sitetekst staat in de wij-vorm; geen eigendomstaal of functietitels; footer, privacy en voorwaarden ongewijzigd.
- [ ] Werkwijze vertelt de audit in vijf algemene stappen, zonder voorbeeldproces of verzonnen getallen; scroll-animaties werken, geen pinning, eindtoestand bij reduced motion en zonder JS.
- [ ] Aanbod heeft dezelfde opbouw met aangescherpte teksten, inclusief "3–4 weken" voor de audit.
- [ ] Missie, Business cases en Team zijn elk maximaal ± 1 scherm hoog op desktop.
- [ ] Oude ankers (`#over-mij`, fase-7-ankers) komen op de juiste nieuwe sectie uit.
- [ ] Geen horizontale scroll op mobiel.
- [ ] Alle tests, axe en Lighthouse groen; ADR-016, SOUL en docs bijgewerkt.

## Samenvatting

| Bestand | Actie | Wat |
|---|---|---|
| `.claude/decisions/ADR-016-herpositionering-team.md` | **Create** | Besluit team, wij-vorm, zeven secties, eigendom ongewijzigd |
| `.claude/SOUL.md` | **Edit** | Team, wij-vorm, doelgroep, geen eigendomstaal |
| `src/i18n/nl.ts` | **Edit** | Nieuwe teksten (stap 2); `overMij` en `common.example` eruit |
| `src/i18n/types.ts` | **Audit** | Nieuwe sleutels |
| `src/data/cases.ts`, `src/data/team.ts` | **Create** | Volgorde, publicatie, foto-schakelaar |
| `src/components/site/NavBar.astro` | **Edit** | Vijf links, disclosure-menu onder 1100px |
| `src/scripts/nav-progress.ts` | **Edit** | Status op beide linklijsten |
| `src/styles/components.css` | **Edit** | Menu, `.hero__services`, `.fl-cases`, `.fl-team`, nieuwe `wk-*`-visuals; oude `wk-map`/`wk-std` eruit |
| `src/sections/Hero.astro` | **Edit** | Kernzin als h1 + subtitel, chaos-veld kleiner, strook "Wat we doen", overloop-vangnet |
| `src/sections/Missie.astro` | **Create** | Nieuwe sectie 02 |
| `src/sections/Werkwijze.astro` | **Edit** | Vijf algemene stappen, nummer 03 |
| `src/sections/Aanbod.astro` | **Edit** | Nummer 04 |
| `src/sections/Cases.astro`, `src/components/ui/CaseCard.astro` | **Create** | Nieuwe sectie 05 |
| `src/sections/Team.astro` | **Create** | Nieuwe sectie 06 |
| `src/sections/OverMij.astro` | **Delete** | Vervangen door Team |
| `src/sections/Contact.astro` | **Edit** | Nummer 07 |
| `src/pages/index.astro` | **Edit** | Nieuwe volgorde |
| `src/layouts/BaseLayout.astro` | **Edit** | `#over-mij` → `#team` |
| `src/scripts/motion/chapters/werkwijze.ts` | **Edit** | Animaties voor de vijf nieuwe stappen |
| `src/scripts/motion/chapters/hero.ts` | **Edit** | Fade-in van de strook |
| `src/scripts/motion/chapters/missie.ts`, `cases.ts`, `team.ts` | **Create** | Eenmalige fades |
| `src/scripts/motion/chapters/over-mij.ts` | **Delete** | Vervangen door `team.ts` |
| `src/scripts/motion/index.ts` | **Edit** | Registratie in paginavolgorde |
| `CLAUDE.md`, `docs/storyboard.md`, `docs/README.md`, `.claude/docs/README.md`, `src/*/CLAUDE.md` | **Edit** | Documentatie |
| `tests/unit/i18n.test.ts`, `tests/e2e/sections.spec.ts`, `smoke.spec.ts`, `verdict.spec.ts`, `motion.spec.ts`, `a11y.spec.ts`, `werkwijze.spec.ts` | **Edit** | Nieuwe structuur |
| `tests/e2e/herpositionering.spec.ts` | **Create** | 11 tests |
