// Volgorde van het team en optionele foto's. Zolang niet alle drie een foto hebben, tonen we
// voor iedereen een monogram (B2): één foto naast twee lege vakken oogt onaf.
export const team = [
  { id: 'stan', initials: 'SL' },
  { id: 'sten', initials: 'SP' },
  { id: 'sander', initials: 'SN' },
] as const;

// Op true zodra src/assets/images/team-<id>.jpg voor alle drie bestaat.
export const usePhotos: boolean = false;
