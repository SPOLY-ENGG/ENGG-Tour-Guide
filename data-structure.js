// Hand-authored hierarchy mapping the guide-type → discovery-group → sub-group
// navigation to the matching entry in window.TOUR_SCRIPTS (see data-scripts.js).
// Based on SPOH27 ENGG Plan v5.1 (SPOH2027_Engineering_Tours_Overview.pdf).
window.TOUR_STRUCTURE = {
  public: {
    label: 'Public Tour Guide',
    icon: '👥',
    tint: 2,
    intro: 'Scheduled public tours from T1621 — the same guide stays with each sub-group from Discovery to SP I&I and back to T1621.',
    groups: [
      {
        id: 'eee',
        name: 'EEE Discovery',
        tint: 1,
        summary: '4 sub-groups · 4 guides per run · Briefing at LT12C',
        subgroups: [
          { id: 'dase', name: 'DASE group', stop: 'DASE Discovery · T12101A', key: 'Public - EEE Discovery - DASE Group' },
          { id: 'dcpe', name: 'DCPE group', stop: 'DCPE Discovery · T12101B', key: 'Public - EEE Discovery - DCPE Group' },
          { id: 'deb', name: 'DEB group', stop: 'DEB Discovery · T12101C', key: 'Public - EEE Discovery - DEB Group' },
          { id: 'deee', name: 'DEEE group', stop: 'DEEE Discovery · T12101D', key: 'Public - EEE Discovery - DEEE Group' },
        ],
      },
      {
        id: 'mae',
        name: 'MAE Discovery',
        tint: 2,
        summary: '2 sub-groups · 2 guides per run · Briefing at AMC (W13)',
        subgroups: [
          { id: 'dmro', name: 'DMRO group', stop: 'DMRO Activity Showcase · AMC', key: 'Public - MAE Discovery - DMRO Group' },
          { id: 'dme', name: 'DME group', stop: 'DME Activity Showcase · AMC', key: 'Public - MAE Discovery - DME Group' },
        ],
      },
      {
        id: 'aero',
        name: 'Aero Discovery',
        tint: 3,
        summary: 'L4 then L2 together · Group 1 / Group 2 split at I&I only · Briefing at T18A405',
        subgroups: [
          { id: 'group-1', name: 'Group 1', stop: 'L4 Flight Sim → L2 Hangar + drones · I&I half 1', key: 'Public - Aero Discovery - Aero Discovery Group', half: 0 },
          { id: 'group-2', name: 'Group 2', stop: 'L4 Flight Sim → L2 Hangar + drones · I&I half 2', key: 'Public - Aero Discovery - Aero Discovery Group', half: 1 },
        ],
      },
    ],
  },
  sec: {
    label: 'Sec School Tour Guide',
    icon: '🏫',
    tint: 3,
    intro: 'Round-robin tours for scheduled school groups — ACERs hand over students at each tour’s start point and meet them again at T11SQ after I&I.',
    groups: [
      {
        id: 's1-eee',
        name: 'Tour S1 · EEE Discovery',
        tint: 1,
        summary: '40 students · 4 groups of 10 · LT12A → T11SQ',
        subgroups: [
          { id: 'dase', name: 'DASE group', stop: 'DASE Discovery · T12101A', key: 'Sec - Tour S1 - EEE Discovery - DASE Group' },
          { id: 'dcpe', name: 'DCPE group', stop: 'DCPE Discovery · T12101B', key: 'Sec - Tour S1 - EEE Discovery - DCPE Group' },
          { id: 'deb', name: 'DEB group', stop: 'DEB Discovery · T12101C', key: 'Sec - Tour S1 - EEE Discovery - DEB Group' },
          { id: 'deee', name: 'DEEE group', stop: 'DEEE Discovery · T12A607 (Biomedical Lab)', key: 'Sec - Tour S1 - EEE Discovery - DEEE Group' },
        ],
      },
      {
        id: 's2-mae',
        name: 'Tour S2 · MAE Discovery',
        tint: 2,
        summary: '20 students · 2 groups of 10 · W13, AMC → T11SQ',
        subgroups: [
          { id: 'dmro', name: 'DMRO group', stop: 'DMRO Activity Showcase · AMC', key: 'Sec - Tour S2 - MAE Discovery - DMRO Group' },
          { id: 'dme', name: 'DME group', stop: 'DME Activity Showcase · AMC', key: 'Sec - Tour S2 - MAE Discovery - DME Group' },
        ],
      },
      {
        id: 's3-dare',
        name: 'Tour S3 · DARE Discovery',
        tint: 3,
        summary: '20 students, L2 only · 2 groups of 10, swap · T18A210 → T11SQ',
        subgroups: [
          { id: 'group-1', name: 'Group 1', stop: 'L2 Hangar → drone course', key: 'Sec - Tour S3 - DARE Discovery - Group 1' },
          { id: 'group-2', name: 'Group 2', stop: 'Drone course → L2 Hangar', key: 'Sec - Tour S3 - DARE Discovery - Group 2' },
        ],
      },
    ],
  },
};
