import React, { useEffect, useState } from 'react';
import { Briefcase, Monitor, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioConfig';
import { PosterItem } from '../types';
import { synthEngine } from '../utils/synthEngine';

interface RoomSceneProps {
  companyName: string | null;
  secretsFound: string[];
  onDiscoverSecret: (secretId: string, label: string) => void;
  onEnterDesktop: () => void;
  onOpenRecruiter: () => void;
  onOpenResumeFromRoom: () => void;
}

interface Hotspot {
  id: string;
  label: string;
  ariaLabel: string;
  left: string;
  top: string;
  width: string;
  height: string;
  kind: 'monitor' | 'lamp' | 'boombox' | 'mug' | 'lanyard' | 'poster' | 'blinds';
  posterIndex?: number;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'window-blinds',
    label: 'Window Blinds',
    ariaLabel: 'Toggle animated window blinds down or up',
    left: '0.0%',
    top: '0.0%',
    width: '10.6%',
    height: '67.5%',
    kind: 'blinds',
  },
  {
    id: 'crt-monitor',
    label: 'CRT Monitor',
    ariaLabel: `Click to boot ${PORTFOLIO.owner.computerName} Windows XP desktop`,
    left: '40.3%',
    top: '47.6%',
    width: '19.6%',
    height: '34.4%',
    kind: 'monitor',
  },
  {
    id: 'desk-lamp',
    label: 'Desk Lamp',
    ariaLabel: 'Toggle warm desk lamp on or off',
    left: '19.0%',
    top: '37.0%',
    width: '15.8%',
    height: '42.5%',
    kind: 'lamp',
  },
  {
    id: 'coffee-mug',
    label: 'Coffee Mug',
    ariaLabel: 'Inspect steaming coffee mug secret',
    left: '14.9%',
    top: '75.5%',
    width: '6.4%',
    height: '15.2%',
    kind: 'mug',
  },
  {
    id: 'boombox',
    label: 'Boombox',
    ariaLabel: 'Toggle cassette boombox lo-fi music',
    left: '65.5%',
    top: '54.0%',
    width: '22.8%',
    height: '31.0%',
    kind: 'boombox',
  },
  {
    id: 'poster-0',
    label: PORTFOLIO.posters[0].title,
    ariaLabel: `Open poster story: ${PORTFOLIO.posters[0].title}`,
    left: '30.6%',
    top: '13.0%',
    width: '11.7%',
    height: '27.6%',
    kind: 'poster',
    posterIndex: 0,
  },
  {
    id: 'poster-1',
    label: PORTFOLIO.posters[1].title,
    ariaLabel: `Open poster story: ${PORTFOLIO.posters[1].title}`,
    left: '44.1%',
    top: '13.0%',
    width: '11.7%',
    height: '27.6%',
    kind: 'poster',
    posterIndex: 1,
  },
  {
    id: 'poster-2',
    label: PORTFOLIO.posters[2].title,
    ariaLabel: `Open poster story: ${PORTFOLIO.posters[2].title}`,
    left: '57.6%',
    top: '13.0%',
    width: '11.7%',
    height: '27.6%',
    kind: 'poster',
    posterIndex: 2,
  },
  {
    id: 'lanyard',
    label: 'Lanyard',
    ariaLabel: 'Open résumé from hanging lanyard badge',
    left: '91.2%',
    top: '20.5%',
    width: '5.5%',
    height: '42.5%',
    kind: 'lanyard',
  },
];

// Arching fairy/string lights: start above window -> swoop in half-circles over posters -> end at plants
const STRING_LIGHTS = [
  { x: 11.5, y: 12.2 },
  { x: 14.5, y: 14.4 },
  { x: 18.0, y: 15.6 },
  { x: 21.8, y: 15.6 },
  { x: 25.4, y: 14.2 },
  { x: 28.4, y: 11.8 },
  { x: 31.6, y: 9.0 },
  { x: 35.8, y: 9.9 },
  { x: 40.0, y: 9.8 },
  { x: 43.2, y: 8.6 },
  { x: 46.8, y: 10.0 },
  { x: 50.8, y: 10.4 },
  { x: 54.4, y: 9.4 },
  { x: 58.0, y: 9.8 },
  { x: 62.0, y: 10.4 },
  { x: 66.2, y: 9.6 },
  { x: 69.8, y: 11.8 },
  { x: 73.2, y: 14.6 },
  { x: 76.6, y: 17.6 },
  { x: 79.6, y: 20.6 },
  { x: 82.4, y: 22.8 },
];

// Keep gentle ambient dust motes strictly off the CRT monitor screen
const DUST_MOTES = [
  { id: 0, left: '12%', top: '26%', size: '2px', duration: '9s', delay: '0s' },
  { id: 1, left: '16%', top: '34%', size: '2.5px', duration: '11s', delay: '-2s' },
  { id: 2, left: '22%', top: '28%', size: '2px', duration: '8s', delay: '-4s' },
  { id: 3, left: '26%', top: '42%', size: '2.5px', duration: '10s', delay: '-1s' },
  { id: 4, left: '74%', top: '26%', size: '2px', duration: '9.5s', delay: '-3s' },
  { id: 5, left: '80%', top: '32%', size: '2.5px', duration: '12s', delay: '-5s' },
  { id: 6, left: '84%', top: '40%', size: '2px', duration: '8.5s', delay: '-2.5s' },
];

export const RoomScene: React.FC<RoomSceneProps> = ({
  companyName,
  secretsFound,
  onDiscoverSecret,
  onEnterDesktop,
  onOpenRecruiter,
  onOpenResumeFromRoom,
}) => {
  const [lampOn, setLampOn] = useState(true);
  const [blindsClosed, setBlindsClosed] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(synthEngine.isPlaying());
  const [activePoster, setActivePoster] = useState<PosterItem | null>(null);
  const [zooming, setZooming] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [stageSize, setStageSize] = useState(() => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
    const scale = Math.max(vw / 1600, vh / 900);
    return { width: 1600 * scale, height: 900 * scale };
  });

  useEffect(() => {
    return synthEngine.subscribe((s) => setMusicPlaying(s.playing));
  }, []);

  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scale = Math.max(vw / 1600, vh / 900);
      setStageSize({ width: 1600 * scale, height: 900 * scale });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activePoster) {
        setActivePoster(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePoster]);

  const triggerBoot = () => {
    if (zooming) return;
    synthEngine.playChime('boot');
    setHoveredLabel(null);
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onEnterDesktop();
      return;
    }
    setZooming(true);
    window.setTimeout(() => onEnterDesktop(), 950);
  };

  const handleHotspotClick = (spot: Hotspot) => {
    if (zooming) return;
    switch (spot.kind) {
      case 'monitor':
        triggerBoot();
        break;
      case 'lamp':
        setLampOn((prev) => !prev);
        synthEngine.playChime('click');
        onDiscoverSecret('lamp', 'Desk Lamp Toggled');
        break;
      case 'blinds':
        setBlindsClosed((prev) => !prev);
        synthEngine.playChime('click');
        onDiscoverSecret('blinds', 'Window Blinds Pulled');
        break;
      case 'boombox': {
        const track = synthEngine.getCurrentTrack() || PORTFOLIO.playlist[0];
        synthEngine.toggle(track);
        onDiscoverSecret('boombox', 'Boombox Lo-Fi Groove Found');
        break;
      }
      case 'mug':
        synthEngine.playChime('click');
        onDiscoverSecret('mug', 'Late-Night Fuel Discovered');
        break;
      case 'lanyard':
        synthEngine.playChime('click');
        onDiscoverSecret('lanyard', 'Conference Badge Inspected');
        onOpenResumeFromRoom();
        break;
      case 'poster':
        if (spot.posterIndex !== undefined) {
          synthEngine.playChime('click');
          setActivePoster(PORTFOLIO.posters[spot.posterIndex]);
          onDiscoverSecret('poster', 'Wall Poster Story Unlocked');
        }
        break;
    }
  };

  const toggleMusic = () => {
    const track = synthEngine.getCurrentTrack() || PORTFOLIO.playlist[0];
    synthEngine.toggle(track);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (zooming) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setParallax({ x: -nx * 10, y: -ny * 6 });
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const stickyNoteText = companyName
    ? `Hi ${companyName}!\nClick monitor`
    : `Click CRT\nto boot XP`;

  return (
    <main
      aria-label={`Interactive photorealistic dusk bedroom portfolio for ${PORTFOLIO.owner.name}`}
      className="photo-room-root"
      onPointerMove={handlePointerMove}
    >
      <a href="#room-quick-actions" className="skip-link">
        Skip interactive room to quick controls
      </a>

      {/* Exact 16:9 cover-scaled stage so every hotspot stays pixel-locked to its real prop */}
      <div
        className={`photo-room-stage ${zooming ? 'zooming-into-crt' : ''}`}
        style={{
          width: stageSize.width,
          height: stageSize.height,
          transform: zooming
            ? undefined
            : `translate(${parallax.x}px, ${parallax.y}px) scale(1.03)`,
        }}
      >
        <img
          src="./images/room-dusk.jpg"
          alt="Cozy photorealistic dusk bedroom desk with vintage CRT monitor, warm desk lamp, cassette boombox, coffee mug, framed posters, and hanging conference lanyard"
          className="photo-room-img"
          fetchPriority="high"
          decoding="async"
          draggable={false}
        />

        {/* Animated Venetian Window Shade / Blinds (click window to toggle down/up) */}
        <div
          className={`window-shade-overlay ${blindsClosed ? 'shade-closed' : 'shade-open'}`}
          aria-hidden="true"
        >
          <div className="window-shade-slats" />
          <div className="window-shade-bar" />
        </div>

        {/* Soft dusk shadow cast from window when shade is pulled down */}
        <div
          className={`window-shade-dim ${blindsClosed ? 'shade-closed' : ''}`}
          aria-hidden="true"
        />

        {/* Warm arching fairy/string lights above the window, over posters, ending at the plants */}
        <div className="string-lights-layer" aria-hidden="true">
          <svg
            viewBox="0 0 100 56.25"
            preserveAspectRatio="none"
            className="string-lights-wire"
          >
            <path
              d="M 10.2 6.8 Q 19.5 11.4 29.0 6.4 Q 36.2 4.2 43.2 4.8 Q 50.2 6.4 56.6 5.0 Q 63.2 6.6 69.8 6.6 Q 76.2 10.0 82.8 12.8"
              fill="none"
              stroke="rgba(22, 26, 40, 0.72)"
              strokeWidth="0.16"
            />
          </svg>
          {STRING_LIGHTS.map((bulb, i) => (
            <span
              key={i}
              className={`string-bulb ${lampOn ? '' : 'dim-room'}`}
              style={{
                left: `${bulb.x}%`,
                top: `${bulb.y}%`,
                animationDelay: `${-(i * 0.42)}s`,
              }}
            />
          ))}
        </div>

        {/* Lamp-off realistic moody darkness overlay (keeps CRT monitor glowing in the dark!) */}
        <div
          className={`photo-lamp-overlay ${lampOn ? 'lamp-on' : 'lamp-off'}`}
          aria-hidden="true"
        />

        {/* Warm flickering lamp halo when ON */}
        {lampOn && <div className="photo-lamp-halo" aria-hidden="true" />}

        {/* Clean subtle phosphor edge glow around the CRT monitor (no distracting lines across screen) */}
        <div className="photo-crt-glow" aria-hidden="true" />

        {/* Live subtle speaker pulse rings tightly aligned inside the boombox speaker cones */}
        {musicPlaying && (
          <>
            <div
              className="boombox-pulse"
              style={{ left: '70.1%', top: '72.8%' }}
              aria-hidden="true"
            />
            <div
              className="boombox-pulse"
              style={{ left: '82.8%', top: '74.2%', animationDelay: '0.2s' }}
              aria-hidden="true"
            />
          </>
        )}

        {/* Realistic yellow sticky note taped to the CRT monitor bezel */}
        <div className="photo-sticky-note" aria-hidden="true">
          <span>{stickyNoteText}</span>
        </div>

        {/* Floating dust motes in the dusk window & lamp light */}
        <div className="photo-dust-layer" aria-hidden="true">
          {DUST_MOTES.map((m) => (
            <span
              key={m.id}
              className="photo-dust-mote"
              style={{
                left: m.left,
                top: m.top,
                width: m.size,
                height: m.size,
                animationDuration: m.duration,
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>

        {/* Calibrated, keyboard-accessible interactive hotspots */}
        {!zooming &&
          HOTSPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              className={`photo-hotspot ${spot.kind === 'monitor' ? 'hotspot-monitor' : ''}`}
              style={{
                left: spot.left,
                top: spot.top,
                width: spot.width,
                height: spot.height,
              }}
              aria-label={spot.ariaLabel}
              onClick={() => handleHotspotClick(spot)}
              onPointerEnter={() => setHoveredLabel(spot.label)}
              onPointerLeave={() => setHoveredLabel((cur) => (cur === spot.label ? null : cur))}
            >
              <span className="sr-only">{spot.label}</span>
            </button>
          ))}
      </div>

      {/* Top HUD */}
      <div className="room-hud-top" id="room-quick-actions">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="room-hud-pill" aria-live="polite">
            <Sparkles size={14} color="#fbbf24" aria-hidden="true" />
            <span>
              Secrets {secretsFound.length}/{PORTFOLIO.secretsTotal}
            </span>
          </div>
          <button
            className="room-hud-btn"
            onClick={() => {
              toggleMusic();
              onDiscoverSecret('boombox', 'Boombox Lo-Fi Groove Found');
            }}
            aria-pressed={musicPlaying}
            aria-label={musicPlaying ? 'Pause boombox lo-fi music' : 'Play boombox lo-fi music'}
          >
            {musicPlaying ? (
              <Volume2 size={14} color="#4ade80" aria-hidden="true" />
            ) : (
              <VolumeX size={14} aria-hidden="true" />
            )}
            <span>{musicPlaying ? 'Lo-Fi On' : 'Play Music'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button
            className="room-hud-btn"
            onClick={() => {
              setLampOn((prev) => !prev);
              synthEngine.playChime('click');
              onDiscoverSecret('lamp', 'Desk Lamp Toggled');
            }}
            aria-pressed={lampOn}
            aria-label={lampOn ? 'Turn off desk lamp' : 'Turn on desk lamp'}
          >
            <span>{lampOn ? 'Lamp: On' : 'Lamp: Off'}</span>
          </button>
          <button
            className="room-hud-btn"
            onClick={() => {
              synthEngine.playChime('click');
              onDiscoverSecret('lanyard', 'Conference Badge Inspected');
              onOpenResumeFromRoom();
            }}
            aria-label="Open résumé"
          >
            <span>Résumé</span>
          </button>
          <button
            className="room-hud-btn"
            onClick={onOpenRecruiter}
            aria-label="Open quick recruiter view"
          >
            <Briefcase size={14} aria-hidden="true" />
            <span>Recruiter View</span>
          </button>
          <button
            className="room-hud-btn primary"
            onClick={triggerBoot}
            aria-label={`Boot ${PORTFOLIO.owner.computerName} Windows XP desktop`}
          >
            <Monitor size={14} aria-hidden="true" />
            <span>Enter Desktop</span>
          </button>
        </div>
      </div>

      {/* Bottom hint bar */}
      {!zooming && (
        <div className="room-hint-bar">
          <span>
            Click the <strong>CRT Monitor</strong> to boot {PORTFOLIO.owner.computerName} · Explore the{' '}
            <strong>lamp</strong>, <strong>boombox</strong>, <strong>posters</strong>, <strong>mug</strong> &{' '}
            <strong>lanyard</strong>
          </span>
        </div>
      )}

      {/* Hover Tooltip */}
      {hoveredLabel && !zooming && (
        <div className="room-tooltip" role="tooltip" style={{ left: cursorPos.x, top: cursorPos.y }}>
          {hoveredLabel}
        </div>
      )}

      {/* Boot zoom flash into CRT screen */}
      {zooming && <div className="crt-boot-flash" aria-hidden="true" />}

      {/* Poster Story Modal */}
      {activePoster && (
        <div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Poster story: ${activePoster.title}`}
          onClick={() => setActivePoster(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(440px, 100%)',
              borderRadius: 16,
              overflow: 'hidden',
              background: '#0f172a',
              border: '1px solid rgba(255,255,255,0.16)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
            }}
          >
            <div
              style={{
                padding: '44px 28px',
                background: `linear-gradient(135deg, ${activePoster.palette[0]}, ${activePoster.palette[1]}, ${activePoster.palette[2]})`,
                position: 'relative',
                textAlign: 'center',
              }}
            >
              <button
                onClick={() => setActivePoster(null)}
                aria-label="Close poster story"
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'rgba(0,0,0,0.4)',
                  color: '#fff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={16} aria-hidden="true" />
              </button>
              <div style={{ fontSize: 12, letterSpacing: 2, opacity: 0.9, marginBottom: 8 }}>
                {activePoster.subtitle}
              </div>
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: '#fff' }}>
                {activePoster.title}
              </h2>
            </div>
            <div style={{ padding: 24, color: '#e2e8f0', lineHeight: 1.6, fontSize: 14 }}>
              <p style={{ margin: '0 0 14px' }}>{activePoster.story}</p>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>Edition Year: {activePoster.year}</div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
