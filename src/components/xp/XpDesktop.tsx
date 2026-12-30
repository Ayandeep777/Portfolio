import React, { useEffect, useState } from 'react';
import {
  Blocks,
  Bomb,
  Briefcase,
  FileText,
  FolderOpen,
  Gamepad2,
  Home,
  MessageSquare,
  Monitor,
  Music,
  NotebookPen,
  Sparkles,
  Tv,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolioConfig';
import { AppId, WindowState } from '../../types';
import { synthEngine } from '../../utils/synthEngine';
import { XpWindow } from './XpWindow';
import { ProjectsExplorer } from '../apps/ProjectsExplorer';
import { ResumeApp } from '../apps/ResumeApp';
import { WinampPlayer } from '../apps/WinampPlayer';
import { MinesweeperApp } from '../apps/MinesweeperApp';
import { SnakeApp } from '../apps/SnakeApp';
import { TetrisApp } from '../apps/TetrisApp';
import { NotepadApp } from '../apps/NotepadApp';
import { GuestbookApp } from '../apps/GuestbookApp';

interface XpDesktopProps {
  initialApp?: AppId;
  onBackToRoom: () => void;
  onOpenRecruiter: () => void;
}

interface AppMeta {
  id: AppId;
  label: string;
  windowTitle: string;
  color: string;
  width: number;
  height: number;
  icon: (size: number) => React.ReactNode;
}

const APPS: AppMeta[] = [
  {
    id: 'projects',
    label: 'My Projects',
    windowTitle: 'Projects Explorer — C:\\Portfolio\\Projects',
    color: 'linear-gradient(135deg, #fbbf24, #d97706)',
    width: 780,
    height: 500,
    icon: (s) => <FolderOpen size={s} color="#fff" />,
  },
  {
    id: 'resume',
    label: 'Résumé.pdf',
    windowTitle: `Résumé — ${PORTFOLIO.owner.name}`,
    color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    width: 720,
    height: 520,
    icon: (s) => <FileText size={s} color="#fff" />,
  },
  {
    id: 'winamp',
    label: 'Winamp',
    windowTitle: 'Winamp — Retro Synth Player',
    color: 'linear-gradient(135deg, #10b981, #047857)',
    width: 380,
    height: 410,
    icon: (s) => <Music size={s} color="#fff" />,
  },
  {
    id: 'minesweeper',
    label: 'Minesweeper',
    windowTitle: 'Minesweeper',
    color: 'linear-gradient(135deg, #64748b, #334155)',
    width: 340,
    height: 410,
    icon: (s) => <Bomb size={s} color="#fff" />,
  },
  {
    id: 'snake',
    label: 'Snake.exe',
    windowTitle: 'Retro Snake — Arcade',
    color: 'linear-gradient(135deg, #22c55e, #15803d)',
    width: 400,
    height: 465,
    icon: (s) => <Gamepad2 size={s} color="#fff" />,
  },
  {
    id: 'tetris',
    label: 'Tetris.exe',
    windowTitle: 'Retro Tetris — Arcade',
    color: 'linear-gradient(135deg, #06b6d4, #0369a1)',
    width: 360,
    height: 470,
    icon: (s) => <Blocks size={s} color="#fff" />,
  },
  {
    id: 'notepad',
    label: 'Notepad',
    windowTitle: 'Welcome.txt — Notepad',
    color: 'linear-gradient(135deg, #38bdf8, #0284c7)',
    width: 480,
    height: 360,
    icon: (s) => <NotebookPen size={s} color="#fff" />,
  },
  {
    id: 'guestbook',
    label: 'Guestbook',
    windowTitle: 'Guestbook & Contact — Internet Explorer',
    color: 'linear-gradient(135deg, #f43f5e, #be123c)',
    width: 560,
    height: 470,
    icon: (s) => <MessageSquare size={s} color="#fff" />,
  },
];

function formatClock(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const XpDesktop: React.FC<XpDesktopProps> = ({
  initialApp = 'projects',
  onBackToRoom,
  onOpenRecruiter,
}) => {
  const [windows, setWindows] = useState<WindowState[]>(() => {
    const meta = APPS.find((a) => a.id === initialApp) || APPS[0];
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    return [
      {
        id: meta.id,
        title: meta.windowTitle,
        x: Math.max(24, Math.min(130, (window.innerWidth - meta.width) / 2)),
        y: 34,
        width: meta.width,
        height: meta.height,
        zIndex: 10,
        minimized: false,
        maximized: isMobile,
      },
    ];
  });
  const [topZ, setTopZ] = useState(11);
  const [activeId, setActiveId] = useState<AppId | null>(initialApp);
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [scanlines, setScanlines] = useState(true);
  const [clock, setClock] = useState(() => formatClock(new Date()));
  const [playing, setPlaying] = useState(synthEngine.isPlaying());

  useEffect(() => {
    const t = window.setInterval(() => setClock(formatClock(new Date())), 15000);
    const unsub = synthEngine.subscribe((s) => setPlaying(s.playing));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && startOpen) setStartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearInterval(t);
      window.removeEventListener('keydown', onKey);
      unsub();
    };
  }, [startOpen]);

  const openApp = (id: AppId) => {
    synthEngine.playChime('click');
    setStartOpen(false);
    const existing = windows.find((w) => w.id === id);
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setActiveId(id);

    if (existing) {
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, minimized: false, zIndex: nextZ } : w))
      );
      return;
    }

    const meta = APPS.find((a) => a.id === id)!;
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    const offset = (windows.length % 5) * 28;
    setWindows((prev) => [
      ...prev,
      {
        id,
        title: meta.windowTitle,
        x: Math.max(12, Math.min(window.innerWidth - 320, 96 + offset)),
        y: Math.max(12, Math.min(window.innerHeight - 240, 28 + offset)),
        width: meta.width,
        height: meta.height,
        zIndex: nextZ,
        minimized: false,
        maximized: isMobile,
      },
    ]);
  };

  const focusWindow = (id: AppId) => {
    if (activeId === id) return;
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setActiveId(id);
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w)));
  };

  const closeWindow = (id: AppId) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    if (activeId === id) setActiveId(null);
  };

  const minimizeWindow = (id: AppId) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
    if (activeId === id) setActiveId(null);
  };

  const toggleMaximize = (id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w))
    );
  };

  const moveWindow = (id: AppId, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  };

  const handleTaskbarClick = (id: AppId) => {
    const win = windows.find((w) => w.id === id);
    if (!win) return;
    if (win.minimized) {
      openApp(id);
    } else if (activeId === id) {
      minimizeWindow(id);
    } else {
      focusWindow(id);
    }
  };

  const renderAppContent = (id: AppId) => {
    switch (id) {
      case 'projects':
        return <ProjectsExplorer />;
      case 'resume':
        return <ResumeApp />;
      case 'winamp':
        return <WinampPlayer />;
      case 'minesweeper':
        return <MinesweeperApp />;
      case 'snake':
        return <SnakeApp />;
      case 'tetris':
        return <TetrisApp />;
      case 'notepad':
        return <NotepadApp />;
      case 'guestbook':
        return <GuestbookApp />;
    }
  };

  return (
    <div
      className="xp-desktop"
      onClick={() => {
        if (startOpen) setStartOpen(false);
        setSelectedIcon(null);
      }}
    >
      {/* Classic Windows XP Wallpaper matching the CRT monitor screen */}
      <div
        className="xp-wallpaper"
        style={{ backgroundImage: "url('./images/xp-wallpaper-classic.jpg')" }}
      />

      {/* Desktop Icons */}
      <div className="xp-icons-grid">
        {APPS.map((app) => (
          <button
            key={app.id}
            className={`xp-icon ${selectedIcon === app.id ? 'selected' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIcon(app.id);
              if (window.innerWidth <= 768 || e.detail === 0) {
                openApp(app.id);
              }
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              openApp(app.id);
            }}
          >
            <span className="xp-icon-badge" style={{ background: app.color }}>
              {app.icon(22)}
            </span>
            <span className="xp-icon-label">{app.label}</span>
          </button>
        ))}

        {/* Quick Recruiter Mode Shortcut */}
        <button
          className="xp-icon"
          onClick={(e) => {
            e.stopPropagation();
            onOpenRecruiter();
          }}
        >
          <span
            className="xp-icon-badge"
            style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a8a)' }}
          >
            <Briefcase size={22} color="#fff" />
          </span>
          <span className="xp-icon-label">Recruiter View</span>
        </button>
      </div>

      {/* Windows */}
      {windows.map((win) => {
        const meta = APPS.find((a) => a.id === win.id)!;
        return (
          <XpWindow
            key={win.id}
            win={win}
            active={activeId === win.id}
            icon={meta.icon(14)}
            onFocus={() => focusWindow(win.id)}
            onClose={() => closeWindow(win.id)}
            onMinimize={() => minimizeWindow(win.id)}
            onToggleMaximize={() => toggleMaximize(win.id)}
            onMove={(x, y) => moveWindow(win.id, x, y)}
          >
            {renderAppContent(win.id)}
          </XpWindow>
        );
      })}

      {/* Start Menu */}
      {startOpen && (
        <div className="xp-start-menu" onClick={(e) => e.stopPropagation()}>
          <div className="xp-start-header">
            <div className="xp-start-avatar">{PORTFOLIO.owner.avatarInitials}</div>
            <div>
              <div>{PORTFOLIO.owner.name}</div>
              <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.85 }}>
                {PORTFOLIO.owner.computerName}
              </div>
            </div>
          </div>

          <div className="xp-start-body">
            <div className="xp-start-left">
              {APPS.map((app) => (
                <button
                  key={app.id}
                  className="xp-start-item"
                  onClick={() => openApp(app.id)}
                >
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 5,
                      background: app.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {app.icon(14)}
                  </span>
                  <span style={{ fontWeight: 600 }}>{app.label}</span>
                </button>
              ))}
            </div>

            <div className="xp-start-right">
              <button className="xp-start-item" onClick={() => openApp('projects')}>
                <FolderOpen size={14} /> My Projects
              </button>
              <button className="xp-start-item" onClick={() => openApp('resume')}>
                <FileText size={14} /> Résumé
              </button>
              <button
                className="xp-start-item"
                onClick={() => {
                  setStartOpen(false);
                  onOpenRecruiter();
                }}
              >
                <Briefcase size={14} /> Recruiter View
              </button>
              <button
                className="xp-start-item"
                onClick={() => setScanlines((prev) => !prev)}
              >
                <Tv size={14} /> CRT Lines: {scanlines ? 'On' : 'Off'}
              </button>
              <div style={{ flex: 1 }} />
              <div
                style={{
                  fontSize: 10.5,
                  color: '#1e3a8a',
                  padding: '6px 8px',
                  lineHeight: 1.4,
                }}
              >
                <Sparkles size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Tip: Double-click any desktop icon or drag windows by their blue title bar.
              </div>
            </div>
          </div>

          <div className="xp-start-footer">
            <button
              onClick={() => {
                setStartOpen(false);
                onBackToRoom();
              }}
            >
              <Home size={14} /> Step Back to Room
            </button>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <div className="xp-taskbar" onClick={(e) => e.stopPropagation()}>
        <button
          className="xp-start-btn"
          aria-expanded={startOpen}
          aria-haspopup="menu"
          aria-label="Open Start menu"
          onClick={() => setStartOpen((prev) => !prev)}
        >
          <Monitor size={16} aria-hidden="true" />
          <span>start</span>
        </button>

        <div className="xp-task-items">
          {windows.map((win) => {
            const meta = APPS.find((a) => a.id === win.id)!;
            return (
              <button
                key={win.id}
                className={`xp-task-btn ${activeId === win.id && !win.minimized ? 'active' : ''}`}
                onClick={() => handleTaskbarClick(win.id)}
              >
                {meta.icon(13)}
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {meta.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="xp-tray">
          <button
            className="xp-tray-icon xp-tray-hide-mobile"
            onClick={() => setScanlines((prev) => !prev)}
            title="Toggle CRT Scanlines"
            aria-label="Toggle CRT scanlines"
          >
            <Tv size={14} opacity={scanlines ? 1 : 0.55} />
          </button>
          <button
            className="xp-tray-icon"
            onClick={() => {
              const t = synthEngine.getCurrentTrack() || PORTFOLIO.playlist[0];
              synthEngine.toggle(t);
            }}
            title={playing ? 'Pause Synth Music' : 'Play Synth Music'}
          >
            {playing ? <Volume2 size={14} color="#fef08a" /> : <VolumeX size={14} />}
          </button>
          <button
            className="xp-tray-icon"
            onClick={onBackToRoom}
            title="Back to 3D Room"
          >
            <Home size={14} />
          </button>
          <span style={{ fontWeight: 500 }}>{clock}</span>
        </div>
      </div>

      {/* Optional CRT Scanlines & Vignette */}
      {scanlines && (
        <>
          <div className="crt-scanlines" />
          <div className="crt-vignette" />
        </>
      )}
    </div>
  );
};
