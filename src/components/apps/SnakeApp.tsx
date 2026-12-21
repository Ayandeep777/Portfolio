import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';

const GRID = 16;
const CELL = 18;

type Pt = { x: number; y: number };

const HIGH_SCORE_KEY = 'portfolio_xp_snake_highscore';

export const SnakeApp: React.FC = () => {
  const [snake, setSnake] = useState<Pt[]>([
    { x: 8, y: 8 },
    { x: 7, y: 8 },
    { x: 6, y: 8 },
  ]);
  const [food, setFood] = useState<Pt>({ x: 12, y: 8 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => Number(localStorage.getItem(HIGH_SCORE_KEY) || 0));
  const [gameOver, setGameOver] = useState(false);
  const [running, setRunning] = useState(false);
  const dirRef = useRef<Pt>({ x: 1, y: 0 });

  const setDirection = (dx: number, dy: number) => {
    const cur = dirRef.current;
    if (cur.x === -dx && cur.y === -dy) return;
    dirRef.current = { x: dx, y: dy };
    if (!running && !gameOver) setRunning(true);
  };

  const reset = () => {
    setSnake([
      { x: 8, y: 8 },
      { x: 7, y: 8 },
      { x: 6, y: 8 },
    ]);
    dirRef.current = { x: 1, y: 0 };
    setFood({ x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) });
    setScore(0);
    setGameOver(false);
    setRunning(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w') setDirection(0, -1);
      if (e.key === 'ArrowDown' || e.key === 's') setDirection(0, 1);
      if (e.key === 'ArrowLeft' || e.key === 'a') setDirection(-1, 0);
      if (e.key === 'ArrowRight' || e.key === 'd') setDirection(1, 0);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running, gameOver]);

  useEffect(() => {
    if (!running || gameOver) return;
    const interval = window.setInterval(() => {
      setSnake((prev) => {
        const head = prev[0];
        const next = { x: head.x + dirRef.current.x, y: head.y + dirRef.current.y };
        if (
          next.x < 0 ||
          next.x >= GRID ||
          next.y < 0 ||
          next.y >= GRID ||
          prev.some((p) => p.x === next.x && p.y === next.y)
        ) {
          setGameOver(true);
          setRunning(false);
          return prev;
        }
        const grown = [next, ...prev];
        if (next.x === food.x && next.y === food.y) {
          setScore((s) => {
            const ns = s + 10;
            if (ns > highScore) {
              setHighScore(ns);
              localStorage.setItem(HIGH_SCORE_KEY, String(ns));
            }
            return ns;
          });
          setFood({
            x: Math.floor(Math.random() * GRID),
            y: Math.floor(Math.random() * GRID),
          });
          return grown;
        }
        grown.pop();
        return grown;
      });
    }, 135);
    return () => window.clearInterval(interval);
  }, [running, gameOver, food, highScore]);

  return (
    <div
      style={{
        height: '100%',
        background: '#0f172a',
        color: '#e2e8f0',
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        fontFamily: 'var(--font-mono)',
      }}
    >
      <div
        style={{
          width: GRID * CELL,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12,
        }}
      >
        <span>SCORE: {score}</span>
        <span style={{ color: '#fde047' }}>BEST: {highScore}</span>
      </div>

      <div
        style={{
          width: GRID * CELL,
          height: GRID * CELL,
          background: '#052e16',
          border: '3px solid #22c55e',
          position: 'relative',
          boxShadow: 'inset 0 0 24px rgba(0,0,0,0.6)',
        }}
      >
        {/* Food */}
        <div
          style={{
            position: 'absolute',
            left: food.x * CELL + 2,
            top: food.y * CELL + 2,
            width: CELL - 4,
            height: CELL - 4,
            borderRadius: '50%',
            background: '#ef4444',
            boxShadow: '0 0 8px #ef4444',
          }}
        />
        {/* Snake */}
        {snake.map((seg, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: seg.x * CELL + 1,
              top: seg.y * CELL + 1,
              width: CELL - 2,
              height: CELL - 2,
              borderRadius: 3,
              background: i === 0 ? '#a3e635' : '#22c55e',
            }}
          />
        ))}
        {(!running || gameOver) && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(5, 46, 22, 0.8)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 700, color: gameOver ? '#fca5a5' : '#fef08a' }}>
              {gameOver ? 'GAME OVER' : 'SNAKE.EXE'}
            </div>
            <button className="xp-btn primary" onClick={reset}>
              <RotateCcw size={13} /> {gameOver ? 'Play Again' : 'Start Game'}
            </button>
          </div>
        )}
      </div>

      {/* Compact D-Pad */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button className="xp-btn" onClick={() => setDirection(-1, 0)} aria-label="Left">
          <ArrowLeft size={13} />
        </button>
        <button className="xp-btn" onClick={() => setDirection(0, -1)} aria-label="Up">
          <ArrowUp size={13} />
        </button>
        <button className="xp-btn" onClick={() => setDirection(0, 1)} aria-label="Down">
          <ArrowDown size={13} />
        </button>
        <button className="xp-btn" onClick={() => setDirection(1, 0)} aria-label="Right">
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
};
