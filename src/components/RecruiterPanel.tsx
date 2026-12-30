import React, { useEffect } from 'react';
import { Award, Download, ExternalLink, Github, Linkedin, Mail, MapPin, Monitor, Phone, X } from 'lucide-react';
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
          className="recruiter-header"
          style={{
            padding: '28px 32px',
            background: 'linear-gradient(135deg, #0f2942 0%, #0f5f5a 100%)',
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
                letterSpacing: 1.1,
                textTransform: 'uppercase',
                background: 'rgba(255,255,255,0.16)',
                color: '#ccfbf1',
                padding: '4px 10px',
                borderRadius: 999,
                marginBottom: 10,
              }}
            >
              Quick Recruiter View · {PORTFOLIO.owner.availability}
            </div>
            <h1
              id="recruiter-panel-title"
              className="recruiter-title"
              style={{ margin: 0, fontSize: 28, fontWeight: 800 }}
            >
              {PORTFOLIO.owner.name}
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: 14.5, color: '#e2e8f0' }}>
              {PORTFOLIO.owner.role}
            </p>
            <div
              style={{
                marginTop: 12,
                display: 'flex',
                gap: 14,
                fontSize: 12.8,
                color: '#f1f5f9',
                flexWrap: 'wrap',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={14} /> {PORTFOLIO.owner.location}
              </span>
              <a
                href={`mailto:${PORTFOLIO.owner.email}`}
                style={{ color: '#99f6e4', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Mail size={14} /> {PORTFOLIO.owner.email}
              </a>
              <a
                href={`tel:${PORTFOLIO.owner.phone.replace(/\s+/g, '')}`}
                style={{ color: '#f1f5f9', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Phone size={14} /> {PORTFOLIO.owner.phone}
              </a>
              <a
                href={PORTFOLIO.owner.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#99f6e4', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href={PORTFOLIO.owner.github}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#99f6e4', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Github size={14} /> GitHub
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <a
              href="./Ayandeep_Maji_Resume.pdf"
              download="Ayandeep_Maji_Resume.pdf"
              style={{
                border: '1px solid rgba(153,246,228,0.65)',
                background: '#0d9488',
                color: '#fff',
                borderRadius: 8,
                padding: '8px 12px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12.5,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <Download size={14} /> Download Resume PDF
            </a>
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

        <div
          className="recruiter-body"
          style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 24 }}
        >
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
                <div style={{ fontSize: 22, fontWeight: 800, color: '#0f5f5a' }}>{m.value}</div>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div>
            <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700, color: '#0f2942' }}>
              Professional Experience
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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
                      <strong style={{ fontSize: 14, color: '#0f2942' }}>{exp.role}</strong>
                      <span style={{ color: '#0f5f5a', fontWeight: 600 }}> · {exp.company}</span>
                    </div>
                    <span style={{ fontSize: 12, color: '#64748b' }}>{exp.period}</span>
                  </div>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 12.6, color: '#475569', lineHeight: 1.55 }}>
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership & Achievements */}
          <div>
            <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700, color: '#0f2942' }}>
              Leadership & Achievements
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {PORTFOLIO.leadership.map((item) => (
                <div
                  key={item.role}
                  style={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 10,
                    padding: 16,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
                    <div>
                      <strong style={{ fontSize: 14, color: '#0f2942' }}>{item.role}</strong>
                      <span style={{ color: '#0f5f5a', fontWeight: 600 }}> · {item.organization}</span>
                    </div>
                    {item.period && <span style={{ fontSize: 12, color: '#64748b' }}>{item.period}</span>}
                  </div>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 12.6, color: '#475569', lineHeight: 1.55 }}>
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {PORTFOLIO.achievements.length > 0 && (
                <div
                  style={{
                    background: '#f0fdfa',
                    border: '1px solid #99f6e4',
                    borderRadius: 10,
                    padding: '10px 14px',
                    fontSize: 12.8,
                    color: '#0f5f5a',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontWeight: 600,
                  }}
                >
                  <Award size={15} /> {PORTFOLIO.achievements.join(' · ')}
                </div>
              )}
            </div>
          </div>

          {/* All Public GitHub Projects */}
          <div>
            <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700, color: '#0f2942' }}>
              Public GitHub Projects ({PORTFOLIO.projects.length})
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: 12,
              }}
            >
              {PORTFOLIO.projects.map((p) => (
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
                    <strong style={{ fontSize: 14, color: '#0f2942' }}>{p.title}</strong>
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
                          background: '#f0fdfa',
                          color: '#0f5f5a',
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
                          style={{ color: '#0f5f5a', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}
                        >
                          <ExternalLink size={12} />{' '}
                          {p.liveUrl.includes('github.io') ? 'Live Site' : 'Open Link'}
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

          {/* Education & Certifications */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: 16 }}>
              <h2 style={{ margin: '0 0 10px', fontSize: 15, fontWeight: 700, color: '#0f2942' }}>
                Education
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {PORTFOLIO.education.map((edu) => (
                  <div key={`${edu.degree}-${edu.school}`} style={{ fontSize: 12.5, color: '#334155' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ color: '#0f2942' }}>{edu.degree}</strong>
                      <span style={{ fontSize: 11.5, color: '#64748b' }}>{edu.year}</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#475569' }}>
                      {edu.school}
                      {edu.note ? ` · ${edu.note}` : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: 16 }}>
              <h2 style={{ margin: '0 0 10px', fontSize: 15, fontWeight: 700, color: '#0f2942' }}>
                Certifications & Interests
              </h2>
              <ul style={{ margin: '0 0 12px', paddingLeft: 18, fontSize: 12.3, color: '#475569', lineHeight: 1.55 }}>
                {PORTFOLIO.certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div style={{ fontSize: 12, color: '#0f2942' }}>
                <strong>Interests:</strong> {PORTFOLIO.interests.join(', ')}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 700, color: '#0f2942' }}>
              Skills
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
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
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#0f5f5a', marginBottom: 6 }}>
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
