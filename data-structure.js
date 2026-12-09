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
        summary: '2 sub-groups, swap halfway (L4 / L2) · Briefing at T18A405',
        subgroups: [
          { id: 'l4-first', name: 'L4-first group', stop: 'L4 Flight Sim → L2 Hangar + drones', key: 'Public - Aero Discovery - L4-first Group' },
          { id: 'l2-first', name: 'L2-first group', stop: 'L2 Hangar + drones → L4 Flight Sim', key: 'Public - Aero Discovery - L2-first Group' },
        ],
      },
    ],
  },
  sec: {
    label: 'Sec School Tour Guide',
    icon: '🏫',
    tint: 3,
    intro: 'Round-robin tours for scheduled school groups — ACERs hand over and collect students at each tour’s handover point.',
    groups: [
      {
        id: 's1-eee',
        name: 'Tour S1 · EEE Discovery',
        tint: 1,
        summary: '40 students · 4 groups of 10 · Handover at LT12A',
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
        summary: '20 students · 2 groups of 10 · Handover at W13, AMC',
        subgroups: [
          { id: 'dmro', name: 'DMRO group', stop: 'DMRO Activity Showcase · AMC', key: 'Sec - Tour S2 - MAE Discovery - DMRO Group' },
          { id: 'dme', name: 'DME group', stop: 'DME Activity Showcase · AMC', key: 'Sec - Tour S2 - MAE Discovery - DME Group' },
        ],
      },
      {
        id: 's3-dare',
        name: 'Tour S3 · DARE Discovery',
        tint: 3,
        summary: '20 students, L2 only · 2 groups of 10, swap · Handover at T18A210',
        subgroups: [
          { id: 'hangar-first', name: 'Hangar-first group', stop: 'L2 Hangar → drone course', key: 'Sec - Tour S3 - DARE Discovery - Hangar-first Group' },
          { id: 'drone-first', name: 'Drone-first group', stop: 'Drone course → L2 Hangar', key: 'Sec - Tour S3 - DARE Discovery - Drone-first Group' },
        ],
      },
    ],
  },
};
