import React, { useEffect } from 'react';
import { ExternalLink, Github, Linkedin, Mail, MapPin, Monitor, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioConfig';

interface RecruiterPanelProps {
  onClose: () => void;
  onEnterDesktop: () => void;
}

export const RecruiterPanel: React.FC<RecruiterPanelProps> = ({ onClose, onEnterDesktop }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruiter-panel-title"
      onClick={onClose}
    >
      <div className="recruiter-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div
          style={{
            padding: '28px 32px',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
            color: '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-block',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1.2,
                textTransform: 'uppercase',
                background: 'rgba(56,189,248,0.2)',
                color: '#7dd3fc',
                padding: '4px 10px',
                borderRadius: 999,
                marginBottom: 10,
              }}
            >
              Quick Recruiter View · {PORTFOLIO.owner.availability}
            </div>
            <h1 id="recruiter-panel-title" style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>
              {PORTFOLIO.owner.name}
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: 15, color: '#cbd5e1' }}>
              {PORTFOLIO.owner.role}
            </p>
            <div
              style={{
                marginTop: 12,
                display: 'flex',
                gap: 14,
                fontSize: 13,
                color: '#e2e8f0',
                flexWrap: 'wrap',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={14} /> {PORTFOLIO.owner.location}
              </span>
              <a
                href={`mailto:${PORTFOLIO.owner.email}`}
                style={{ color: '#93c5fd', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Mail size={14} /> {PORTFOLIO.owner.email}
              </a>
              <a
                href={PORTFOLIO.owner.github}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#93c5fd', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href={PORTFOLIO.owner.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#93c5fd', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => {
                onClose();
                onEnterDesktop();
              }}
              style={{
                border: '1px solid rgba(255,255,255,0.28)',
                background: 'rgba(255,255,255,0.12)',
                color: '#fff',
                borderRadius: 8,
                padding: '8px 12px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              <Monitor size={14} /> Open XP Desktop
            </button>
            <button
              onClick={onClose}
              style={{
                border: 'none',
                background: 'rgba(255,255,255,0.14)',
                color: '#fff',
                borderRadius: 8,
                width: 34,
                height: 34,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Close recruiter panel"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Summary */}
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: '#334155' }}>
            {PORTFOLIO.owner.summary}
          </p>

          {/* Metrics */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: 12,
            }}
          >
            {PORTFOLIO.metrics.map((m) => (
              <div
                key={m.label}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: 10,
                  padding: '14px 16px',
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 800, color: '#1d4ed8' }}>{m.value}</div>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Featured Projects */}
          <div>
            <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700, color: '#0f172a' }}>
              Selected Projects
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: 12,
              }}
            >
              {PORTFOLIO.projects.slice(0, 4).map((p) => (
                <div
                  key={p.id}
                  style={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 10,
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: 14 }}>{p.title}</strong>
                    <span style={{ fontSize: 11, color: '#64748b' }}>{p.year}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 12.5, color: '#475569', lineHeight: 1.5 }}>
                    {p.tagline}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 'auto' }}>
                    {p.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: 11,
                          padding: '2px 7px',
                          borderRadius: 999,
                          background: '#eff6ff',
                          color: '#1d4ed8',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {(p.liveUrl || p.repoUrl) && (
                    <div style={{ display: 'flex', gap: 12, fontSize: 12, marginTop: 4 }}>
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: '#2563eb', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                        >
                          <ExternalLink size={12} /> Live
                        </a>
                      )}
                      {p.repoUrl && (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: '#334155', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                        >
                          <Github size={12} /> Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700, color: '#0f172a' }}>
              Experience
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {PORTFOLIO.experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.role}`}
                  style={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 10,
                    padding: 16,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 4,
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: 14 }}>{exp.role}</strong>
                      <span style={{ color: '#2563eb', fontWeight: 600 }}> · {exp.company}</span>
                    </div>
                    <span style={{ fontSize: 12, color: '#64748b' }}>
                      {exp.period} · {exp.location}
                    </span>
                  </div>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 12.5, color: '#475569', lineHeight: 1.55 }}>
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 700, color: '#0f172a' }}>
              Core Skills
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {Object.entries(PORTFOLIO.skills).map(([group, items]) => (
                <div
                  key={group}
                  style={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 10,
                    padding: 12,
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#1e3a8a', marginBottom: 6 }}>
                    {group}
                  </div>
                  <div style={{ fontSize: 12, color: '#475569', lineHeight: 1.5 }}>
                    {items.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
