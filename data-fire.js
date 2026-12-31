// Fire evacuation plan, from "Fire Safety Video Recording for SPOH27" (briefing transcript) and the campus zone table.
window.FIRE = {
  contacts: [
    { label: 'Campus Security', value: '6772 1234', tel: '67721234' },
    { label: 'SCDF', value: 'Direct them to enter SP by Gate 1' },
  ],
  response: [
    'Shout “Fire! Fire!” to alert people around you.',
    'Call Campus Security (6772 1234), or call SCDF and tell them to enter SP by Gate 1.',
    'Activate the nearest manual call point (break the glass).',
    'Use a fire extinguisher only if it is safe to do so.',
  ],
  alarms: [
    { name: '1st alarm — Alert', text: 'Check your area for fire, smoke or heat. Wait for the next signal.' },
    { name: '2nd alarm — Evacuate', text: 'Real fire confirmed. Evacuate now. Also announced by PA message or loud hailer.' },
  ],
  pass: [['P', 'Pull the pin'], ['A', 'Aim the nozzle at the base of the fire'], ['S', 'Squeeze the handle'], ['S', 'Sweep side to side across the fire']],
  // Key locations. Assembly points come from the campus zone table below (block -> zone).
  // `medical` is the nearer of the two medical points, judged from the campus map (T16 is about equally far from both).
  venues: [
    { place: 'SPCC', use: 'Counseling Area', primary: 'SPCC Plaza', alternate: 'Multi Purpose Field', medical: 'SPCC Level 2', who: 'First aiders' },
    { place: 'T1621', use: 'Counseling Area', primary: 'SPCC Plaza', alternate: 'Multi Purpose Field', medical: 'SPCC Level 2', who: 'First aiders' },
    { place: 'T12101A-D and T12A607', use: 'EEE Discovery', primary: 'T11 Square', alternate: 'SPCC Plaza', medical: 'T12', who: 'Paramedics' },
    { place: 'AMC', use: 'MAE Discovery', primary: 'SPCC Plaza', alternate: 'Multi Purpose Field', medical: 'SPCC Level 2', who: 'First aiders' },
    { place: 'Aerohub', use: 'Aero Discovery and DARE Discovery', primary: 'SPCC Plaza', alternate: 'Car park D-2', medical: 'SPCC Level 2', who: 'First aiders' },
  ],
  // Positions are pixels on assets/sp-campus-map.webp (1771 x 1120).
  map: {
    image: 'assets/sp-campus-map.webp', w: 1771, h: 1120,
    places: {
      t11sq: { x: 1235, y: 465, r: 66, label: 'T11 Square' },
      plaza: { x: 1012, y: 322, r: 56, badge: [40, 40], label: 'SPCC Plaza' },
      field: { x: 925, y: 545, r: 72, label: 'Multi Purpose Field' },
      d2: { x: 1110, y: 402, r: 40, badge: [40, 40], label: 'Car park D-2' },
      spcc2: { x: 960, y: 232, r: 46, label: 'SPCC Level 2 (first aiders)' },
      t12med: { x: 1108, y: 318, r: 36, label: 'T12 (paramedics)' },
      amb: { x: 1110, y: 402, r: 50, label: 'Car park D-2, next to T12' },
    },
    // One tab each: fire = [assembly, alternate], med = medical aid, dots = our locations.
    tabs: [
      { name: 'SPCC', fire: ['plaza', 'field'], med: 'spcc2', dots: [{ x: 962, y: 236, label: 'SPCC', dx: 18, dy: -8, anchor: 'start' }] },
      { name: 'T1621', fire: ['plaza', 'field'], med: 'spcc2', dots: [{ x: 957, y: 390, label: 'T1621', dx: -22, dy: 11, anchor: 'end' }] },
      { name: 'T12', fire: ['t11sq', 'plaza'], med: 't12med', dots: [{ x: 1150, y: 300, label: 'T12 / T12A', dx: 30, dy: -8, anchor: 'start' }] },
      { name: 'Aerohub', fire: ['plaza', 'd2'], med: 'spcc2', dots: [{ x: 855, y: 185, label: 'Aerohub', dx: -22, dy: 10, anchor: 'end' }] },
      { name: 'AMC', fire: ['plaza', 'field'], med: 'spcc2', dots: [{ x: 718, y: 358, label: 'AMC', dx: 0, dy: -26, anchor: 'middle' }] },
      { name: 'Ambulance', fire: [], med: 'amb', medLabel: 'Ambulance', dots: [] },
    ],
  },
  security: {
    intro: 'Intruder or terrorist attack: tell any SP staff or security officer, or call Campus Security (6772 1234).',
    steps: [
      ['RUN', 'Run away from the danger.'],
      ['HIDE', 'If you cannot escape, hide. Keep quiet and put your phone on silent.'],
      ['TELL', 'When it is safe, inform the police: call 999 or SMS 70999. If you cannot talk, give your location and what is happening.'],
    ],
  },
  medical: {
    intro: 'Your own safety comes first. If you feel unwell yourself, tell your tutor or next of kin.',
    cases: [
      { level: 'Light injury', example: 'Small cuts, bruises', action: 'Go to the first aiders at the info booth, SPCC Level 2. At a school block, tell any staff — first aiders are called on site.' },
      { level: 'Less serious', example: 'Sprained ankle, nausea, vomiting', action: 'Tell any staff nearby or call Campus Security. A first aider and the on-site paramedic will attend.' },
      { level: 'Serious / life-threatening', example: 'Unconscious, bleeding heavily', action: 'Tell any staff and call Campus Security (6772 1234). The on-site paramedic and an ambulance are activated; the person is taken to A&E.' },
    ],
    where: [
      ['Paramedics & incident management officers', 'T12 — T12103 on Day 1 and Day 2, LT12D on Day 3 (as stated in the briefing)'],
      ['First aiders', 'SPCC Level 2 (info booth)'],
      ['Ambulance', 'Car park D-2, next to T12'],
    ],
  },
  zones: [
    { zone: 1, school: 'ABE', primary: 'Car park A-3', alternate: 'Car park A-2, tennis court', blocks: 'Admin, W4, W5, W5A, T2, T3, T3A, T5, T3B' },
    { zone: 2, school: 'SMA', primary: 'Car park C-1', alternate: 'Car park C-2', blocks: 'ISC, T1, T1A, W1, W2, W3, FC2, AMTC' },
    { zone: 3, school: 'Library', primary: 'Car park A-3', alternate: 'Car park A-2, tennis court', blocks: 'Library, Library Ext, Innovillage, T4, T4A' },
    { zone: 4, ours: 'EEE Discovery (T12) · I&I (T11SQ)', school: 'EEE', primary: 'T6 to T10: T11 Square · T12 & T12A: T11 Square', alternate: 'T6 to T10: Car park A3 · T12 & T12A: SPCC Plaza', blocks: 'T6, T7, T8, T9, T10, T12, T12A' },
    { zone: 5, school: 'CLS', primary: 'SPCC Plaza', alternate: 'Car park E-5', blocks: 'T11A, T11B, T11C' },
    { zone: 6, school: 'SA', primary: 'Multi Purpose Field', alternate: 'Basketball Courts', blocks: 'FC3, FC5, KKC Complex, Student Development Centre, Polycentre, T11 (Moberly), Sport Arena, Polycentre Annex, T10A' },
    { zone: 7, ours: 'Counseling Area (SPCC, T1621) · MAE Discovery (AMC, W13)', school: 'MAE', primary: 'SPCC Plaza', alternate: 'Multi Purpose Field', blocks: 'W12, W13, W14, Auditorium, Convention Centre, T14, T15, T16, T17, T18' },
    { zone: 8, school: 'SOC', primary: 'Car park F-3', alternate: 'Car park G-2', blocks: 'T19, T20, T21, T22, Hilltop Library, FC6, MLT12, MLT8-11' },
    { zone: 9, ours: 'Aero & DARE Discovery (Aerohub, T18A)', school: 'SB', primary: 'SPCC Plaza', alternate: 'Car park D-2', blocks: 'T18A, T18B' },
  ],
};
