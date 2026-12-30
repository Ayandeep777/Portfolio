import React from 'react';
import { Download, Github, Linkedin, Mail, MapPin, Phone, Printer } from 'lucide-react';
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
          flexWrap: 'wrap',
        }}
      >
        <span style={{ fontSize: 12, color: '#334155', fontWeight: 600 }}>
          PDF Reader — {PORTFOLIO.owner.name.replace(/\s+/g, '_')}_Resume.pdf
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <a
            href="./Ayandeep_Maji_Resume.pdf"
            download="Ayandeep_Maji_Resume.pdf"
            className="xp-btn primary"
            style={{ textDecoration: 'none' }}
          >
            <Download size={13} /> Download PDF
          </a>
          <button className="xp-btn" onClick={() => window.print()}>
            <Printer size={13} /> Print
          </button>
        </div>
      </div>

      {/* Paper Sheet */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
        <div
          className="resume-sheet"
          style={{
            maxWidth: 660,
            margin: '0 auto',
            background: '#ffffff',
            color: '#0f172a',
            padding: '28px 32px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.35)',
            borderRadius: 2,
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          {/* Header */}
          <div style={{ borderBottom: '2px solid #0f5f5a', paddingBottom: 14, marginBottom: 16 }}>
            <h1 style={{ margin: 0, fontSize: 25, fontWeight: 800, color: '#0f2942', letterSpacing: 0.4 }}>
              {PORTFOLIO.owner.name.toUpperCase()}
            </h1>
            <div style={{ color: '#0f5f5a', fontWeight: 600, fontSize: 13, marginTop: 3 }}>
              {PORTFOLIO.owner.role}
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 12,
                marginTop: 8,
                fontSize: 11.5,
                color: '#334155',
              }}
            >
              <a
                href={`mailto:${PORTFOLIO.owner.email}`}
                style={{ color: '#0f5f5a', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <Mail size={12} /> {PORTFOLIO.owner.email}
              </a>
              <a
                href={`tel:${PORTFOLIO.owner.phone.replace(/\s+/g, '')}`}
                style={{ color: '#334155', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <Phone size={12} /> {PORTFOLIO.owner.phone}
              </a>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={12} /> {PORTFOLIO.owner.location}
              </span>
              <a
                href={PORTFOLIO.owner.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#0f5f5a', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <Linkedin size={12} /> LinkedIn
              </a>
              <a
                href={PORTFOLIO.owner.github}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#334155', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <Github size={12} /> GitHub
              </a>
            </div>
          </div>

          {/* Summary */}
          <section style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 1, color: '#0f2942', borderBottom: '1px solid #0f5f5a', paddingBottom: 3, margin: '0 0 6px' }}>
              Professional Summary
            </h2>
            <p style={{ margin: 0, fontSize: 12.2, lineHeight: 1.55, color: '#334155' }}>
              {PORTFOLIO.owner.summary}
            </p>
          </section>

          {/* Experience */}
          <section style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 1, color: '#0f2942', borderBottom: '1px solid #0f5f5a', paddingBottom: 3, margin: '0 0 10px' }}>
              Professional Experience
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {PORTFOLIO.experience.map((exp) => (
                <div key={`${exp.company}-${exp.role}`}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
                    <strong style={{ fontSize: 12.8, color: '#0f5f5a' }}>
                      {exp.role} <span style={{ color: '#64748b' }}>|</span> {exp.company}
                    </strong>
                    <span style={{ fontSize: 11, color: '#475569', fontStyle: 'italic' }}>
                      {exp.period}
                    </span>
                  </div>
                  <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: 11.8, color: '#334155', lineHeight: 1.5 }}>
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Leadership & Achievements */}
          <section style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 1, color: '#0f2942', borderBottom: '1px solid #0f5f5a', paddingBottom: 3, margin: '0 0 10px' }}>
              Leadership and Achievements
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {PORTFOLIO.leadership.map((item) => (
                <div key={item.role}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
                    <strong style={{ fontSize: 12.6, color: '#0f5f5a' }}>
                      {item.role} <span style={{ color: '#64748b' }}>|</span> {item.organization}
                    </strong>
                    {item.period && (
                      <span style={{ fontSize: 11, color: '#475569', fontStyle: 'italic' }}>{item.period}</span>
                    )}
                  </div>
                  <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: 11.8, color: '#334155', lineHeight: 1.5 }}>
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {PORTFOLIO.achievements.length > 0 && (
                <div style={{ fontSize: 11.8, color: '#334155' }}>
                  <strong style={{ color: '#0f2942' }}>Achievement:</strong> {PORTFOLIO.achievements.join(' · ')}
                </div>
              )}
            </div>
          </section>

          {/* Education */}
          <section style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 1, color: '#0f2942', borderBottom: '1px solid #0f5f5a', paddingBottom: 3, margin: '0 0 8px' }}>
              Education
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {PORTFOLIO.education.map((edu) => (
                <div
                  key={`${edu.degree}-${edu.school}`}
                  style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 11.8, color: '#334155', flexWrap: 'wrap' }}
                >
                  <span>
                    <strong style={{ color: '#0f2942' }}>{edu.degree}</strong> — {edu.school}
                    {edu.note ? ` | ${edu.note}` : ''}
                  </span>
                  <span style={{ color: '#475569', whiteSpace: 'nowrap' }}>{edu.year}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 1, color: '#0f2942', borderBottom: '1px solid #0f5f5a', paddingBottom: 3, margin: '0 0 8px' }}>
              Skills
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {Object.entries(PORTFOLIO.skills).map(([group, list]) => (
                <div key={group} style={{ fontSize: 11.8, lineHeight: 1.5, color: '#334155' }}>
                  <strong style={{ color: '#0f2942' }}>{group}:</strong> {list.join(', ')}
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section style={{ marginBottom: 12 }}>
            <h2 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 1, color: '#0f2942', borderBottom: '1px solid #0f5f5a', paddingBottom: 3, margin: '0 0 6px' }}>
              Certifications
            </h2>
            <div style={{ fontSize: 11.8, lineHeight: 1.55, color: '#334155' }}>
              {PORTFOLIO.certifications.join(' • ')}
            </div>
          </section>

          {/* Interests */}
          <section>
            <h2 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 1, color: '#0f2942', borderBottom: '1px solid #0f5f5a', paddingBottom: 3, margin: '0 0 6px' }}>
              Interests
            </h2>
            <div style={{ fontSize: 11.8, color: '#334155' }}>{PORTFOLIO.interests.join(', ')}</div>
          </section>
        </div>
      </div>
    </div>
  );
};
