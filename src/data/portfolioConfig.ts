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
 *  Edit this file to personalize your name, bio, projects, links, experience,
 *  wall posters, music playlist, and guestbook seed messages.
 * ============================================================================
 */
export const PORTFOLIO = {
  owner: {
    name: 'Alex Rivera',
    handle: 'alexrivera',
    computerName: 'ALEX-XP',
    role: 'Full-Stack Engineer & Creative Technologist',
    location: 'San Francisco, CA',
    availability: 'Open to Senior Roles & Select Collaborations',
    email: 'hello@example.com',
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    website: 'https://yourdomain.com',
    summary:
      'I build tactile web experiences, resilient full-stack products, and playful interfaces that feel alive. Passionate about blending solid engineering with nostalgic craftsmanship and thoughtful interaction design.',
    avatarInitials: 'AR',
    stickyNoteDefault: 'Hi there! Click the CRT monitor to boot ALEX-XP.',
  },

  metrics: [
    { label: 'Projects Shipped', value: '24+' },
    { label: 'Years Experience', value: '5+' },
    { label: 'Open Source Stars', value: '1.8k' },
    { label: 'Coffee Consumed', value: '∞' },
  ],

  skills: {
    Frontend: ['React', 'TypeScript', 'Three.js', 'WebGL', 'Tailwind CSS', 'Vite'],
    Backend: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'GraphQL', 'REST APIs'],
    Creative: ['Web Audio API', 'Canvas 2D', 'Shaders (GLSL)', 'Motion Design', 'Blender'],
    Tooling: ['Git', 'Docker', 'CI/CD', 'Playwright', 'Figma', 'Linux'],
  },

  experience: [
    {
      role: 'Senior Frontend Engineer',
      company: 'Horizon Labs',
      period: '2024 — Present',
      location: 'Remote / San Francisco',
      bullets: [
        'Led architecture for an interactive browser-based design studio serving 40k+ monthly creators.',
        'Cut initial bundle size by 42% and improved 60fps canvas rendering across mobile devices.',
        'Mentored 4 engineers on TypeScript patterns, accessibility, and performance profiling.',
      ],
    },
    {
      role: 'Full-Stack Software Engineer',
      company: 'PixelForge Studio',
      period: '2022 — 2024',
      location: 'New York, NY',
      bullets: [
        'Built real-time collaborative workspaces using React, WebSockets, and PostgreSQL.',
        'Designed a reusable component library adopted across 6 client-facing web products.',
        'Automated deployment pipelines and end-to-end tests, cutting release regressions by 60%.',
      ],
    },
    {
      role: 'Junior Web Developer',
      company: 'Northstar Digital',
      period: '2020 — 2022',
      location: 'Austin, TX',
      bullets: [
        'Delivered responsive marketing sites and interactive product launches for early-stage startups.',
        'Created custom SVG/Canvas animations that increased average session duration by 35%.',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: 'B.S. in Computer Science',
      school: 'State University of Technology',
      year: '2016 — 2020',
      note: 'Focus on Human-Computer Interaction & Computer Graphics',
    },
  ],

  projects: [
    {
      id: 'crt-room-portfolio',
      title: 'Kayzee-Inspired XP Room',
      category: 'Creative Tech',
      year: '2026',
      tagline: 'A cozy 3D dusk bedroom you walk into, zooming straight into a live Windows XP desktop.',
      description:
        'Built with Three.js procedural geometry, custom canvas textures, and a React-powered Windows XP window manager. Includes interactive room props, hidden secrets, procedural Web Audio music, and a quick recruiter bypass.',
      highlights: [
        'Smooth camera push-in from the 3D desk into the glowing CRT screen',
        'Toggleable desk lamp, boombox synthesizer, clickable posters, and lanyard badge',
        'URL-personalized sticky note greeting via /hi/<company>',
      ],
      tech: ['React', 'TypeScript', 'Three.js', 'Web Audio API', 'Vite'],
      liveUrl: 'https://yourdomain.com',
      repoUrl: 'https://github.com/yourusername/portfolio-xp',
      accent: '#245edb',
      featured: true,
    },
    {
      id: 'pulseboard',
      title: 'PulseBoard Analytics',
      category: 'Web Apps',
      year: '2025',
      tagline: 'Real-time product telemetry dashboard with sub-second live query filtering.',
      description:
        'A clean operational dashboard built for engineering teams to monitor latency, error budgets, and deployment health across microservices without drowning in cluttered charts.',
      highlights: [
        'Streaming WebSocket event feed with pause/inspect snapshots',
        'Keyboard-first command palette and saved alert presets',
        'Reduced incident triage time by 38% during beta rollout',
      ],
      tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
      liveUrl: 'https://example.com/pulseboard',
      repoUrl: 'https://github.com/yourusername/pulseboard',
      accent: '#0f766e',
      featured: true,
    },
    {
      id: 'synthgrid',
      title: 'SynthGrid Sequencer',
      category: 'Creative Tech',
      year: '2025',
      tagline: 'Browser-based 16-step lo-fi & chiptune groovebox powered by Web Audio.',
      description:
        'A tactile step sequencer inspired by classic hardware drum machines. Users can sketch beats, tweak filter cutoff and swing, share patterns via compressed URL hashes, and export WAV loops.',
      highlights: [
        'Zero external audio samples — 100% real-time Web Audio synthesis',
        'URL-hash pattern sharing with instant playback',
        'Custom oscilloscope & spectrum visualizer canvas',
      ],
      tech: ['TypeScript', 'Web Audio API', 'Canvas 2D', 'React'],
      liveUrl: 'https://example.com/synthgrid',
      repoUrl: 'https://github.com/yourusername/synthgrid',
      accent: '#7c3aed',
      featured: true,
    },
    {
      id: 'docknote',
      title: 'DockNote Markdown',
      category: 'Tools',
      year: '2024',
      tagline: 'Local-first floating scratchpad & knowledge base for focused developers.',
      description:
        'A lightning-fast note app supporting bidirectional links, instant fuzzy search, fenced code execution previews, and offline IndexedDB sync.',
      highlights: [
        'Instant startup (< 40ms) with zero cloud account required',
        'Full Markdown export to PDF or clean HTML',
        'Custom split-pane live preview with Vim keybinding option',
      ],
      tech: ['React', 'IndexedDB', 'TypeScript', 'Vite'],
      liveUrl: 'https://example.com/docknote',
      repoUrl: 'https://github.com/yourusername/docknote',
      accent: '#b45309',
    },
    {
      id: 'ascii-cam',
      title: 'PixelAscii Lab',
      category: 'Experiments',
      year: '2024',
      tagline: 'Convert images and live canvas sketches into crisp retro ASCII & ANSI art.',
      description:
        'An experimental graphics toy that maps luminance and edge gradients into customizable character ramps with one-click PNG and clipboard export.',
      highlights: [
        'Real-time dithering and edge-detection toggles',
        'CRT phosphor tint themes (Green, Amber, Classic White)',
      ],
      tech: ['TypeScript', 'Canvas 2D', 'Web Workers'],
      repoUrl: 'https://github.com/yourusername/pixel-ascii-lab',
      accent: '#be123c',
    },
    {
      id: 'git-timeline',
      title: 'RepoStory Visualizer',
      category: 'Tools',
      year: '2023',
      tagline: 'Turn any Git repository history into an interactive visual story.',
      description:
        'CLI and web companion that parses commit graphs, contributor streaks, and file hotspots into an explorable timeline for onboarding new teammates.',
      highlights: [
        'Supports repos with 50,000+ commits via incremental indexing',
        'Generates clean shareable milestone cards',
      ],
      tech: ['Node.js', 'React', 'D3', 'TypeScript'],
      repoUrl: 'https://github.com/yourusername/repostory',
      accent: '#1d4ed8',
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
      year: '2025',
      palette: ['#1d4ed8', '#38bdf8', '#4ade80'],
      story:
        'A tribute to the era when operating systems had personality, clear affordances, and a tiny bit of magic in every button press.',
    },
    {
      id: 'poster-build',
      title: 'SHIP IT.',
      subtitle: 'Make Things People Feel',
      year: '2024',
      palette: ['#0f172a', '#f97316', '#fde047'],
      story:
        'A daily reminder above the monitor: perfection is overrated, curiosity ships projects, and polish shows up in the last 10%.',
    },
  ] as PosterItem[],

  playlist: [
    {
      id: 'dusk-crt',
      title: 'Dusk Over CRT',
      artist: 'Alex Synth Collective',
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
      artist: 'Alex Synth Collective',
      bpm: 112,
      durationSec: 126,
      mood: 'Upbeat Retro',
      notes: [62, 66, 69, 74, 71, 69, 66, 64, 62, 66, 69, 76],
    },
  ] as TrackItem[],

  initialGuestbook: [
    {
      id: 'gb-1',
      name: 'Maya Chen',
      role: 'Product Designer',
      message: 'The camera zoom into the CRT monitor gave me instant 2004 nostalgia. Super clean work!',
      timestamp: '2026-12-18',
    },
    {
      id: 'gb-2',
      name: 'Sam Patel',
      role: 'Engineering Manager',
      message: 'Loved the Quick Recruiter Mode toggle — AND still ended up playing 10 minutes of Minesweeper.',
      timestamp: '2026-12-14',
    },
    {
      id: 'gb-3',
      name: 'Jordan Lee',
      role: 'Indie Hacker',
      message: 'Found all 5 secrets in the bedroom! That boombox synth loop is a vibe.',
      timestamp: '2026-12-10',
    },
  ] as GuestbookEntry[],

  secretsTotal: 5,
};
