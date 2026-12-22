import {
  ExperienceItem,
  GuestbookEntry,
  PosterItem,
  ProjectItem,
  TrackItem,
} from '../types';

/**
 * ============================================================================
 *  SINGLE EDITABLE PORTFOLIO CONFIG
 *  Pre-populated with Ayandeep Maji's (Ayandeep777) public GitHub repositories.
 * ============================================================================
 */
export const PORTFOLIO = {
  owner: {
    name: 'Ayandeep Maji',
    handle: 'Ayandeep777',
    computerName: 'AYANDEEP-XP',
    role: 'MBA Candidate (IIM Jammu) · AI, Analytics & Interactive Web Builder',
    location: 'India',
    availability: 'Open to Internships, Analytics Roles & Collaborations',
    email: 'ayandeep777@users.noreply.github.com',
    github: 'https://github.com/Ayandeep777',
    linkedin: 'https://github.com/Ayandeep777',
    website: 'https://ayandeep777.github.io/Portfolio/',
    summary:
      'I build data-driven AI pipelines, interactive management dashboards, and memorable 3D web experiences. Combining business analytics from IIM Jammu with hands-on Python, NLP, computer vision, and creative frontend engineering.',
    avatarInitials: 'AM',
    stickyNoteDefault: 'Hi there! Click the CRT monitor to boot AYANDEEP-XP.',
  },

  metrics: [
    { label: 'Public GitHub Repos', value: '5' },
    { label: 'Live 3D Web Apps', value: '2' },
    { label: 'AI / NLP Projects', value: '3' },
    { label: 'GitHub Stars', value: '2+' },
  ],

  skills: {
    'AI & Analytics': ['Python', 'YOLO11n', 'LSTM (TensorFlow/Keras)', 'PSO Optimization', 'Scikit-learn', 'Pandas / NumPy'],
    'NLP & Research': ['BeautifulSoup', 'VADER', 'TextBlob', 'spaCy (POS/NER)', 'MALLET / Tomotopy', 'Logistic Regression'],
    'Web & Creative': ['React', 'TypeScript', 'Three.js', 'Streamlit', 'Plotly', 'Web Audio API'],
    Tooling: ['Git / GitHub Pages', 'OpenCV', 'BoT-SORT', 'Jupyter Notebook', 'Vite'],
  },

  experience: [
    {
      role: 'MBA Candidate (Group Project Lead / Contributor)',
      company: 'Indian Institute of Management Jammu (IIM Jammu)',
      period: '2024 — Present',
      location: 'Jammu, India',
      bullets: [
        'Built SmartFlow — an AI-driven adaptive traffic signal system (Advanced Business Analytics, guided by Dr. Sundar).',
        'Co-created KRUNCH by Nestlé — a 23-stop interactive 3D web presentation for Product & Brand Management.',
        'Developed the V-Guard ClimateCool Control Tower dashboard blending live weather with demand forecasting.',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: 'Master of Business Administration (MBA)',
      school: 'Indian Institute of Management Jammu (IIM Jammu)',
      year: '2024 — Present',
      note: 'Roll No. MBA24057 · Focus on Business Analytics, Product & Brand Management',
    },
  ],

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
