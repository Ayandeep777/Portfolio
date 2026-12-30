import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolioConfig';
import { GuestbookEntry } from '../../types';

const STORAGE_KEY = 'portfolio_xp_guestbook_entries';

export const GuestbookApp: React.FC = () => {
  const [entries, setEntries] = useState<GuestbookEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore corrupted storage
    }
    return PORTFOLIO.initialGuestbook;
  });

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const entry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'Visitor',
      message: message.trim(),
      timestamp: new Date().toISOString().slice(0, 10),
    };
    const next = [entry, ...entries];
    setEntries(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setName('');
    setRole('');
    setMessage('');
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 3000);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      <div
        style={{
          padding: '12px 16px',
          background: 'linear-gradient(90deg, #1d4ed8, #2563eb)',
          color: '#fff',
        }}
      >
        <h3 style={{ margin: 0, fontSize: 15 }}>Sign the Guestbook</h3>
        <div style={{ fontSize: 11.5, opacity: 0.9, marginTop: 2 }}>
          Say hello, drop feedback, or reach out directly at{' '}
          <a href={`mailto:${PORTFOLIO.owner.email}`} style={{ color: '#fef08a' }}>
            {PORTFOLIO.owner.email}
          </a>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: 6,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8 }}>
            <input
              type="text"
              placeholder="Your name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ padding: '6px 8px', fontSize: 12, border: '1px solid #94a3b8', borderRadius: 3 }}
            />
            <input
              type="text"
              placeholder="Role / Company (optional)"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ padding: '6px 8px', fontSize: 12, border: '1px solid #94a3b8', borderRadius: 3 }}
            />
          </div>
          <textarea
            rows={2}
            placeholder="Write a message in the guestbook... *"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            style={{
              padding: '6px 8px',
              fontSize: 12,
              border: '1px solid #94a3b8',
              borderRadius: 3,
              resize: 'vertical',
              fontFamily: 'inherit',
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: '#15803d', fontWeight: 600 }}>
              {sentNotice ? 'Thanks! Your note was posted locally.' : ''}
            </span>
            <button type="submit" className="xp-btn primary">
              <Send size={12} /> Post Note
            </button>
          </div>
        </form>

        {/* Entries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {entries.map((entry) => (
            <div
              key={entry.id}
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: 6,
                padding: '10px 12px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <span>
                  <strong style={{ color: '#0f172a' }}>{entry.name}</strong>{' '}
                  <span style={{ color: '#64748b' }}>· {entry.role}</span>
                </span>
                <span style={{ color: '#94a3b8', fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>
                  {entry.timestamp}
                </span>
              </div>
              <p style={{ margin: '5px 0 0', fontSize: 12.5, color: '#334155', lineHeight: 1.5 }}>
                {entry.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
