import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipBack, SkipForward, Square, Volume2 } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolioConfig';
import { synthEngine } from '../../utils/synthEngine';

function formatSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const WinampPlayer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(synthEngine.isPlaying());
  const [volume, setVolume] = useState(synthEngine.getVolume());

  const current = PORTFOLIO.playlist[trackIndex];

  useEffect(() => {
    const unsub = synthEngine.subscribe((s) => {
      setPlaying(s.playing);
      if (s.trackId) {
        const idx = PORTFOLIO.playlist.findIndex((t) => t.id === s.trackId);
        if (idx >= 0) setTrackIndex(idx);
      }
    });
    return unsub;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      ctx.fillStyle = '#07090b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const analyser = synthEngine.getAnalyser();
      const bars = 24;
      const barW = canvas.width / bars - 2;

      if (analyser && synthEngine.isPlaying()) {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);
        for (let i = 0; i < bars; i++) {
          const val = data[i % data.length] / 255;
          const h = Math.max(4, val * (canvas.height - 6));
          const grad = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - h);
          grad.addColorStop(0, '#22c55e');
          grad.addColorStop(0.65, '#facc15');
          grad.addColorStop(1, '#ef4444');
          ctx.fillStyle = grad;
          ctx.fillRect(i * (barW + 2) + 1, canvas.height - h, barW, h);
        }
      } else {
        for (let i = 0; i < bars; i++) {
          ctx.fillStyle = '#14532d';
          ctx.fillRect(i * (barW + 2) + 1, canvas.height - 5, barW, 4);
        }
      }
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  const selectTrack = (idx: number, autoPlay = true) => {
    const wrapped = (idx + PORTFOLIO.playlist.length) % PORTFOLIO.playlist.length;
    setTrackIndex(wrapped);
    if (autoPlay) synthEngine.play(PORTFOLIO.playlist[wrapped]);
  };

  return (
    <div className="winamp-shell">
      <div className="winamp-screen">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#86efac' }}>
          <span>{playing ? '▶ PLAYING' : '■ STOPPED'}</span>
          <span>{current.bpm} BPM · STEREO</span>
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#fef08a' }}>
          {current.title}
        </div>
        <div style={{ fontSize: 11, color: '#94a3b8' }}>
          {current.artist} — {current.mood}
        </div>
        <canvas
          ref={canvasRef}
          width={320}
          height={64}
          style={{ width: '100%', height: 64, border: '1px solid #1e293b', borderRadius: 2 }}
        />
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', gap: 5 }}>
          <button className="xp-btn" onClick={() => selectTrack(trackIndex - 1)} title="Previous">
            <SkipBack size={13} />
          </button>
          <button className="xp-btn primary" onClick={() => synthEngine.toggle(current)} title="Play/Pause">
            {playing ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <button className="xp-btn" onClick={() => synthEngine.pause()} title="Stop">
            <Square size={12} />
          </button>
          <button className="xp-btn" onClick={() => selectTrack(trackIndex + 1)} title="Next">
            <SkipForward size={13} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#e2e8f0' }}>
          <Volume2 size={13} />
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setVolume(v);
              synthEngine.setVolume(v);
            }}
            style={{ width: 72 }}
          />
        </div>
      </div>

      {/* Playlist */}
      <div className="winamp-playlist">
        <div style={{ fontSize: 10.5, color: '#64748b', padding: '2px 7px 6px' }}>
          PLAYLIST — LIVE WEB AUDIO SYNTH
        </div>
        {PORTFOLIO.playlist.map((track, idx) => (
          <button
            key={track.id}
            className={`winamp-track ${idx === trackIndex ? 'active' : ''}`}
            onClick={() => selectTrack(idx, true)}
          >
            <span>
              {idx + 1}. {track.title}
            </span>
            <span>{formatSec(track.durationSec)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
