# Module: i18n

**Verantwoordelijkheid:** alle zichtbare tekst van de site, per taal. Niet: bedrijfsgegevens die niet vertaald worden (`src/data/site.ts`).
**Fase:** 2 — ⏳

## Bestanden
- `nl.ts` — `export const nl = { … } as const` met de sleutels uit `docs/content-nl.md`.
- `types.ts` — `export type Dictionary = Widen<typeof nl>;` (zelfde vorm als `nl`, maar letterlijke strings verbreed tot `string`, anders zou `en.ts` exact de Nederlandse tekst moeten bevatten). Later: `export const en: Dictionary = …`.
- `index.ts` — `export type Locale = 'nl' | 'en'; export function t(locale: Locale): Dictionary` (valt terug op `nl`).
- `legal/privacy.nl.md`, `legal/voorwaarden.nl.md` — juridische teksten van Sander, letterlijk overgenomen (koppen vanaf `##`; frontmatter `updated`, en `version` bij de voorwaarden). Te lang en te opgemaakt voor `nl.ts`; Claude schrijft hier geen juridische inhoud, alleen opmaak (links, `<e-mail>`-autolinks). Engels later als `*.en.md`.

## Ontwerpkeuzes
- Geneste objecten per sectie (`hero`, `werkwijze`, …), zoals de sleutels in `docs/content-nl.md`. `kernzin` (fase 8) staat boven het object en is de enige bron voor h1, subtitel, meta-description en visitekaart-tagline. Elk hoofdstuk heeft een `name` (hoofdstuknaam in kolom 2, fase 9; de `kicker` is daar vervallen). `werkwijze` is een lijst van drie kaarten (`tiles`: analyse, beoordeling, advies) plus `verdict.labels` (de vier oordelen, voor de badges in Business cases); `hero` heeft sinds fase 10 geen `nodes`/`nodesMobile`/`nodeIndex` meer (ADR-018); `overMij` is terug (fase 9) met `personName` voor de persoonsnaam, `team` bestaat niet meer; `inzicht`/`standaard`/`automatisch`/`oordeel` bestaan niet meer ([ADR-015](../../.claude/decisions/ADR-015-verhaal-inkorten.md)).
- `visitekaart` (los plan, `.claude/docs/visitekaart-implementation-plan.md`): tekst voor de verborgen kaart op `/visitekaart` — hoort niet bij een fase/hoofdstuk van de forge line, maar volgt verder dezelfde regel (geen tekst in componenten). Persoonlijke contactgegevens (naam, rol, telefoon) staan niet hier maar in `src/data/visitekaart.ts`.
- Lijsten (nodes, stappen, beloftes) als arrays van objecten, niet als losse sleutels.
- Tekst met een link (privacy-checkbox) als drie delen: `before`, `linkText`, `after`.
- Na fase 2 is `nl.ts` de bron; `docs/content-nl.md` krijgt bovenaan de regel "Vervangen door `src/i18n/nl.ts`".
- Geen HTML in strings, op `<strong>` na voor de vetgedrukte namen in lijsten: gebruik daarvoor aparte velden (`label`, `text`).
