import React, { useEffect, useState } from 'react';
import { Briefcase, Monitor, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioConfig';
import { synthEngine } from '../utils/synthEngine';

interface RoomSceneProps {
  companyName: string | null;
  secretsFound: string[];
  onDiscoverSecret: (secretId: string, label: string) => void;
  onEnterDesktop: () => void;
  onOpenRecruiter: () => void;
  onOpenResumeFromRoom: () => void;
}

interface CollectorCardInfo {
  title: string;
  subtitle: string;
  badge: string;
  palette: [string, string, string];
  story: string;
}

interface Hotspot {
  id: string;
  label: string;
  ariaLabel: string;
  left: string;
  top: string;
  width: string;
  height: string;
  kind: 'monitor' | 'lamp' | 'boombox' | 'mug' | 'lanyard' | 'poster' | 'pokemon' | 'hotwheels' | 'figurine';
  posterIndex?: number;
  info?: CollectorCardInfo;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'crt-monitor',
    label: 'CRT Monitor',
    ariaLabel: `Click to boot ${PORTFOLIO.owner.computerName} Windows XP desktop`,
    left: '41.0%',
    top: '50.8%',
    width: '17.8%',
    height: '32.2%',
    kind: 'monitor',
  },
  {
    id: 'desk-lamp',
    label: 'Desk Lamp',
    ariaLabel: 'Toggle warm desk lamp on or off',
    left: '15.8%',
    top: '41.8%',
    width: '15.8%',
    height: '40.0%',
    kind: 'lamp',
  },
  {
    id: 'coffee-mug',
    label: 'Coffee Mug',
    ariaLabel: 'Inspect steaming coffee mug secret',
    left: '19.6%',
    top: '80.5%',
    width: '5.8%',
    height: '10.6%',
    kind: 'mug',
  },
  {
    id: 'pokemon-cards',
    label: 'Pokémon Cards',
    ariaLabel: 'Inspect Charizard, Mew, and Rayquaza holographic trading cards',
    left: '25.0%',
    top: '69.5%',
    width: '13.8%',
    height: '14.2%',
    kind: 'pokemon',
    info: {
      title: 'Charizard · Mew · Rayquaza',
      subtitle: 'Holographic Trio Display',
      badge: 'Collector Set · Desk Stand',
      palette: ['#c2410c', '#9333ea', '#059669'],
      story:
        'Three iconic favorites standing side-by-side under the warm desk lamp — Charizard’s fire power, Mew’s playful curiosity, and Rayquaza’s sky-high ambition.',
    },
  },
  {
    id: 'boombox',
    label: 'Boombox',
    ariaLabel: 'Toggle cassette boombox lo-fi music',
    left: '65.5%',
    top: '59.5%',
    width: '18.2%',
    height: '23.0%',
    kind: 'boombox',
  },
  {
    id: 'hot-wheels',
    label: 'Hot Wheels Set',
    ariaLabel: 'Inspect collector Hot Wheels die-cast sports car display',
    left: '72.8%',
    top: '76.5%',
    width: '15.2%',
    height: '14.0%',
    kind: 'hotwheels',
    info: {
      title: 'Hot Wheels Trio',
      subtitle: 'Die-Cast Collector Display',
      badge: 'Red · Blue · Yellow Edition',
      palette: ['#dc2626', '#2563eb', '#ca8a04'],
      story:
        'A nostalgic shelf-to-desk mini garage: three classic sports cars encased in acrylic — speed, craftsmanship, and pure childhood joy.',
    },
  },
  {
    id: 'fig-goku',
    label: 'Goku',
    ariaLabel: 'Inspect Goku anime figurine',
    left: '82.0%',
    top: '14.2%',
    width: '4.2%',
    height: '16.5%',
    kind: 'figurine',
    info: {
      title: 'Son Goku',
      subtitle: 'Dragon Ball · Shelf Figurine',
      badge: 'Always Push Past Your Limits',
      palette: ['#ea580c', '#1d4ed8', '#facc15'],
      story:
        'The classic reminder to keep training, stay curious, and enjoy the challenge of getting a little bit better every single day.',
    },
  },
  {
    id: 'fig-luffy',
    label: 'Luffy',
    ariaLabel: 'Inspect Luffy anime figurine',
    left: '86.2%',
    top: '11.8%',
    width: '4.2%',
    height: '18.2%',
    kind: 'figurine',
    info: {
      title: 'Monkey D. Luffy',
      subtitle: 'One Piece · Shelf Figurine',
      badge: 'Captain of the Straw Hats',
      palette: ['#991b1b', '#dc2626', '#facc15'],
      story:
        'Big dreams, unstoppable optimism, and building a crew where everyone brings something extraordinary to the table.',
    },
  },
  {
    id: 'fig-zoro',
    label: 'Zoro',
    ariaLabel: 'Inspect Zoro anime figurine',
    left: '90.4%',
    top: '11.0%',
    width: '4.8%',
    height: '18.8%',
    kind: 'figurine',
    info: {
      title: 'Roronoa Zoro',
      subtitle: 'One Piece · Shelf Figurine',
      badge: 'Discipline & Loyalty',
      palette: ['#064e3b', '#059669', '#84cc16'],
      story:
        'Pure grit, quiet focus, and relentless follow-through — the kind of consistency that ships meaningful projects.',
    },
  },
  {
    id: 'poster-0',
    label: PORTFOLIO.posters[0].title,
    ariaLabel: `Open poster story: ${PORTFOLIO.posters[0].title}`,
    left: '30.2%',
    top: '17.5%',
    width: '11.8%',
    height: '28.0%',
    kind: 'poster',
    posterIndex: 0,
  },
  {
    id: 'poster-1',
    label: PORTFOLIO.posters[1].title,
    ariaLabel: `Open poster story: ${PORTFOLIO.posters[1].title}`,
    left: '44.0%',
    top: '17.5%',
    width: '11.8%',
    height: '28.0%',
    kind: 'poster',
    posterIndex: 1,
  },
  {
    id: 'poster-2',
    label: PORTFOLIO.posters[2].title,
    ariaLabel: `Open poster story: ${PORTFOLIO.posters[2].title}`,
    left: '57.8%',
    top: '17.5%',
    width: '11.8%',
    height: '28.0%',
    kind: 'poster',
    posterIndex: 2,
  },
  {
    id: 'lanyard',
    label: 'Lanyard',
    ariaLabel: 'Open résumé from hanging lanyard badge',
    left: '91.2%',
    top: '41.0%',
    width: '5.5%',
    height: '39.5%',
    kind: 'lanyard',
  },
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
  const [musicPlaying, setMusicPlaying] = useState(synthEngine.isPlaying());
  const [activeCard, setActiveCard] = useState<CollectorCardInfo | null>(null);
  const [zooming, setZooming] = useState(false);
  const [hintPhase, setHintPhase] = useState<'visible' | 'fading' | 'gone'>('visible');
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
    const fadeTimer = window.setTimeout(() => setHintPhase('fading'), 59000);
    const hideTimer = window.setTimeout(() => setHintPhase('gone'), 60000);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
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
      if (e.key === 'Escape' && activeCard) {
        setActiveCard(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCard]);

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
      case 'pokemon':
        if (spot.info) {
          synthEngine.playChime('click');
          setActiveCard(spot.info);
          onDiscoverSecret('pokemon', 'Holographic Pokémon Cards Found');
        }
        break;
      case 'hotwheels':
        if (spot.info) {
          synthEngine.playChime('click');
          setActiveCard(spot.info);
          onDiscoverSecret('hotwheels', 'Hot Wheels Collector Set Found');
        }
        break;
      case 'figurine':
        if (spot.info) {
          synthEngine.playChime('click');
          setActiveCard(spot.info);
          onDiscoverSecret('figurines', 'Anime Shelf Figurines Found');
        }
        break;
      case 'poster':
        if (spot.posterIndex !== undefined) {
          const p = PORTFOLIO.posters[spot.posterIndex];
          synthEngine.playChime('click');
          setActiveCard({
            title: p.title,
            subtitle: p.subtitle,
            badge: `Edition ${p.year}`,
            palette: p.palette,
            story: p.story,
          });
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
          alt="Cozy photorealistic dusk bedroom desk with vintage CRT monitor, warm string lights, framed posters including Luffy and Digital Sunset, Goku/Luffy/Zoro figurines, Charizard/Mew/Rayquaza Pokémon cards, Hot Wheels display, boombox, coffee mug, and hanging lanyard"
          className="photo-room-img"
          fetchPriority="high"
          decoding="async"
          draggable={false}
        />

        {/* Lamp-off realistic moody darkness overlay (keeps CRT monitor glowing in the dark!) */}
        <div
          className={`photo-lamp-overlay ${lampOn ? 'lamp-on' : 'lamp-off'}`}
          aria-hidden="true"
        />

        {/* Warm flickering lamp halo when ON */}
        {lampOn && <div className="photo-lamp-halo" aria-hidden="true" />}

        {/* Clean subtle phosphor edge glow around the CRT monitor */}
        <div className="photo-crt-glow" aria-hidden="true" />

        {/* Live subtle speaker pulse rings tightly aligned inside the boombox speaker cones */}
        {musicPlaying && (
          <>
            <div
              className="boombox-pulse"
              style={{ left: '68.2%', top: '72.5%' }}
              aria-hidden="true"
            />
            <div
              className="boombox-pulse"
              style={{ left: '77.8%', top: '73.2%', animationDelay: '0.2s' }}
              aria-hidden="true"
            />
          </>
        )}

        {/* Realistic yellow sticky note taped to the CRT monitor bezel */}
        <div className="photo-sticky-note" aria-hidden="true">
          <span>{stickyNoteText}</span>
        </div>

        {/* Gentle ambient dust motes away from the CRT screen */}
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

        {/* Calibrated, invisible interactive hotspots */}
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

      {/* Bottom hint bar — fades out after 1 minute (and hidden on mobile) */}
      {!zooming && hintPhase !== 'gone' && (
        <div className={`room-hint-bar ${hintPhase === 'fading' ? 'hint-fading' : ''}`}>
          <span>
            Click the <strong>CRT Monitor</strong> to boot {PORTFOLIO.owner.computerName} · Explore the room for hidden collectibles &amp; secrets
          </span>
        </div>
      )}

      {/* Clean hover name label (no box) */}
      {hoveredLabel && !zooming && (
        <div className="room-tooltip" role="tooltip" style={{ left: cursorPos.x, top: cursorPos.y }}>
          {hoveredLabel}
        </div>
      )}

      {/* Boot zoom flash into CRT screen */}
      {zooming && <div className="crt-boot-flash" aria-hidden="true" />}

      {/* Poster & Collector Story Modal */}
      {activeCard && (
        <div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Story: ${activeCard.title}`}
          onClick={() => setActiveCard(null)}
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
                padding: '42px 28px',
                background: `linear-gradient(135deg, ${activeCard.palette[0]}, ${activeCard.palette[1]}, ${activeCard.palette[2]})`,
                position: 'relative',
                textAlign: 'center',
              }}
            >
              <button
                onClick={() => setActiveCard(null)}
                aria-label="Close card story"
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
              <div style={{ fontSize: 12, letterSpacing: 1.8, opacity: 0.92, marginBottom: 8 }}>
                {activeCard.subtitle}
              </div>
              <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: '#fff' }}>
                {activeCard.title}
              </h2>
            </div>
            <div style={{ padding: 24, color: '#e2e8f0', lineHeight: 1.6, fontSize: 14 }}>
              <p style={{ margin: '0 0 14px' }}>{activeCard.story}</p>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>{activeCard.badge}</div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
