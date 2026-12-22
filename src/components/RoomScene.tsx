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
  kind: 'monitor' | 'lamp' | 'boombox' | 'mug' | 'lanyard' | 'poster';
  posterIndex?: number;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'crt-monitor',
    label: `CRT Monitor — Boot ${PORTFOLIO.owner.computerName}`,
    ariaLabel: `Click to boot ${PORTFOLIO.owner.computerName} Windows XP desktop`,
    left: '40.3%',
    top: '47.6%',
    width: '19.6%',
    height: '34.4%',
    kind: 'monitor',
  },
  {
    id: 'desk-lamp',
    label: 'Desk Lamp — Toggle Light',
    ariaLabel: 'Toggle warm desk lamp on or off',
    left: '19.0%',
    top: '37.0%',
    width: '15.8%',
    height: '42.5%',
    kind: 'lamp',
  },
  {
    id: 'coffee-mug',
    label: 'Hot Coffee — Late-Night Fuel',
    ariaLabel: 'Inspect steaming coffee mug secret',
    left: '14.9%',
    top: '75.5%',
    width: '6.4%',
    height: '15.2%',
    kind: 'mug',
  },
  {
    id: 'boombox',
    label: 'Cassette Boombox — Play Lo-Fi Synth',
    ariaLabel: 'Toggle cassette boombox lo-fi music',
    left: '65.5%',
    top: '54.0%',
    width: '22.8%',
    height: '31.0%',
    kind: 'boombox',
  },
  {
    id: 'poster-0',
    label: `Poster — ${PORTFOLIO.posters[0].title}`,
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
    label: `Poster — ${PORTFOLIO.posters[1].title}`,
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
    label: `Poster — ${PORTFOLIO.posters[2].title}`,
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
    label: 'Conference Badge — Open Résumé',
    ariaLabel: 'Open résumé from hanging lanyard badge',
    left: '91.2%',
    top: '20.5%',
    width: '5.5%',
    height: '42.5%',
    kind: 'lanyard',
  },
];

const DUST_MOTES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 19) % 84)}%`,
  top: `${12 + ((i * 23) % 72)}%`,
  size: `${2 + (i % 3)}px`,
  duration: `${7 + (i % 6) * 1.8}s`,
  delay: `${-(i * 0.7)}s`,
}));

export const RoomScene: React.FC<RoomSceneProps> = ({
  companyName,
  secretsFound,
  onDiscoverSecret,
  onEnterDesktop,
  onOpenRecruiter,
  onOpenResumeFromRoom,
}) => {
  const [lampOn, setLampOn] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(synthEngine.isPlaying());
  const [activePoster, setActivePoster] = useState<PosterItem | null>(null);
  const [zooming, setZooming] = useState(false);
  const [hovered, setHovered] = useState<{ label: string; x: number; y: number } | null>(null);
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
    setHovered(null);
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
    if (hovered) {
      setHovered({ ...hovered, x: e.clientX, y: e.clientY });
    }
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
          draggable={false}
        />

        {/* Lamp-off realistic moody darkness overlay (keeps CRT monitor glowing in the dark!) */}
        <div
          className={`photo-lamp-overlay ${lampOn ? 'lamp-on' : 'lamp-off'}`}
          aria-hidden="true"
        />

        {/* Warm flickering lamp halo when ON */}
        {lampOn && <div className="photo-lamp-halo" aria-hidden="true" />}

        {/* Subtle glowing CRT screen phosphor sheen + hover hint */}
        <div className="photo-crt-glow" aria-hidden="true" />

        {/* Live subtle speaker pulse rings on the cassette boombox when playing */}
        {musicPlaying && (
          <>
            <div
              className="boombox-pulse"
              style={{ left: '69.7%', top: '71.4%' }}
              aria-hidden="true"
            />
            <div
              className="boombox-pulse"
              style={{ left: '82.6%', top: '72.0%', animationDelay: '0.2s' }}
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
              onPointerEnter={(e) => setHovered({ label: spot.label, x: e.clientX, y: e.clientY })}
              onPointerMove={(e) => setHovered({ label: spot.label, x: e.clientX, y: e.clientY })}
              onPointerLeave={() => setHovered(null)}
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
      {hovered && !zooming && (
        <div className="room-tooltip" role="tooltip" style={{ left: hovered.x, top: hovered.y }}>
          {hovered.label}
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
