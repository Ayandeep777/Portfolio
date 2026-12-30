import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, RotateCcw, RotateCw } from 'lucide-react';

const COLS = 10;
const ROWS = 18;
const HIGH_SCORE_KEY = 'portfolio_xp_tetris_highscore';

type Shape = number[][];
type PieceDef = { color: string; shape: Shape };

const PIECES: PieceDef[] = [
  { color: '#22d3ee', shape: [[1, 1, 1, 1]] }, // I
  { color: '#facc15', shape: [[1, 1], [1, 1]] }, // O
  { color: '#a855f7', shape: [[0, 1, 0], [1, 1, 1]] }, // T
  { color: '#22c55e', shape: [[0, 1, 1], [1, 1, 0]] }, // S
  { color: '#ef4444', shape: [[1, 1, 0], [0, 1, 1]] }, // Z
  { color: '#3b82f6', shape: [[1, 0, 0], [1, 1, 1]] }, // J
  { color: '#f97316', shape: [[0, 0, 1], [1, 1, 1]] }, // L
];

type ActivePiece = {
  x: number;
  y: number;
  color: string;
  shape: Shape;
};

function createEmptyBoard(): (string | null)[][] {
  return Array.from({ length: ROWS }, () => Array<string | null>(COLS).fill(null));
}

function randomPieceDef(): PieceDef {
  return PIECES[Math.floor(Math.random() * PIECES.length)];
}

function spawnPiece(def: PieceDef): ActivePiece {
  return {
    x: Math.floor((COLS - def.shape[0].length) / 2),
    y: 0,
    color: def.color,
    shape: def.shape.map((row) => [...row]),
  };
}

function rotateMatrix(matrix: Shape): Shape {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const rotated: Shape = Array.from({ length: cols }, () => Array(rows).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      rotated[c][rows - 1 - r] = matrix[r][c];
    }
  }
  return rotated;
}

function collides(board: (string | null)[][], piece: ActivePiece, dx = 0, dy = 0, testShape = piece.shape): boolean {
  for (let r = 0; r < testShape.length; r++) {
    for (let c = 0; c < testShape[r].length; c++) {
      if (!testShape[r][c]) continue;
      const nx = piece.x + c + dx;
      const ny = piece.y + r + dy;
      if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
      if (ny >= 0 && board[ny][nx]) return true;
    }
  }
  return false;
}

export const TetrisApp: React.FC = () => {
  const [board, setBoard] = useState<(string | null)[][]>(() => createEmptyBoard());
  const [piece, setPiece] = useState<ActivePiece>(() => spawnPiece(randomPieceDef()));
  const [nextDef, setNextDef] = useState<PieceDef>(() => randomPieceDef());
  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [highScore, setHighScore] = useState(() => Number(localStorage.getItem(HIGH_SCORE_KEY) || 0));
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const boardRef = useRef(board);
  const pieceRef = useRef(piece);
  const nextRef = useRef(nextDef);
  boardRef.current = board;
  pieceRef.current = piece;
  nextRef.current = nextDef;

  const level = Math.floor(lines / 8) + 1;
  const dropMs = Math.max(130, 620 - (level - 1) * 55);

  const lockAndSpawn = useCallback(() => {
    const curBoard = boardRef.current;
    const curPiece = pieceRef.current;
    const merged = curBoard.map((row) => [...row]);

    for (let r = 0; r < curPiece.shape.length; r++) {
      for (let c = 0; c < curPiece.shape[r].length; c++) {
        if (!curPiece.shape[r][c]) continue;
        const ny = curPiece.y + r;
        const nx = curPiece.x + c;
        if (ny >= 0 && ny < ROWS && nx >= 0 && nx < COLS) {
          merged[ny][nx] = curPiece.color;
        }
      }
    }

    const remaining = merged.filter((row) => row.some((cell) => cell === null));
    const cleared = ROWS - remaining.length;
    while (remaining.length < ROWS) {
      remaining.unshift(Array<string | null>(COLS).fill(null));
    }

    if (cleared > 0) {
      const pts = [0, 100, 300, 500, 800][cleared] || cleared * 250;
      setLines((l) => l + cleared);
      setScore((s) => {
        const ns = s + pts;
        setHighScore((hs) => {
          if (ns > hs) {
            localStorage.setItem(HIGH_SCORE_KEY, String(ns));
            return ns;
          }
          return hs;
        });
        return ns;
      });
    }

    const upcoming = spawnPiece(nextRef.current);
    const afterNext = randomPieceDef();
    setBoard(remaining);
    setNextDef(afterNext);

    if (collides(remaining, upcoming)) {
      setGameOver(true);
      setRunning(false);
    } else {
      setPiece(upcoming);
    }
  }, []);

  const move = useCallback(
    (dx: number, dy: number) => {
      if (!running || gameOver) return;
      const cur = pieceRef.current;
      if (!collides(boardRef.current, cur, dx, dy)) {
        setPiece({ ...cur, x: cur.x + dx, y: cur.y + dy });
      } else if (dy > 0) {
        lockAndSpawn();
      }
    },
    [running, gameOver, lockAndSpawn]
  );

  const rotate = useCallback(() => {
    if (!running || gameOver) return;
    const cur = pieceRef.current;
    const rot = rotateMatrix(cur.shape);
    if (!collides(boardRef.current, cur, 0, 0, rot)) {
      setPiece({ ...cur, shape: rot });
    } else if (!collides(boardRef.current, cur, -1, 0, rot)) {
      setPiece({ ...cur, x: cur.x - 1, shape: rot });
    } else if (!collides(boardRef.current, cur, 1, 0, rot)) {
      setPiece({ ...cur, x: cur.x + 1, shape: rot });
    }
  }, [running, gameOver]);

  const hardDrop = useCallback(() => {
    if (!running || gameOver) return;
    const cur = pieceRef.current;
    let dy = 0;
    while (!collides(boardRef.current, cur, 0, dy + 1)) {
      dy++;
    }
    const dropped = { ...cur, y: cur.y + dy };
    pieceRef.current = dropped;
    setPiece(dropped);
    lockAndSpawn();
  }, [running, gameOver, lockAndSpawn]);

  const startGame = () => {
    setBoard(createEmptyBoard());
    setPiece(spawnPiece(randomPieceDef()));
    setNextDef(randomPieceDef());
    setScore(0);
    setLines(0);
    setGameOver(false);
    setRunning(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!running || gameOver) return;
      if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowLeft' || e.key === 'a') move(-1, 0);
      if (e.key === 'ArrowRight' || e.key === 'd') move(1, 0);
      if (e.key === 'ArrowDown' || e.key === 's') move(0, 1);
      if (e.key === 'ArrowUp' || e.key === 'w') rotate();
      if (e.key === ' ') hardDrop();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running, gameOver, move, rotate, hardDrop]);

  useEffect(() => {
    if (!running || gameOver) return;
    const timer = window.setInterval(() => move(0, 1), dropMs);
    return () => window.clearInterval(timer);
  }, [running, gameOver, dropMs, move]);

  const renderGrid = () => {
    const display = board.map((row) => [...row]);
    if (running || gameOver) {
      for (let r = 0; r < piece.shape.length; r++) {
        for (let c = 0; c < piece.shape[r].length; c++) {
          if (!piece.shape[r][c]) continue;
          const ny = piece.y + r;
          const nx = piece.x + c;
          if (ny >= 0 && ny < ROWS && nx >= 0 && nx < COLS) {
            display[ny][nx] = piece.color;
          }
        }
      }
    }
    return display;
  };

  const cellPx = 19;

  return (
    <div
      style={{
        height: '100%',
        background: '#0f172a',
        color: '#f8fafc',
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        fontFamily: 'var(--font-mono)',
      }}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        {/* Main Board */}
        <div
          style={{
            position: 'relative',
            width: COLS * cellPx,
            height: ROWS * cellPx,
            display: 'grid',
            gridTemplateColumns: `repeat(${COLS}, ${cellPx}px)`,
            gridTemplateRows: `repeat(${ROWS}, ${cellPx}px)`,
            background: '#020617',
            border: '2px solid #38bdf8',
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.75)',
          }}
        >
          {renderGrid().map((row, r) =>
            row.map((cell, c) => (
              <div
                key={`${r}-${c}`}
                style={{
                  width: cellPx,
                  height: cellPx,
                  background: cell || 'transparent',
                  border: cell ? '1px solid rgba(255,255,255,0.35)' : '1px solid rgba(30,41,59,0.55)',
                  boxShadow: cell ? 'inset -2px -2px 0 rgba(0,0,0,0.28)' : 'none',
                }}
              />
            ))
          )}

          {(!running || gameOver) && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(2, 6, 23, 0.84)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                textAlign: 'center',
                padding: 10,
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: gameOver ? '#fca5a5' : '#38bdf8' }}>
                {gameOver ? 'GAME OVER' : 'TETRIS.EXE'}
              </div>
              <button className="xp-btn primary" onClick={startGame}>
                <RotateCcw size={13} /> {gameOver ? 'Play Again' : 'Start Game'}
              </button>
            </div>
          )}
        </div>

        {/* Sidebar Stats & Next Piece */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 92, fontSize: 11 }}>
          <div style={{ background: '#1e293b', border: '1px solid #334155', padding: 7, borderRadius: 4 }}>
            <div style={{ color: '#94a3b8', fontSize: 10 }}>SCORE</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fef08a' }}>{score}</div>
          </div>
          <div style={{ background: '#1e293b', border: '1px solid #334155', padding: 7, borderRadius: 4 }}>
            <div style={{ color: '#94a3b8', fontSize: 10 }}>BEST</div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{highScore}</div>
          </div>
          <div style={{ background: '#1e293b', border: '1px solid #334155', padding: 7, borderRadius: 4 }}>
            <div style={{ color: '#94a3b8', fontSize: 10 }}>LINES / LVL</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#4ade80' }}>
              {lines} / {level}
            </div>
          </div>
          <div style={{ background: '#1e293b', border: '1px solid #334155', padding: 7, borderRadius: 4 }}>
            <div style={{ color: '#94a3b8', fontSize: 10, marginBottom: 4 }}>NEXT</div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${nextDef.shape[0].length}, 12px)`,
                gap: 1,
                justifyContent: 'center',
              }}
            >
              {nextDef.shape.map((row, r) =>
                row.map((val, c) => (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      width: 12,
                      height: 12,
                      background: val ? nextDef.color : 'transparent',
                      border: val ? '1px solid rgba(255,255,255,0.3)' : 'none',
                    }}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Touch & Mouse Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="xp-btn" onClick={() => move(-1, 0)} aria-label="Move left">
          <ArrowLeft size={14} />
        </button>
        <button className="xp-btn" onClick={() => move(0, 1)} aria-label="Move down">
          <ArrowDown size={14} />
        </button>
        <button className="xp-btn" onClick={() => move(1, 0)} aria-label="Move right">
          <ArrowRight size={14} />
        </button>
        <button className="xp-btn" onClick={rotate} aria-label="Rotate piece">
          <RotateCw size={14} />
        </button>
        <button className="xp-btn primary" onClick={hardDrop} aria-label="Drop piece">
          DROP
        </button>
      </div>
    </div>
  );
};
