import React, { useEffect, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolioConfig';

const STORAGE_KEY = 'portfolio_xp_notepad_text';

const DEFAULT_TEXT = `Welcome to ${PORTFOLIO.owner.computerName}!
====================================

Thanks for stepping inside my interactive room and booting up the CRT.

Here's where you can find everything:
- My Projects  -> Case studies, tech stacks, live demos & source code
- Résumé.pdf   -> Experience, skills, education & print-to-PDF
- Winamp       -> Live Web Audio lo-fi synthesizer (zero downloads!)
- Minesweeper  -> Classic Windows XP nostalgia
- Snake.exe    -> Beat the local high score
- Guestbook    -> Leave a note or say hello

To customize this portfolio, edit one single file:
  src/data/portfolioConfig.ts

Feel free to jot down notes here — everything auto-saves in your browser.`;

export const NotepadApp: React.FC = () => {
  const [text, setText] = useState(() => localStorage.getItem(STORAGE_KEY) || DEFAULT_TEXT);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, text);
  }, [text]);

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'notes.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ffffff' }}>
      <div
        style={{
          padding: '5px 8px',
          background: '#ece9d8',
          borderBottom: '1px solid #aca899',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <span style={{ fontSize: 11.5, color: '#334155' }}>File · Auto-saved locally</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="xp-btn" onClick={() => setText(DEFAULT_TEXT)}>
            <RotateCcw size={12} /> Reset
          </button>
          <button className="xp-btn primary" onClick={handleDownload}>
            <Download size={12} /> Save .txt
          </button>
        </div>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        style={{
          flex: 1,
          width: '100%',
          border: 'none',
          outline: 'none',
          resize: 'none',
          padding: 12,
          fontFamily: 'var(--font-mono)',
          fontSize: 12.5,
          lineHeight: 1.55,
          color: '#0f172a',
          background: '#ffffff',
        }}
      />
    </div>
  );
};
