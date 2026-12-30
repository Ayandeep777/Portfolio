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
      'Results-driven MBA candidate at IIM Jammu combining hands-on FMCG sales analytics, business intelligence (Power BI, SQL, Excel, Python), data science, and operations optimisation. Proven track record of building real-time executive dashboards across 500+ retail outlets, cutting recurring reporting effort by 6 hours/week, and boosting field route efficiency by 25%. Seeking high-impact Business Analytics, Customer Development, and Commercial Strategy roles.',
    avatarInitials: 'AM',
    stickyNoteDefault: 'Hi there! Click the CRT monitor to boot AYANDEEP-XP.',
  },

  metrics: [
    { label: 'Outlets Tracked (BI)', value: '500+' },
    { label: 'Route Efficiency Gain', value: '25%' },
    { label: 'Reporting Saved/Wk', value: '6 hrs' },
    { label: 'Public GitHub Projects', value: '7' },
  ],

  skills: {
    'Technical & BI Tools': ['Microsoft Excel (Pivot, Lookups)', 'Power BI', 'SQL', 'Python', 'R Studio', 'Plotly', 'Streamlit'],
    'Analytics & Commercial': [
      'Sales Analytics',
      'Business Intelligence',
      'KPI Tracking & Governance',
      'Dashboard Development',
      'Data Visualisation',
      'Predictive Modelling',
      'Reporting Automation',
      'Route & Process Optimisation',
      'Stakeholder Management',
      'Vendor Onboarding',
    ],
    'AI, NLP & Web': ['YOLO11n', 'LSTM (TensorFlow/Keras)', 'PSO', 'spaCy (POS/NER)', 'VADER', 'BeautifulSoup', 'RAG', 'ChromaDB', 'FastAPI', 'Three.js', 'React'],
  },

  experience: [
    {
      role: 'Sales Intern',
      company: 'SAJ Food Products Pvt. Ltd. – Biskfarm',
      period: 'April 2025 – June 2025',
      location: 'India',
      bullets: [
        'Architected and deployed a real-time Power BI sales analytics dashboard tracking outlet coverage, distributor execution, and field-team productivity across 500 retail outlets in 6 regions, actively adopted by 12 sales officers for daily territory reviews, target pacing, and exception tracking.',
        'Automated recurring weekly and monthly performance reporting pipelines through structured KPI monitoring, data cleaning, and standardised templates, eliminating repetitive manual consolidation across Excel sheets and saving approximately 6 hours of team effort every week.',
        'Conducted requirement-gathering interviews with cross-functional sales stakeholders, delivered hands-on user training across field and management hierarchies, and collaborated closely with Curate to surface actionable multi-region performance insights and territory-level growth opportunities.',
      ],
    },
    {
      role: 'Data Science Intern',
      company: 'inGrade',
      period: 'March 2025 – July 2025',
      location: 'Remote',
      bullets: [
        'Built end-to-end interactive analytics dashboards and predictive machine-learning models using Python, Excel, and Power BI to clean, model, and translate complex operational datasets into clear, decision-ready business insights and KPI scorecards for diverse project stakeholders.',
        'Authored in-depth technical blogs and industry case studies examining practical AI, demand forecasting, and business analytics applications across FMCG, retail, and enterprise domains to strengthen executive storytelling, product education, and analytics adoption among business readers.',
        'Designed structured tool-comparison guides and practical Q&A reference manuals that simplified end-to-end data science workflows, enabling non-technical learners and business users to evaluate, onboard, and apply modern analytics tools significantly faster and with greater confidence.',
      ],
    },
    {
      role: 'Operations Intern',
      company: 'Equinox Labs Pvt. Ltd.',
      period: 'April 2023 – May 2023',
      location: 'Bengaluru / Mumbai',
      bullets: [
        'Re-engineered field dispatch schedules and route optimisation plans for 15+ collection agents across 8 Bengaluru zones using structured territory mapping, driving a 25% improvement in daily collection efficiency while lowering laboratory test turnaround delays by 10%.',
        'Identified, evaluated, and onboarded 5 reliable logistics vendors for inter-city sample dispatches to Mumbai, negotiating service expectations to cut average transit turnaround time by 20% and strengthening end-to-end operational continuity across regional dispatch hubs.',
        'Streamlined end-to-end sample registration workflows by auditing process bottlenecks directly with operations staff, documenting handoff gaps, and recommending targeted SOP improvements that accelerated laboratory turnaround time, improved data accuracy, and minimised manual rework.',
      ],
    },
    {
      role: 'CSR Intern',
      company: 'ArcelorMittal Nippon Steel India Ltd.',
      period: 'November 2022 – December 2022',
      location: 'India',
      bullets: [
        'Conducted thorough competitive benchmarking and impact analysis across ArcelorMittal Nippon Steel’s CSR portfolio against leading industry peers, formulating structured, evidence-backed recommendations to elevate programme effectiveness, community reach, and stakeholder alignment.',
        'Executed on-ground field visits to plant-adjacent community initiatives to audit execution progress, interact with local beneficiaries, document qualitative feedback, and support transparent monitoring, compliance tracking, and governance reporting of ongoing CSR deliverables.',
      ],
    },
  ] as ExperienceItem[],

  leadership: [
    {
      role: 'Sports Committee Coordinator',
      organization: 'IIM Jammu',
      period: '2024 – Present',
      bullets: [
        'Directed end-to-end planning, budgeting, scheduling, and cross-team execution of flagship institute sports tournaments for 800+ students, including National Sports Week 2024, Prahaar 2.0, and Section Wars 4.0, coordinating fixtures, logistics, venues, and inter-committee communications seamlessly.',
        'Owned full-lifecycle procurement, inventory control, vendor coordination, and transparent bookkeeping for institute sports assets valued at INR 20 lakh, implementing tracking checks that strengthened asset utilisation, preventive maintenance, and accountability while minimising wastage or loss.',
      ],
    },
    {
      role: 'IT Committee Member',
      organization: 'IIM Jammu',
      period: 'February 2022 – March 2024',
      bullets: [
        'Served as primary liaison resolving IT issues and coordinating technical teams across major institute events; organised 5+ institute-wide technology events contributing to 20% higher student participation while managing the committee’s official Instagram handle and digital promotion campaigns.',
      ],
    },
  ] as LeadershipItem[],

  achievements: ['Second place in interschool badminton competition; active photographer and competitive sports enthusiast.'],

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
      id: 'personal-ai-knowledge-assistant',
      title: 'Personal AI Knowledge Assistant',
      category: 'AI & Analytics',
      year: '2026',
      tagline: 'Full-stack RAG assistant over personal notes, documents, and emails with inline citations.',
      description:
        'A local-first Retrieval-Augmented Generation (RAG) workspace built with FastAPI, ChromaDB, and React/TypeScript. Fuses dense vector similarity with BM25 lexical search via Reciprocal Rank Fusion (RRF) to deliver clickable [n] inline citations, chunk score breakdowns, and cross-source conflict, timeline, and action-item insights across notes, documents, and emails.',
      highlights: [
        'Hybrid ChromaDB + BM25 RRF retrieval with SHA-256 content-hash deduplication & offline fallback',
        'Clickable inline [n] citations with Vector vs. BM25 score inspector & PDF/Markdown/EML ingestion',
        'Cross-Source Insights dashboard plus optional Gemini & OpenAI REST provider modes',
      ],
      tech: ['Python', 'FastAPI', 'ChromaDB', 'RAG', 'React', 'TypeScript', 'Vite'],
      liveUrl: 'https://github.com/Ayandeep777/Personal-AI-Knowledge-Assistant',
      repoUrl: 'https://github.com/Ayandeep777/Personal-AI-Knowledge-Assistant',
      accent: '#6366f1',
      featured: true,
    },
    {
      id: 'paradox-60',
      title: 'PARADOX-60 — 3D Time-Loop Deduction',
      category: 'Creative Tech',
      year: '2026',
      tagline: 'First-person 3D time-loop puzzle escape set inside a flooded deep-sea research relay.',
      description:
        'Built with Three.js (WebGL2 PBR), React, TypeScript, and synthesized Web Audio. Every 60-second loop records your physical path and interactions as a translucent atmospheric diving-suit Echo (up to 3 simultaneous Echo slots). Cooperate with your past selves, recover a 3-digit override code from environmental clues (time-gated CRT, UV blackout window, security feed), and launch the escape pod.',
      highlights: [
        '30 Hz motion/action recorder & 3-slot Echo replay engine with Paradox desync detection',
        'Procedural weathered steel PBR textures, arched pressure-hull ribs, volumetric shafts & Web Audio synth',
        'Field Briefing instructions, contextual Hint system (H), Timeline Blueprint (TAB) & Mouse Sensitivity slider',
      ],
      tech: ['Three.js', 'React', 'TypeScript', 'WebGL2 PBR', 'Web Audio API', 'GitHub Pages'],
      liveUrl: 'https://ayandeep777.github.io/paradox-60/',
      repoUrl: 'https://github.com/Ayandeep777/paradox-60',
      accent: '#c29552',
      featured: true,
    },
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
      tagline: 'Pan-India Climate-to-Commerce Control Tower tracking 63 cities with ML, LP optimization & SQL.',
      description:
        'An enterprise interactive control tower for V-Guard’s ClimateCool strategy tracking 63 Indian cities across 23 states & UTs with live auto-refreshing weather (30/40 min), Scikit-Learn demand forecasting, exact SciPy HiGHS LP freight rebalancing, empirical heat elasticity, an interactive read-only SQLite SQL explorer, and full 23-row data provenance.',
      highlights: [
        'Live Open-Meteo weather tracking across 63 cities (23 states/UTs) with 30/40-min auto-refresh',
        'Scikit-Learn multi-model demand engine (WMAPE 5.3%, R² 0.997) & SciPy HiGHS LP rebalancing',
        'Interactive SQL Star-Schema explorer, P&L waterfall, Tornado sensitivity & GitHub Actions CI',
      ],
      tech: ['Python', 'Streamlit', 'Plotly', 'Scikit-learn', 'SciPy LP', 'SQLite', 'Open-Meteo API'],
      liveUrl: 'https://climatecool-dashboard-m6kvouixzgueu6aa2wzqqb.streamlit.app/',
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
      title: 'DIGITAL SUNSET',
      subtitle: 'Dusk Sessions · Edition 2026',
      year: '2026',
      palette: ['#1e1b4b', '#db2777', '#fbbf24'],
      story:
        'Inspired by late-night coding and analytics sessions under a warm desk lamp while synthwave loops hum softly from the boombox.',
    },
    {
      id: 'poster-luffy',
      title: 'LUFFY · ONE PIECE',
      subtitle: 'Straw Hat Spirit · Grand Line',
      year: '2026',
      palette: ['#7f1d1d', '#ea580c', '#facc15'],
      story:
        'A tribute to chasing ambitious dreams with relentless optimism, loyal teammates, and curiosity for what lies beyond the horizon.',
    },
    {
      id: 'poster-xp',
      title: 'CALM HORIZON',
      subtitle: 'Focus & Clarity',
      year: '2026',
      palette: ['#0c4a6e', '#0284c7', '#2dd4bf'],
      story:
        'Minimalist blue-teal horizon reminding you to zoom out, think clearly, and build things people genuinely enjoy using.',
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
      message: 'Welcome to AYANDEEP-XP! Check out all 7 public GitHub projects in My Projects.',
      timestamp: '2026-12-22',
    },
  ] as GuestbookEntry[],

  secretIds: ['lamp', 'boombox', 'mug', 'poster', 'lanyard', 'pokemon', 'hotwheels', 'figurines'] as const,

  secretsTotal: 8,
};
