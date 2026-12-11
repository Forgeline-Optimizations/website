// Welke business cases op de site staan, in welke volgorde, en welk oordeel-label ze dragen.
// Teksten: t(locale).cases.items[id]. `verdict` is optioneel: niet elke case past in één label.
import type { Verdict } from './verdicts';

export const cases = [
  { id: 'kennis', verdict: 'ai', published: true },
  { id: 'koppelen', verdict: 'rules', published: true },
  { id: 'opvolging', verdict: 'ai', published: true },
  { id: 'tokens', verdict: undefined, published: true }, // B4: op false zetten om te verbergen
] as const satisfies readonly { id: string; verdict: Verdict | undefined; published: boolean }[];

export const showReference: boolean = false; // B3: pas op true met toestemming van de opdrachtgever
