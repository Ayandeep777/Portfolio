import React, { useEffect, useState } from 'react';

interface Cell {
  mine: boolean;
  revealed: boolean;
  flagged: boolean;
  adj: number;
}

const SIZE = 9;
const MINES = 10;

const NUM_COLORS: Record<number, string> = {
  1: '#0000ff',
  2: '#008000',
  3: '#ff0000',
  4: '#000080',
  5: '#800000',
  6: '#008080',
  7: '#000000',
  8: '#808080',
};

function createBoard(): Cell[][] {
  const board: Cell[][] = Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => ({ mine: false, revealed: false, flagged: false, adj: 0 }))
  );
  let placed = 0;
  while (placed < MINES) {
    const r = Math.floor(Math.random() * SIZE);
    const c = Math.floor(Math.random() * SIZE);
    if (!board[r][c].mine) {
      board[r][c].mine = true;
      placed++;
    }
  }
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c].mine) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc].mine) count++;
        }
      }
      board[r][c].adj = count;
    }
  }
  return board;
}

export const MinesweeperApp: React.FC = () => {
  const [board, setBoard] = useState<Cell[][]>(() => createBoard());
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started || status !== 'playing') return;
    const t = window.setInterval(() => setSeconds((s) => Math.min(999, s + 1)), 1000);
    return () => window.clearInterval(t);
  }, [started, status]);

  const reset = () => {
    setBoard(createBoard());
    setStatus('playing');
    setSeconds(0);
    setStarted(false);
  };

  const reveal = (r: number, c: number) => {
    if (status !== 'playing') return;
    const copy = board.map((row) => row.map((cell) => ({ ...cell })));
    const target = copy[r][c];
    if (target.revealed || target.flagged) return;
    if (!started) setStarted(true);

    if (target.mine) {
      copy.forEach((row) => row.forEach((cell) => (cell.revealed = cell.mine ? true : cell.revealed)));
      setBoard(copy);
      setStatus('lost');
      return;
    }

    const flood = (rr: number, cc: number) => {
      if (rr < 0 || rr >= SIZE || cc < 0 || cc >= SIZE) return;
      const cell = copy[rr][cc];
      if (cell.revealed || cell.flagged || cell.mine) return;
      cell.revealed = true;
      if (cell.adj === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) flood(rr + dr, cc + dc);
        }
      }
    };
    flood(r, c);

    const safeLeft = copy.flat().filter((cell) => !cell.mine && !cell.revealed).length;
    setBoard(copy);
    if (safeLeft === 0) setStatus('won');
  };

  const toggleFlag = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (status !== 'playing') return;
    const copy = board.map((row) => row.map((cell) => ({ ...cell })));
    if (copy[r][c].revealed) return;
    copy[r][c].flagged = !copy[r][c].flagged;
    setBoard(copy);
  };

  const flagsUsed = board.flat().filter((c) => c.flagged).length;
  const face = status === 'won' ? '😎' : status === 'lost' ? '😵' : '🙂';

  return (
    <div
      style={{
        height: '100%',
        background: '#c0c0c0',
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
      }}
    >
      {/* Top Counter Bar */}
      <div
        style={{
          width: 266,
          padding: '6px 8px',
          background: '#c0c0c0',
          border: '3px inset #ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            background: '#000',
            color: '#ff2222',
            fontFamily: 'var(--font-mono)',
            fontSize: 18,
            fontWeight: 700,
            padding: '2px 6px',
            minWidth: 46,
            textAlign: 'center',
          }}
        >
          {String(Math.max(0, MINES - flagsUsed)).padStart(3, '0')}
        </div>
        <button
          onClick={reset}
          style={{
            width: 32,
            height: 32,
            fontSize: 18,
            background: '#c0c0c0',
            border: '2px outset #ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          title="Restart Game"
        >
          {face}
        </button>
        <div
          style={{
            background: '#000',
            color: '#ff2222',
            fontFamily: 'var(--font-mono)',
            fontSize: 18,
            fontWeight: 700,
            padding: '2px 6px',
            minWidth: 46,
            textAlign: 'center',
          }}
        >
          {String(seconds).padStart(3, '0')}
        </div>
      </div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${SIZE}, 28px)`,
          border: '3px inset #ffffff',
          background: '#808080',
        }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => (
            <button
              key={`${r}-${c}`}
              onClick={() => reveal(r, c)}
              onContextMenu={(e) => toggleFlag(e, r, c)}
              style={{
                width: 28,
                height: 28,
                padding: 0,
                background: cell.revealed ? (cell.mine ? '#ef4444' : '#d4d0c8') : '#c0c0c0',
                border: cell.revealed ? '1px solid #999' : '2px outset #ffffff',
                fontWeight: 800,
                fontSize: 13,
                color: cell.adj > 0 ? NUM_COLORS[cell.adj] : '#000',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {cell.revealed
                ? cell.mine
                  ? '💣'
                  : cell.adj > 0
                  ? cell.adj
                  : ''
                : cell.flagged
                ? '🚩'
                : ''}
            </button>
          ))
        )}
      </div>

      <div style={{ fontSize: 11, color: '#334155', textAlign: 'center' }}>
        {status === 'won'
          ? 'You cleared the field!'
          : status === 'lost'
          ? 'Boom! Click the face to retry.'
          : 'Left-click to reveal · Right-click to flag'}
      </div>
    </div>
  );
};
