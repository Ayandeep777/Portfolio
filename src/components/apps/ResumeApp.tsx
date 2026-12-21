import React from 'react';
import { Github, Linkedin, Mail, MapPin, Printer } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolioConfig';

export const ResumeApp: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#808080' }}>
      {/* Toolbar */}
      <div
        style={{
          padding: '6px 10px',
          background: '#ece9d8',
          borderBottom: '1px solid #aca899',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <span style={{ fontSize: 12, color: '#334155', fontWeight: 600 }}>
          Adobe-Style Reader — {PORTFOLIO.owner.name}_Resume.pdf
        </span>
        <button className="xp-btn" onClick={() => window.print()}>
          <Printer size={13} /> Print / Save PDF
        </button>
      </div>

      {/* Paper Sheet */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
        <div
          style={{
            maxWidth: 640,
            margin: '0 auto',
            background: '#ffffff',
            color: '#0f172a',
            padding: '28px 32px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.35)',
            borderRadius: 2,
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          <div style={{ borderBottom: '2px solid #1d4ed8', paddingBottom: 14, marginBottom: 18 }}>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>{PORTFOLIO.owner.name}</h1>
            <div style={{ color: '#1d4ed8', fontWeight: 600, fontSize: 13.5, marginTop: 3 }}>
              {PORTFOLIO.owner.role}
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 12,
                marginTop: 8,
                fontSize: 11.5,
                color: '#475569',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={12} /> {PORTFOLIO.owner.location}
              </span>
              <a
                href={`mailto:${PORTFOLIO.owner.email}`}
                style={{ color: '#2563eb', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <Mail size={12} /> {PORTFOLIO.owner.email}
              </a>
              <a
                href={PORTFOLIO.owner.github}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#334155', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <Github size={12} /> GitHub
              </a>
              <a
                href={PORTFOLIO.owner.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#334155', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <Linkedin size={12} /> LinkedIn
              </a>
            </div>
          </div>

          <section style={{ marginBottom: 18 }}>
            <h2 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: '#1e3a8a', margin: '0 0 6px' }}>
              Summary
            </h2>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: '#334155' }}>
              {PORTFOLIO.owner.summary}
            </p>
          </section>

          <section style={{ marginBottom: 18 }}>
            <h2 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: '#1e3a8a', margin: '0 0 10px' }}>
              Experience
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {PORTFOLIO.experience.map((exp) => (
                <div key={`${exp.company}-${exp.role}`}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
                    <strong style={{ fontSize: 13 }}>
                      {exp.role} · <span style={{ color: '#2563eb' }}>{exp.company}</span>
                    </strong>
                    <span style={{ fontSize: 11.5, color: '#64748b' }}>
                      {exp.period} ({exp.location})
                    </span>
                  </div>
                  <ul style={{ margin: '5px 0 0', paddingLeft: 18, fontSize: 12, color: '#334155', lineHeight: 1.55 }}>
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: 18 }}>
            <h2 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: '#1e3a8a', margin: '0 0 8px' }}>
              Skills
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
              {Object.entries(PORTFOLIO.skills).map(([group, list]) => (
                <div key={group} style={{ fontSize: 12, lineHeight: 1.5, color: '#334155' }}>
                  <strong style={{ color: '#0f172a' }}>{group}:</strong> {list.join(', ')}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: '#1e3a8a', margin: '0 0 6px' }}>
              Education
            </h2>
            {PORTFOLIO.education.map((edu) => (
              <div key={edu.school} style={{ fontSize: 12.5, color: '#334155' }}>
                <strong>{edu.degree}</strong> — {edu.school} ({edu.year})
                <div style={{ fontSize: 11.5, color: '#64748b' }}>{edu.note}</div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};
