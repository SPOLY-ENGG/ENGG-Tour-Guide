// I&I booth configuration per event day (Singapore dates), for Public and Sec
// tours. Keys are the same script keys as window.TOUR_SCRIPTS. The page picks
// the day from today's Singapore date (or the admin test-date override) and
// shows that day's 2 booths in the I&I step and on the floor-plan map.
// Each day's `tours` lists which tour types run that day (6 Jan Sec only, 9 Jan
// Public only). Until per-day sheets are supplied, every day carries the same assignment.
window.II_DAYS = {
  days: [
    {
      "date": "2027-01-06",
      "label": "Day 1",
      "short": "Wed 6 Jan",
      "tours": ["sec"]
    },
    {
      "date": "2027-01-07",
      "label": "Day 2",
      "short": "Thu 7 Jan",
      "tours": ["public", "sec"]
    },
    {
      "date": "2027-01-08",
      "label": "Day 3",
      "short": "Fri 8 Jan",
      "tours": ["public", "sec"]
    },
    {
      "date": "2027-01-09",
      "label": "Day 4",
      "short": "Sat 9 Jan",
      "tours": ["public"]
    }
  ],
  booths: {
    "2027-01-06": {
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
          "code": "SI12EI",
          "title": "From Power Station to Your Plug: Real Engineering in 3D"
        },
        {
          "code": "SI11EI",
          "title": "Smart Bins: Real-Time Waste Tracking"
        }
      ],
      "Public - EEE Discovery - DEB Group": [
        {
          "code": "DI13EI",
          "title": "EyeBot: Your AI Buddy for Eye Care"
        },
        {
          "code": "DI16EI",
          "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
        }
      ],
      "Public - EEE Discovery - DEEE Group": [
        {
          "code": "DI15EI",
          "title": "Meet CiteCheck SG: Legal Citation Checking Under 5 Minutes"
        },
        {
          "code": "DI14EI",
          "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
        }
      ],
      "Public - MAE Discovery - DME Group": [
        {
          "code": "SI02MI",
          "title": "CircularAM: Recycling of 3D-printed plastic"
        },
        {
          "code": "SI01MI",
          "title": "Project Skyscrub"
        }
      ],
      "Public - MAE Discovery - DMRO Group": [
        {
          "code": "DI04MI",
          "title": "AI-driven Robotic Arm"
        },
        {
          "code": "DI03MI",
          "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DASE Group": [
        {
          "code": "DI15EI",
          "title": "Meet CiteCheck SG: Legal Citation Checking Under 5 Minutes"
        },
        {
          "code": "DI14EI",
          "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DCPE Group": [
        {
          "code": "DI13EI",
          "title": "EyeBot: Your AI Buddy for Eye Care"
        },
        {
          "code": "DI16EI",
          "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DEB Group": [
        {
          "code": "SI12EI",
          "title": "From Power Station to Your Plug: Real Engineering in 3D"
        },
        {
          "code": "SI11EI",
          "title": "Smart Bins: Real-Time Waste Tracking"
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
      "Sec - Tour S2 - MAE Discovery - DME Group": [
        {
          "code": "SI01MI",
          "title": "Project Skyscrub"
        },
        {
          "code": "SI02MI",
          "title": "CircularAM: Recycling of 3D-printed plastic"
        }
      ],
      "Sec - Tour S2 - MAE Discovery - DMRO Group": [
        {
          "code": "DI04MI",
          "title": "AI-driven Robotic Arm"
        },
        {
          "code": "DI03MI",
          "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
        }
      ],
      "Public - Aero Discovery - Aero Discovery Group": [
        {
          "code": "DI01MI",
          "title": "Changi Airport Airside Driving Virtual Reality program"
        },
        {
          "code": "DI02MI",
          "title": "AI-Enabled Vision Inspection System for Precision Components"
        }
      ],
      "Sec - Tour S3 - DARE Discovery - Group 1": [
        {
          "code": "DI01MI",
          "title": "Changi Airport Airside Driving Virtual Reality program"
        },
        {
          "code": "DI02MI",
          "title": "AI-Enabled Vision Inspection System for Precision Components"
        }
      ],
      "Sec - Tour S3 - DARE Discovery - Group 2": [
        {
          "code": "AI03E",
          "title": "AI for Engaged Learning in Engineering Modules"
        },
        {
          "code": "AI02E",
          "title": "AeroInnovate: Inside the Avionics Powering Tomorrow's Drones"
        }
      ]
    },
    "2027-01-07": {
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
          "code": "SI12EI",
          "title": "From Power Station to Your Plug: Real Engineering in 3D"
        },
        {
          "code": "SI11EI",
          "title": "Smart Bins: Real-Time Waste Tracking"
        }
      ],
      "Public - EEE Discovery - DEB Group": [
        {
          "code": "DI13EI",
          "title": "EyeBot: Your AI Buddy for Eye Care"
        },
        {
          "code": "DI16EI",
          "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
        }
      ],
      "Public - EEE Discovery - DEEE Group": [
        {
          "code": "DI15EI",
          "title": "Meet CiteCheck SG: Legal Citation Checking Under 5 Minutes"
        },
        {
          "code": "DI14EI",
          "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
        }
      ],
      "Public - MAE Discovery - DME Group": [
        {
          "code": "SI02MI",
          "title": "CircularAM: Recycling of 3D-printed plastic"
        },
        {
          "code": "SI01MI",
          "title": "Project Skyscrub"
        }
      ],
      "Public - MAE Discovery - DMRO Group": [
        {
          "code": "DI04MI",
          "title": "AI-driven Robotic Arm"
        },
        {
          "code": "DI03MI",
          "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DASE Group": [
        {
          "code": "DI15EI",
          "title": "Meet CiteCheck SG: Legal Citation Checking Under 5 Minutes"
        },
        {
          "code": "DI14EI",
          "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DCPE Group": [
        {
          "code": "DI13EI",
          "title": "EyeBot: Your AI Buddy for Eye Care"
        },
        {
          "code": "DI16EI",
          "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DEB Group": [
        {
          "code": "SI12EI",
          "title": "From Power Station to Your Plug: Real Engineering in 3D"
        },
        {
          "code": "SI11EI",
          "title": "Smart Bins: Real-Time Waste Tracking"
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
      "Sec - Tour S2 - MAE Discovery - DME Group": [
        {
          "code": "SI01MI",
          "title": "Project Skyscrub"
        },
        {
          "code": "SI02MI",
          "title": "CircularAM: Recycling of 3D-printed plastic"
        }
      ],
      "Sec - Tour S2 - MAE Discovery - DMRO Group": [
        {
          "code": "DI04MI",
          "title": "AI-driven Robotic Arm"
        },
        {
          "code": "DI03MI",
          "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
        }
      ],
      "Public - Aero Discovery - Aero Discovery Group": [
        {
          "code": "DI01MI",
          "title": "Changi Airport Airside Driving Virtual Reality program"
        },
        {
          "code": "DI02MI",
          "title": "AI-Enabled Vision Inspection System for Precision Components"
        }
      ],
      "Sec - Tour S3 - DARE Discovery - Group 1": [
        {
          "code": "DI01MI",
          "title": "Changi Airport Airside Driving Virtual Reality program"
        },
        {
          "code": "DI02MI",
          "title": "AI-Enabled Vision Inspection System for Precision Components"
        }
      ],
      "Sec - Tour S3 - DARE Discovery - Group 2": [
        {
          "code": "AI03E",
          "title": "AI for Engaged Learning in Engineering Modules"
        },
        {
          "code": "AI02E",
          "title": "AeroInnovate: Inside the Avionics Powering Tomorrow's Drones"
        }
      ]
    },
    "2027-01-08": {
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
          "code": "SI12EI",
          "title": "From Power Station to Your Plug: Real Engineering in 3D"
        },
        {
          "code": "SI11EI",
          "title": "Smart Bins: Real-Time Waste Tracking"
        }
      ],
      "Public - EEE Discovery - DEB Group": [
        {
          "code": "DI13EI",
          "title": "EyeBot: Your AI Buddy for Eye Care"
        },
        {
          "code": "DI16EI",
          "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
        }
      ],
      "Public - EEE Discovery - DEEE Group": [
        {
          "code": "DI15EI",
          "title": "Meet CiteCheck SG: Legal Citation Checking Under 5 Minutes"
        },
        {
          "code": "DI14EI",
          "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
        }
      ],
      "Public - MAE Discovery - DME Group": [
        {
          "code": "SI02MI",
          "title": "CircularAM: Recycling of 3D-printed plastic"
        },
        {
          "code": "SI01MI",
          "title": "Project Skyscrub"
        }
      ],
      "Public - MAE Discovery - DMRO Group": [
        {
          "code": "DI04MI",
          "title": "AI-driven Robotic Arm"
        },
        {
          "code": "DI03MI",
          "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DASE Group": [
        {
          "code": "DI15EI",
          "title": "Meet CiteCheck SG: Legal Citation Checking Under 5 Minutes"
        },
        {
          "code": "DI14EI",
          "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DCPE Group": [
        {
          "code": "DI13EI",
          "title": "EyeBot: Your AI Buddy for Eye Care"
        },
        {
          "code": "DI16EI",
          "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DEB Group": [
        {
          "code": "SI12EI",
          "title": "From Power Station to Your Plug: Real Engineering in 3D"
        },
        {
          "code": "SI11EI",
          "title": "Smart Bins: Real-Time Waste Tracking"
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
      "Sec - Tour S2 - MAE Discovery - DME Group": [
        {
          "code": "SI01MI",
          "title": "Project Skyscrub"
        },
        {
          "code": "SI02MI",
          "title": "CircularAM: Recycling of 3D-printed plastic"
        }
      ],
      "Sec - Tour S2 - MAE Discovery - DMRO Group": [
        {
          "code": "DI04MI",
          "title": "AI-driven Robotic Arm"
        },
        {
          "code": "DI03MI",
          "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
        }
      ],
      "Public - Aero Discovery - Aero Discovery Group": [
        {
          "code": "DI01MI",
          "title": "Changi Airport Airside Driving Virtual Reality program"
        },
        {
          "code": "DI02MI",
          "title": "AI-Enabled Vision Inspection System for Precision Components"
        }
      ],
      "Sec - Tour S3 - DARE Discovery - Group 1": [
        {
          "code": "DI01MI",
          "title": "Changi Airport Airside Driving Virtual Reality program"
        },
        {
          "code": "DI02MI",
          "title": "AI-Enabled Vision Inspection System for Precision Components"
        }
      ],
      "Sec - Tour S3 - DARE Discovery - Group 2": [
        {
          "code": "AI03E",
          "title": "AI for Engaged Learning in Engineering Modules"
        },
        {
          "code": "AI02E",
          "title": "AeroInnovate: Inside the Avionics Powering Tomorrow's Drones"
        }
      ]
    },
    "2027-01-09": {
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
          "code": "SI12EI",
          "title": "From Power Station to Your Plug: Real Engineering in 3D"
        },
        {
          "code": "SI11EI",
          "title": "Smart Bins: Real-Time Waste Tracking"
        }
      ],
      "Public - EEE Discovery - DEB Group": [
        {
          "code": "DI13EI",
          "title": "EyeBot: Your AI Buddy for Eye Care"
        },
        {
          "code": "DI16EI",
          "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
        }
      ],
      "Public - EEE Discovery - DEEE Group": [
        {
          "code": "DI15EI",
          "title": "Meet CiteCheck SG: Legal Citation Checking Under 5 Minutes"
        },
        {
          "code": "DI14EI",
          "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
        }
      ],
      "Public - MAE Discovery - DME Group": [
        {
          "code": "SI02MI",
          "title": "CircularAM: Recycling of 3D-printed plastic"
        },
        {
          "code": "SI01MI",
          "title": "Project Skyscrub"
        }
      ],
      "Public - MAE Discovery - DMRO Group": [
        {
          "code": "DI04MI",
          "title": "AI-driven Robotic Arm"
        },
        {
          "code": "DI03MI",
          "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DASE Group": [
        {
          "code": "DI15EI",
          "title": "Meet CiteCheck SG: Legal Citation Checking Under 5 Minutes"
        },
        {
          "code": "DI14EI",
          "title": "5 Mins to 30 Secs: GenAI That Speeds Up Aircraft Repairs"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DCPE Group": [
        {
          "code": "DI13EI",
          "title": "EyeBot: Your AI Buddy for Eye Care"
        },
        {
          "code": "DI16EI",
          "title": "Talk to the Robot: Embodied AI That Thinks Before It Moves"
        }
      ],
      "Sec - Tour S1 - EEE Discovery - DEB Group": [
        {
          "code": "SI12EI",
          "title": "From Power Station to Your Plug: Real Engineering in 3D"
        },
        {
          "code": "SI11EI",
          "title": "Smart Bins: Real-Time Waste Tracking"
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
      "Sec - Tour S2 - MAE Discovery - DME Group": [
        {
          "code": "SI01MI",
          "title": "Project Skyscrub"
        },
        {
          "code": "SI02MI",
          "title": "CircularAM: Recycling of 3D-printed plastic"
        }
      ],
      "Sec - Tour S2 - MAE Discovery - DMRO Group": [
        {
          "code": "DI04MI",
          "title": "AI-driven Robotic Arm"
        },
        {
          "code": "DI03MI",
          "title": "BIM MEP Project: Integration of 3D Scanning and Revit Models"
        }
      ],
      "Public - Aero Discovery - Aero Discovery Group": [
        {
          "code": "DI01MI",
          "title": "Changi Airport Airside Driving Virtual Reality program"
        },
        {
          "code": "DI02MI",
          "title": "AI-Enabled Vision Inspection System for Precision Components"
        }
      ],
      "Sec - Tour S3 - DARE Discovery - Group 1": [
        {
          "code": "DI01MI",
          "title": "Changi Airport Airside Driving Virtual Reality program"
        },
        {
          "code": "DI02MI",
          "title": "AI-Enabled Vision Inspection System for Precision Components"
        }
      ],
      "Sec - Tour S3 - DARE Discovery - Group 2": [
        {
          "code": "AI03E",
          "title": "AI for Engaged Learning in Engineering Modules"
        },
        {
          "code": "AI02E",
          "title": "AeroInnovate: Inside the Avionics Powering Tomorrow's Drones"
        }
      ]
    }
  },
};
