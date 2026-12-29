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
};
