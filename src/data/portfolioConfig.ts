import {
  EducationItem,
  ExperienceItem,
  GuestbookEntry,
  LeadershipItem,
  PosterItem,
  ProjectItem,
  TrackItem,
} from '../types';

/**
 * ============================================================================
 *  SINGLE EDITABLE PORTFOLIO CONFIG
 *  Pre-populated with Ayandeep Maji's (Ayandeep777) resume and public GitHub repos.
 * ============================================================================
 */
export const PORTFOLIO = {
  owner: {
    name: 'Ayandeep Maji',
    handle: 'Ayandeep777',
    computerName: 'AYANDEEP-XP',
    role: 'MBA Candidate, IIM Jammu · Business Analytics, BI & Commercial Strategy',
    location: 'Jammu, India',
    availability: 'Open to Business Analytics, Customer Development & Commercial Roles',
    email: 'ayandeepmaji@gmail.com',
    phone: '+91 7797137536',
    github: 'https://github.com/Ayandeep777',
    linkedin: 'https://www.linkedin.com/in/ayandeep-maji/',
    website: 'https://ayandeep777.github.io/Portfolio/',
    summary:
      'MBA candidate at IIM Jammu with experience in FMCG sales analytics, business intelligence, data science, and operations improvement. Skilled in dashboard development, KPI tracking, stakeholder reporting, and data-led process improvement; interested in business analytics, customer development, and commercial roles.',
    avatarInitials: 'AM',
    stickyNoteDefault: 'Hi there! Click the CRT monitor to boot AYANDEEP-XP.',
  },

  metrics: [
    { label: 'Outlets Tracked (BI)', value: '500+' },
    { label: 'Route Efficiency Gain', value: '25%' },
    { label: 'Internships Completed', value: '4' },
    { label: 'Public GitHub Projects', value: '5' },
  ],

  skills: {
    'Technical Tools': ['Excel', 'Power BI', 'R Studio', 'SQL', 'Python'],
    'Core Skills': [
      'Sales Analytics',
      'Dashboard Development',
      'KPI Tracking',
      'Data Visualisation',
      'Predictive Modelling',
      'Stakeholder Coordination',
      'Process Optimisation',
      'Reporting Automation',
    ],
    'AI, NLP & Web': ['YOLO11n', 'LSTM (TensorFlow/Keras)', 'PSO', 'spaCy', 'VADER', 'Streamlit', 'Plotly', 'Three.js'],
  },

  experience: [
    {
      role: 'Sales Intern',
      company: 'SAJ Food Products Pvt. Ltd. – Biskfarm',
      period: 'April 2025 – June 2025',
      location: 'India',
      bullets: [
        'Developed a real-time Power BI dashboard tracking outlet coverage and sales-team efficiency across 500 outlets in 6 regions, used by 12 sales officers.',
        'Streamlined recurring performance reporting through dashboard monitoring and automation, saving approximately 6 hours per week.',
        'Interviewed stakeholders to document reporting requirements, trained users across hierarchies, and collaborated with Curate on multi-region performance insights.',
      ],
    },
    {
      role: 'Data Science Intern',
      company: 'inGrade',
      period: 'March 2025 – July 2025',
      location: 'Remote',
      bullets: [
        'Developed interactive dashboards and predictive models using Python, Excel, and Power BI.',
        'Authored technical blogs and case studies on AI applications across industries.',
        'Created comparison guides and Q&A manuals to simplify data science tools for users.',
      ],
    },
    {
      role: 'Operations Intern',
      company: 'Equinox Labs Pvt. Ltd.',
      period: 'April 2023 – May 2023',
      location: 'Bengaluru / Mumbai',
      bullets: [
        'Optimised route plans for 15+ collection agents across 8 Bengaluru zones, improving collection efficiency by 25% and reducing test delays by 10%.',
        'Onboarded 5 vendors for sample dispatches to Mumbai, cutting transit time by 20%.',
        'Supported sample registration and recommended process improvements to improve turnaround.',
      ],
    },
    {
      role: 'CSR Intern',
      company: 'ArcelorMittal Nippon Steel India Ltd.',
      period: 'November 2022 – December 2022',
      location: 'India',
      bullets: [
        'Analysed CSR initiatives and industry competitors and recommended improvements to CSR performance.',
        'Conducted field visits to monitor plant CSR activities.',
      ],
    },
  ] as ExperienceItem[],

  leadership: [
    {
      role: 'Sports Committee Coordinator',
      organization: 'IIM Jammu',
      bullets: [
        'Coordinated sports events for 800+ students, including National Sports Week 2024, Prahaar 2.0, and Section Wars 4.0.',
        'Managed procurement, inventory, and bookkeeping for sports inventory worth INR 20 lakh, focusing on utilisation, maintenance, and minimising wastage or losses.',
      ],
    },
    {
      role: 'IT Committee Member',
      organization: 'IIM Jammu',
      period: 'February 2022 – March 2024',
      bullets: [
        'Liaised on IT issues and supported technical teams during institute events.',
        'Organised 5+ institute-wide technology events, contributing to 20% higher student participation, and managed the committee’s Instagram handle.',
      ],
    },
  ] as LeadershipItem[],

  achievements: ['Second place in interschool badminton.'],

  education: [
    {
      degree: 'MBA',
      school: 'Indian Institute of Management Jammu',
      year: '2024 – 2027',
    },
    {
      degree: 'BBA (General Management)',
      school: 'Indian Institute of Management Jammu',
      year: '2024',
      note: 'CGPA: 6.44/10',
    },
    {
      degree: 'Class XII, CBSE',
      school: 'Kendriya Vidyalaya, IIT Kharagpur',
      year: '2021',
      note: '94.2%',
    },
    {
      degree: 'Class X, CBSE',
      school: 'Kendriya Vidyalaya, IIT Kharagpur',
      year: '2019',
      note: '94.8%',
    },
  ] as EducationItem[],

  certifications: [
    'Data Visualization: Empowering Business with Effective Insights',
    'Introduction to Operations Management',
    'Digital Transformation and Industry 4.0',
    'Bloomberg Market Concepts',
    'Claude 101',
  ],

  interests: ['Photography', 'Sports'],

  projects: [
    {
      id: 'Krunch',
      title: 'KRUNCH by Nestlé — 3D City',
      category: 'Creative Tech',
      year: '2026',
      tagline: 'A 23-stop interactive 3D city web presentation for democratizing daily protein in urban India.',
      description:
        'Built for Product & Brand Management (MBA Trimester 5, Group 3) at IIM Jammu targeting Nestlé India Ltd. Features a 3D KRUNCH mascot driving along the Nestlé City boulevard with expandable slide cards, an overhead city map, speaker notes, Golden Day / Cacao Night themes, and print-ready PDF handouts.',
      highlights: [
        '23 interactive landmarks with smooth 3D mascot navigation & keyboard controls',
        'Overhead City Map jump menu, presenter Speaker Notes (N), and 22-slide PDF export',
        'Self-contained offline version (`Krunch_Protein_World.html`) plus live GitHub Pages deployment',
      ],
      tech: ['Three.js', 'HTML5', 'JavaScript', 'CSS3', 'GitHub Pages'],
      liveUrl: 'https://ayandeep777.github.io/Krunch/',
      repoUrl: 'https://github.com/Ayandeep777/Krunch',
      accent: '#d97706',
      featured: true,
    },
    {
      id: 'SmartFlow-AI-Traffic-Control',
      title: 'SmartFlow AI Traffic Control',
      category: 'AI & Analytics',
      year: '2026',
      tagline: 'Adaptive traffic signal control combining YOLO11n, BoT-SORT, LSTM forecasting, and PSO.',
      description:
        'An end-to-end AI traffic management system created for Advanced Business Analytics at IIM Jammu (Group 16). Streams live video from a smartphone IP camera, detects and tracks cars, motorcycles, buses, and trucks, forecasts upcoming load with a multi-output LSTM, and optimizes green signal timing with Particle Swarm Optimization.',
      highlights: [
        'Real-time OpenCV + YOLO11n vehicle detection and BoT-SORT tracking pipeline',
        '30-step multi-output LSTM predicting both future vehicle count and weighted traffic load',
        'PSO optimizer (20 particles, 30 iterations) integrated with a live Streamlit dashboard',
      ],
      tech: ['Python', 'YOLO11n', 'OpenCV', 'TensorFlow/Keras', 'PSO', 'Streamlit'],
      liveUrl: 'https://github.com/Ayandeep777/SmartFlow-AI-Traffic-Control',
      repoUrl: 'https://github.com/Ayandeep777/SmartFlow-AI-Traffic-Control',
      accent: '#0f766e',
      featured: true,
    },
    {
      id: 'spiderman-2002-critic-vs-user-nlp',
      title: 'Spider-Man (2002) Critic vs. User NLP',
      category: 'AI & Analytics',
      year: '2026',
      tagline: 'End-to-end Python NLP & sentiment pipeline analyzing 1,115 critic and audience reviews.',
      description:
        'Scrapes 1,115 critic and audience reviews of Spider-Man (2002) via BeautifulSoup and performs a rigorous comparative sentiment and topic-modeling analysis across classic lexicon, supervised ML, linguistic, and topic-modeling methods.',
      highlights: [
        'Scraped and cleaned 1,115 critic & audience reviews using BeautifulSoup',
        'Benchmarked VADER, TextBlob, and Logistic Regression sentiment classifiers',
        'Explored themes with spaCy POS/NER linguistic features and MALLET/Tomotopy topic models',
      ],
      tech: ['Python', 'Jupyter Notebook', 'BeautifulSoup', 'spaCy', 'VADER', 'Tomotopy'],
      liveUrl: 'https://github.com/Ayandeep777/spiderman-2002-critic-vs-user-nlp',
      repoUrl: 'https://github.com/Ayandeep777/spiderman-2002-critic-vs-user-nlp',
      accent: '#be123c',
      featured: true,
    },
    {
      id: 'climatecool-dashboard',
      title: 'V-Guard ClimateCool Dashboard',
      category: 'Web Apps',
      year: '2026',
      tagline: 'Climate-to-Commerce Control Tower pairing live weather APIs with demand forecasting.',
      description:
        'An interactive management dashboard designed for V-Guard’s ClimateCool strategy. Combines real-time weather feeds from OpenWeather API with district potential scoring, ML-based demand forecasting, smart inventory optimization, and context-aware SKU recommendations.',
      highlights: [
        'Live OpenWeather API integration with graceful mock-data fallback',
        'Climate Intelligence Index weighting district demand potential',
        'Plotly interactive visualizations, maps, and what-if scenario simulation',
      ],
      tech: ['Python', 'Streamlit', 'Plotly', 'OpenWeather API', 'Scikit-learn'],
      liveUrl: 'https://github.com/Ayandeep777/climatecool-dashboard',
      repoUrl: 'https://github.com/Ayandeep777/climatecool-dashboard',
      accent: '#1d4ed8',
      featured: true,
    },
    {
      id: 'Portfolio',
      title: 'Portfolio XP — 3D Dusk Room',
      category: 'Creative Tech',
      year: '2026',
      tagline: 'This interactive 3D bedroom & Windows XP desktop showcasing all my public work.',
      description:
        'Inspired by kayzee-xp, built with React, TypeScript, Vite, and Three.js procedural geometry. Features a zoomable CRT monitor, toggleable desk lamp, Web Audio lo-fi boombox, hidden secrets counter, Quick Recruiter Mode, full keyboard/ARIA accessibility, and WebGL fallback.',
      highlights: [
        'Zero-cost GitHub Pages deployment with automated CI/CD workflow',
        '7 interactive XP apps: Projects Explorer, Résumé, Winamp, Minesweeper, Snake, Notepad & Guestbook',
        'Accessible controls, reduced-motion support, and `/hi/<company>` personalized sticky note',
      ],
      tech: ['React', 'TypeScript', 'Three.js', 'Web Audio API', 'Vite'],
      liveUrl: 'https://ayandeep777.github.io/Portfolio/',
      repoUrl: 'https://github.com/Ayandeep777/Portfolio',
      accent: '#245edb',
      featured: true,
    },
  ] as ProjectItem[],

  posters: [
    {
      id: 'poster-retro',
      title: 'DIGITAL SUNSET 04',
      subtitle: 'Dusk Sessions · Edition 2026',
      year: '2026',
      palette: ['#1e1b4b', '#db2777', '#fbbf24'],
      story:
        'Inspired by late-night coding sessions under a warm desk lamp while vaporwave loops hum softly from a corner boombox.',
    },
    {
      id: 'poster-xp',
      title: 'BLISS // REBOOT',
      subtitle: 'Nostalgia as an Interface',
      year: '2026',
      palette: ['#1d4ed8', '#38bdf8', '#4ade80'],
      story:
        'A tribute to the era when operating systems had personality, clear affordances, and a tiny bit of magic in every button press.',
    },
    {
      id: 'poster-build',
      title: 'SHIP IT.',
      subtitle: 'Analytics Meets Craft',
      year: '2026',
      palette: ['#0f172a', '#f97316', '#fde047'],
      story:
        'From traffic-signal AI models to interactive 3D worlds — building things people can click, explore, and remember.',
    },
  ] as PosterItem[],

  playlist: [
    {
      id: 'dusk-crt',
      title: 'Dusk Over CRT',
      artist: 'Ayandeep Synth Loop',
      bpm: 86,
      durationSec: 152,
      mood: 'Chill Lo-Fi',
      notes: [60, 64, 67, 71, 67, 64, 62, 65, 69, 72, 69, 65],
    },
    {
      id: 'bliss-meadow',
      title: 'Bliss Meadow Loop',
      artist: 'Luna Blue Chip',
      bpm: 98,
      durationSec: 138,
      mood: 'Nostalgic Synth',
      notes: [64, 68, 71, 76, 73, 71, 68, 66, 64, 68, 71, 73],
    },
    {
      id: 'late-compile',
      title: 'Late Night Compile',
      artist: 'Zero-Warning Club',
      bpm: 78,
      durationSec: 184,
      mood: 'Ambient Dusk',
      notes: [57, 60, 64, 67, 69, 67, 64, 60, 55, 59, 62, 67],
    },
    {
      id: 'pixel-rain',
      title: 'Pixel Raindrops',
      artist: 'Ayandeep Synth Loop',
      bpm: 112,
      durationSec: 126,
      mood: 'Upbeat Retro',
      notes: [62, 66, 69, 74, 71, 69, 66, 64, 62, 66, 69, 76],
    },
  ] as TrackItem[],

  initialGuestbook: [
    {
      id: 'gb-1',
      name: 'Visitor',
      role: 'Explorer',
      message: 'Welcome to AYANDEEP-XP! Check out all 5 public GitHub projects in My Projects.',
      timestamp: '2026-12-22',
    },
  ] as GuestbookEntry[],

  secretsTotal: 5,
};
