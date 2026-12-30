// I&I booth configuration per event day and session (Singapore time), from
// SPOH2027_II_Booth_Assignment_ENGG_Tour_4_Days_Full_Coverage_rev1_30.12.26.xlsx
// and the SPOH2027_Engineering_Tours_Overview "Programme at a Glance":
//   Wed 6 Jan   Secondary school tours only, AM (11am-3pm) / PM (3-5pm)
//   Thu/Fri     Public and Secondary school tours, full day
//   Sat 9 Jan   Public tours only, AM (11am-3pm) / PM (3-5pm)
// The booths change by day and, on Wed/Sat, between AM and PM. `from` is a
// session's start in minutes after midnight (the first session also covers
// anything earlier). Booths are keyed date -> session -> script key. Public Aero
// is one group that splits in 2 halves at I&I only, so its entry is
// { halves: [[half 1 booths], [half 2 booths]] }.
// Booth codes are the V7 floor-plan codes, matched by project title (the sheet
// sometimes carries register codes such as DI11EI/SI13EI instead).
window.II_DAYS = {
  "days": [
    {
      "date": "2027-01-06",
      "label": "Day 1",
      "short": "Wed 6 Jan",
      "sessions": [
        {
          "id": "AM",
          "label": "AM session (11am–3pm)",
          "from": 0,
          "tours": [
            "sec"
          ],
          "note": "Secondary school tours (S1 EEE · S2 MAE · S3 DARE)."
        },
        {
          "id": "PM",
          "label": "PM session (3–5pm)",
          "from": 900,
          "tours": [
            "sec"
          ],
          "note": "Secondary school tours (S1 EEE · S2 MAE · S3 DARE)."
        }
      ]
    },
    {
      "date": "2027-01-07",
      "label": "Day 2",
      "short": "Thu 7 Jan",
      "sessions": [
        {
          "id": "ALL",
          "label": "",
          "from": 0,
          "tours": [
            "public",
            "sec"
          ],
          "note": "Public and Secondary school tours run today."
        }
      ]
    },
    {
      "date": "2027-01-08",
      "label": "Day 3",
      "short": "Fri 8 Jan",
      "sessions": [
        {
          "id": "ALL",
          "label": "",
          "from": 0,
          "tours": [
            "public",
            "sec"
          ],
          "note": "Public and Secondary school tours run today."
        }
      ]
    },
    {
      "date": "2027-01-09",
      "label": "Day 4",
      "short": "Sat 9 Jan",
      "sessions": [
        {
          "id": "AM",
          "label": "AM session (11am–3pm)",
          "from": 0,
          "tours": [
            "public"
          ],
          "note": "Public tours (EEE · MAE · Aero Discovery)."
        },
        {
          "id": "PM",
          "label": "PM session (3–5pm)",
          "from": 900,
          "tours": [
            "public"
          ],
          "note": "Public tours (EEE · MAE · Aero Discovery)."
        }
      ]
    }
  ],
  "booths": {
    "2027-01-06": {
      "AM": {
        "Sec - Tour S1 - EEE Discovery - DASE Group": [
          {
            "code": "SI11EI",
            "title": "Smart Bins: Real-Time Waste Tracking"
          },
          {
            "code": "SI05TI",
            "title": "Development of Gentle Skincare for Sensitive Skin"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DCPE Group": [
          {
            "code": "DI14EI",
            "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
          },
          {
            "code": "DI10BCI",
            "title": "Transdisciplinary Project - AI Hybrid Film Production"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DEB Group": [
          {
            "code": "DI13EI",
            "title": "EyeBot: Your AI Buddy for Eye Care"
          },
          {
            "code": "DI17EI",
            "title": "One Team, Many Robots: The Future of Smart Factories"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DEEE Group": [
          {
            "code": "DI12EI",
            "title": "Guided 360: Practise in VR, Thrive in Real Life"
          },
          {
            "code": "DI07D",
            "title": "TriageAI - AI in Cybersecurity"
          }
        ],
        "Sec - Tour S2 - MAE Discovery - DMRO Group": [
          {
            "code": "SI02MI",
            "title": "CircularAM : Recycling of 3D-printed plastic"
          },
          {
            "code": "SI03S",
            "title": "Water-jet Motorised Lifebuoy for Man-overboard Rescue"
          }
        ],
        "Sec - Tour S2 - MAE Discovery - DME Group": [
          {
            "code": "SI01MI",
            "title": "Project Skyscrub"
          },
          {
            "code": "SI08AI",
            "title": "Biodispersants and Low-phosphate Corrosion Inhibitor"
          }
        ],
        "Sec - Tour S3 - DARE Discovery - Group 1": [
          {
            "code": "AI02E",
            "title": "AeroInnovate: Inside the Avionics Powering Tomorrow's Drones"
          },
          {
            "code": "AI04I",
            "title": "SPINOFF Entrepreneurship Centre"
          }
        ],
        "Sec - Tour S3 - DARE Discovery - Group 2": [
          {
            "code": "AI01E",
            "title": "WorldSkills Singapore 2027"
          },
          {
            "code": "AI06CC",
            "title": "Sustainable Innovation Project and the Learning Express"
          }
        ]
      },
      "PM": {
        "Sec - Tour S1 - EEE Discovery - DASE Group": [
          {
            "code": "SI12EI",
            "title": "From Power Station to Your Plug: Real Engineering in 3D"
          },
          {
            "code": "SI09C",
            "title": "Spent Coffee Grounds to Sustainable Chocolate Innovation"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DCPE Group": [
          {
            "code": "DI16EI",
            "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
          },
          {
            "code": "DI05D",
            "title": "CYBIL Agent Seed"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DEB Group": [
          {
            "code": "DI14EI",
            "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
          },
          {
            "code": "DI08AI",
            "title": "AI-Quantity Take-off & Auto Bill of Quantities Generation"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DEEE Group": [
          {
            "code": "DI15EI",
            "title": "Meet Cite Check SG: Legal Citation Checking Under 5 Minutes"
          },
          {
            "code": "DI09BC",
            "title": "AI Incorporation into Existing Corporate Workstreams"
          }
        ],
        "Sec - Tour S2 - MAE Discovery - DMRO Group": [
          {
            "code": "DI02MI",
            "title": "AI-Enabled Vision Inspection System for Precision Components"
          },
          {
            "code": "DI03MI",
            "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
          }
        ],
        "Sec - Tour S2 - MAE Discovery - DME Group": [
          {
            "code": "DI04MI",
            "title": "AI-driven Robotic Arm"
          },
          {
            "code": "DI11CC",
            "title": "Step Into Anywhere : An AI Photo Booth"
          }
        ],
        "Sec - Tour S3 - DARE Discovery - Group 1": [
          {
            "code": "AI03E",
            "title": "AI for Engaged Learning in Engineering Modules"
          },
          {
            "code": "AI05FL",
            "title": "Bringing Ideas to Life - Digital Fabrication and Innovation"
          }
        ],
        "Sec - Tour S3 - DARE Discovery - Group 2": [
          {
            "code": "DI01MI",
            "title": "Changi Airport Airside Driving Virtual Reality program"
          },
          {
            "code": "DI06D",
            "title": "ATLAS - Automating Land Administration and Tracking"
          }
        ]
      }
    },
    "2027-01-07": {
      "ALL": {
        "Public - EEE Discovery - DASE Group": [
          {
            "code": "SI12EI",
            "title": "From Power Station to Your Plug: Real Engineering in 3D"
          },
          {
            "code": "SI04TI",
            "title": "Development of TOS Deep Treatment Masque"
          }
        ],
        "Public - EEE Discovery - DCPE Group": [
          {
            "code": "SI11EI",
            "title": "Smart Bins: Real-Time Waste Tracking"
          },
          {
            "code": "SI07TI",
            "title": "Low-Carbon Sustainable Concrete"
          }
        ],
        "Public - EEE Discovery - DEB Group": [
          {
            "code": "DI14EI",
            "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
          },
          {
            "code": "DI06D",
            "title": "ATLAS - Automating Land Administration and Tracking"
          }
        ],
        "Public - EEE Discovery - DEEE Group": [
          {
            "code": "SI01MI",
            "title": "Project Skyscrub"
          },
          {
            "code": "SI05TI",
            "title": "Development of Gentle Skincare for Sensitive Skin"
          }
        ],
        "Public - MAE Discovery - DMRO Group": [
          {
            "code": "DI02MI",
            "title": "AI-Enabled Vision Inspection System for Precision Components"
          },
          {
            "code": "DI06D",
            "title": "ATLAS - Automating Land Administration and Tracking"
          }
        ],
        "Public - MAE Discovery - DME Group": [
          {
            "code": "DI03MI",
            "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
          },
          {
            "code": "DI04MI",
            "title": "AI-driven Robotic Arm"
          }
        ],
        "Public - Aero Discovery - Aero Discovery Group": {
          "halves": [
            [
              {
                "code": "AI03E",
                "title": "AI for Engaged Learning in Engineering Modules"
              },
              {
                "code": "AI06CC",
                "title": "Sustainable Innovation Project and the Learning Express"
              }
            ],
            [
              {
                "code": "AI04I",
                "title": "SPINOFF Entrepreneurship Centre"
              },
              {
                "code": "AI05FL",
                "title": "Bringing Ideas to Life - Digital Fabrication and Innovation"
              }
            ]
          ]
        },
        "Sec - Tour S1 - EEE Discovery - DASE Group": [
          {
            "code": "DI13EI",
            "title": "EyeBot: Your AI Buddy for Eye Care"
          },
          {
            "code": "DI09BC",
            "title": "AI Incorporation into Existing Corporate Workstreams"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DCPE Group": [
          {
            "code": "DI05D",
            "title": "CYBIL Agent Seed"
          },
          {
            "code": "DI08AI",
            "title": "AI-Quantity Take-off & Auto Bill of Quantities Generation"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DEB Group": [
          {
            "code": "DI16EI",
            "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
          },
          {
            "code": "DI07D",
            "title": "TriageAI - AI in Cybersecurity"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DEEE Group": [
          {
            "code": "DI12EI",
            "title": "Guided 360: Practise in VR, Thrive in Real Life"
          },
          {
            "code": "DI17EI",
            "title": "One Team, Many Robots: The Future of Smart Factories"
          }
        ],
        "Sec - Tour S2 - MAE Discovery - DMRO Group": [
          {
            "code": "DI01MI",
            "title": "Changi Airport Airside Driving Virtual Reality program"
          },
          {
            "code": "DI15EI",
            "title": "Meet Cite Check SG: Legal Citation Checking Under 5 Minutes"
          }
        ],
        "Sec - Tour S2 - MAE Discovery - DME Group": [
          {
            "code": "SI02MI",
            "title": "CircularAM : Recycling of 3D-printed plastic"
          },
          {
            "code": "SI09C",
            "title": "Spent Coffee Grounds to Sustainable Chocolate Innovation"
          }
        ],
        "Sec - Tour S3 - DARE Discovery - Group 1": [
          {
            "code": "SI06TI",
            "title": "Carbonation Treatment of Steel Slag for Reclamation"
          },
          {
            "code": "SI10C",
            "title": "Gelatine-based Bioplastic Formulation"
          }
        ],
        "Sec - Tour S3 - DARE Discovery - Group 2": [
          {
            "code": "AI01E",
            "title": "WorldSkills Singapore 2027"
          },
          {
            "code": "AI02E",
            "title": "AeroInnovate: Inside the Avionics Powering Tomorrow's Drones"
          }
        ]
      }
    },
    "2027-01-08": {
      "ALL": {
        "Public - EEE Discovery - DASE Group": [
          {
            "code": "DI16EI",
            "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
          },
          {
            "code": "DI08AI",
            "title": "AI-Quantity Take-off & Auto Bill of Quantities Generation"
          }
        ],
        "Public - EEE Discovery - DCPE Group": [
          {
            "code": "DI15EI",
            "title": "Meet Cite Check SG: Legal Citation Checking Under 5 Minutes"
          },
          {
            "code": "DI09BC",
            "title": "AI Incorporation into Existing Corporate Workstreams"
          }
        ],
        "Public - EEE Discovery - DEB Group": [
          {
            "code": "SI11EI",
            "title": "Smart Bins: Real-Time Waste Tracking"
          },
          {
            "code": "SI12EI",
            "title": "From Power Station to Your Plug: Real Engineering in 3D"
          }
        ],
        "Public - EEE Discovery - DEEE Group": [
          {
            "code": "DI14EI",
            "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
          },
          {
            "code": "DI10BCI",
            "title": "Transdisciplinary Project - AI Hybrid Film Production"
          }
        ],
        "Public - MAE Discovery - DMRO Group": [
          {
            "code": "SI01MI",
            "title": "Project Skyscrub"
          },
          {
            "code": "SI08AI",
            "title": "Biodispersants and Low-phosphate Corrosion Inhibitor"
          }
        ],
        "Public - MAE Discovery - DME Group": [
          {
            "code": "SI02MI",
            "title": "CircularAM : Recycling of 3D-printed plastic"
          },
          {
            "code": "SI06TI",
            "title": "Carbonation Treatment of Steel Slag for Reclamation"
          }
        ],
        "Public - Aero Discovery - Aero Discovery Group": {
          "halves": [
            [
              {
                "code": "DI01MI",
                "title": "Changi Airport Airside Driving Virtual Reality program"
              },
              {
                "code": "DI02MI",
                "title": "AI-Enabled Vision Inspection System for Precision Components"
              }
            ],
            [
              {
                "code": "AI02E",
                "title": "AeroInnovate: Inside the Avionics Powering Tomorrow's Drones"
              },
              {
                "code": "AI04I",
                "title": "SPINOFF Entrepreneurship Centre"
              }
            ]
          ]
        },
        "Sec - Tour S1 - EEE Discovery - DASE Group": [
          {
            "code": "SI03S",
            "title": "Water-jet Motorised Lifebuoy for Man-overboard Rescue"
          },
          {
            "code": "SI09C",
            "title": "Spent Coffee Grounds to Sustainable Chocolate Innovation"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DCPE Group": [
          {
            "code": "DI12EI",
            "title": "Guided 360: Practise in VR, Thrive in Real Life"
          },
          {
            "code": "DI16EI",
            "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DEB Group": [
          {
            "code": "DI13EI",
            "title": "EyeBot: Your AI Buddy for Eye Care"
          },
          {
            "code": "DI17EI",
            "title": "One Team, Many Robots: The Future of Smart Factories"
          }
        ],
        "Sec - Tour S1 - EEE Discovery - DEEE Group": [
          {
            "code": "SI07TI",
            "title": "Low-Carbon Sustainable Concrete"
          },
          {
            "code": "SI10C",
            "title": "Gelatine-based Bioplastic Formulation"
          }
        ],
        "Sec - Tour S2 - MAE Discovery - DMRO Group": [
          {
            "code": "DI04MI",
            "title": "AI-driven Robotic Arm"
          },
          {
            "code": "DI11CC",
            "title": "Step Into Anywhere : An AI Photo Booth"
          }
        ],
        "Sec - Tour S2 - MAE Discovery - DME Group": [
          {
            "code": "DI03MI",
            "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
          },
          {
            "code": "DI06D",
            "title": "ATLAS - Automating Land Administration and Tracking"
          }
        ],
        "Sec - Tour S3 - DARE Discovery - Group 1": [
          {
            "code": "AI01E",
            "title": "WorldSkills Singapore 2027"
          },
          {
            "code": "AI06CC",
            "title": "Sustainable Innovation Project and the Learning Express"
          }
        ],
        "Sec - Tour S3 - DARE Discovery - Group 2": [
          {
            "code": "AI03E",
            "title": "AI for Engaged Learning in Engineering Modules"
          },
          {
            "code": "AI05FL",
            "title": "Bringing Ideas to Life - Digital Fabrication and Innovation"
          }
        ]
      }
    },
    "2027-01-09": {
      "AM": {
        "Public - EEE Discovery - DASE Group": [
          {
            "code": "DI13EI",
            "title": "EyeBot: Your AI Buddy for Eye Care"
          },
          {
            "code": "DI09BC",
            "title": "AI Incorporation into Existing Corporate Workstreams"
          }
        ],
        "Public - EEE Discovery - DCPE Group": [
          {
            "code": "DI14EI",
            "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
          },
          {
            "code": "DI08AI",
            "title": "AI-Quantity Take-off & Auto Bill of Quantities Generation"
          }
        ],
        "Public - EEE Discovery - DEB Group": [
          {
            "code": "DI15EI",
            "title": "Meet Cite Check SG: Legal Citation Checking Under 5 Minutes"
          },
          {
            "code": "DI01MI",
            "title": "Changi Airport Airside Driving Virtual Reality program"
          }
        ],
        "Public - EEE Discovery - DEEE Group": [
          {
            "code": "SI12EI",
            "title": "From Power Station to Your Plug: Real Engineering in 3D"
          },
          {
            "code": "SI01MI",
            "title": "Project Skyscrub"
          }
        ],
        "Public - MAE Discovery - DMRO Group": [
          {
            "code": "DI03MI",
            "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
          },
          {
            "code": "DI04MI",
            "title": "AI-driven Robotic Arm"
          }
        ],
        "Public - MAE Discovery - DME Group": [
          {
            "code": "DI02MI",
            "title": "AI-Enabled Vision Inspection System for Precision Components"
          },
          {
            "code": "DI06D",
            "title": "ATLAS - Automating Land Administration and Tracking"
          }
        ],
        "Public - Aero Discovery - Aero Discovery Group": {
          "halves": [
            [
              {
                "code": "AI04I",
                "title": "SPINOFF Entrepreneurship Centre"
              },
              {
                "code": "AI05FL",
                "title": "Bringing Ideas to Life - Digital Fabrication and Innovation"
              }
            ],
            [
              {
                "code": "AI01E",
                "title": "WorldSkills Singapore 2027"
              },
              {
                "code": "AI03E",
                "title": "AI for Engaged Learning in Engineering Modules"
              }
            ]
          ]
        }
      },
      "PM": {
        "Public - EEE Discovery - DASE Group": [
          {
            "code": "DI12EI",
            "title": "Guided 360: Practise in VR, Thrive in Real Life"
          },
          {
            "code": "DI17EI",
            "title": "One Team, Many Robots: The Future of Smart Factories"
          }
        ],
        "Public - EEE Discovery - DCPE Group": [
          {
            "code": "SI11EI",
            "title": "Smart Bins: Real-Time Waste Tracking"
          },
          {
            "code": "SI05TI",
            "title": "Development of Gentle Skincare for Sensitive Skin"
          }
        ],
        "Public - EEE Discovery - DEB Group": [
          {
            "code": "SI03S",
            "title": "Water-jet Motorised Lifebuoy for Man-overboard Rescue"
          },
          {
            "code": "SI08AI",
            "title": "Biodispersants and Low-phosphate Corrosion Inhibitor"
          }
        ],
        "Public - EEE Discovery - DEEE Group": [
          {
            "code": "DI16EI",
            "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
          },
          {
            "code": "DI07D",
            "title": "TriageAI - AI in Cybersecurity"
          }
        ],
        "Public - MAE Discovery - DMRO Group": [
          {
            "code": "SI02MI",
            "title": "CircularAM : Recycling of 3D-printed plastic"
          },
          {
            "code": "SI07TI",
            "title": "Low-Carbon Sustainable Concrete"
          }
        ],
        "Public - MAE Discovery - DME Group": [
          {
            "code": "DI03MI",
            "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
          },
          {
            "code": "DI11CC",
            "title": "Step Into Anywhere : An AI Photo Booth"
          }
        ],
        "Public - Aero Discovery - Aero Discovery Group": {
          "halves": [
            [
              {
                "code": "AI02E",
                "title": "AeroInnovate: Inside the Avionics Powering Tomorrow's Drones"
              },
              {
                "code": "AI06CC",
                "title": "Sustainable Innovation Project and the Learning Express"
              }
            ],
            [
              {
                "code": "DI05D",
                "title": "CYBIL Agent Seed"
              },
              {
                "code": "DI10BCI",
                "title": "Transdisciplinary Project - AI Hybrid Film Production"
              }
            ]
          ]
        }
      }
    }
  }
};
