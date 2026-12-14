// SP I&I floor plan (Eleven Square, T11SQ) booth positions, for the
// "Find your booths at I&I" map on each tour's script page.
// Positions are approximate (read off the supplied floor plan PDF,
// PREVIEW_-_SPII_T11SQ_LAYOUT_-_V7) as a % of the image's displayed
// width/height — nudge a booth's xPct/yPct here if it's off.
window.II_MAP = {
  image: 'assets/ii-layout.png',
  boothPositions: {
    'DI12EI': { xPct: 57.9, yPct: 27.9 },
    'DI17EI': { xPct: 58.0, yPct: 44.4 },
    'SI12EI': { xPct: 27.4, yPct: 37.7 },
    'SI11EI': { xPct: 19.8, yPct: 42.0 },
    'DI13EI': { xPct: 53.5, yPct: 38.9 },
    'DI16EI': { xPct: 52.5, yPct: 26.3 },
    'DI15EI': { xPct: 46.2, yPct: 41.0 },
    'DI14EI': { xPct: 44.1, yPct: 26.1 },
    'DI04MI': { xPct: 36.0, yPct: 20.2 },
    'DI03MI': { xPct: 36.1, yPct: 27.9 },
    'SI02MI': { xPct: 26.7, yPct: 17.5 },
    'SI01MI': { xPct: 32.8, yPct: 42.6 },
    'DI01MI': { xPct: 41.8, yPct: 40.6 },
    'DI02MI': { xPct: 36.1, yPct: 38.9 },
    'AI03E': { xPct: 41.6, yPct: 79.8 },
    'AI02E': { xPct: 29.4, yPct: 91.6 },
  },
  // Which 2 booth codes belong to each tour script (same keys as window.TOUR_SCRIPTS).
  tourBooths: {
    'Public - EEE Discovery - DASE Group': ['DI12EI', 'DI17EI'],
    'Public - EEE Discovery - DCPE Group': ['SI12EI', 'SI11EI'],
    'Public - EEE Discovery - DEB Group': ['DI13EI', 'DI16EI'],
    'Public - EEE Discovery - DEEE Group': ['DI15EI', 'DI14EI'],
    'Public - MAE Discovery - DMRO Group': ['DI04MI', 'DI03MI'],
    'Public - MAE Discovery - DME Group': ['SI02MI', 'SI01MI'],
    'Public - Aero Discovery - L4-first Group': ['DI01MI', 'DI02MI'],
    'Public - Aero Discovery - L2-first Group': ['AI03E', 'AI02E'],
    'Sec - Tour S1 - EEE Discovery - DASE Group': ['DI15EI', 'DI14EI'],
    'Sec - Tour S1 - EEE Discovery - DCPE Group': ['DI13EI', 'DI16EI'],
    'Sec - Tour S1 - EEE Discovery - DEB Group': ['SI12EI', 'SI11EI'],
    'Sec - Tour S1 - EEE Discovery - DEEE Group': ['DI12EI', 'DI17EI'],
    'Sec - Tour S2 - MAE Discovery - DMRO Group': ['DI04MI', 'DI03MI'],
    'Sec - Tour S2 - MAE Discovery - DME Group': ['SI01MI', 'SI02MI'],
    'Sec - Tour S3 - DARE Discovery - Hangar-first Group': ['DI01MI', 'DI02MI'],
    'Sec - Tour S3 - DARE Discovery - Drone-first Group': ['AI03E', 'AI02E'],
  },
};
