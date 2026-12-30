export type AppId =
  | 'projects'
  | 'resume'
  | 'winamp'
  | 'minesweeper'
  | 'snake'
  | 'tetris'
  | 'notepad'
  | 'guestbook';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI & Analytics' | 'Creative Tech' | 'Web Apps' | 'Tools';
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period?: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  year: string;
  note?: string;
}

export interface PosterItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  palette: [string, string, string];
  story: string;
}

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  durationSec: number;
  notes: number[]; // MIDI note numbers for procedural synth
  mood: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  timestamp: string;
}

export interface WindowState {
  id: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
}
