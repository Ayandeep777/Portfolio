import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, Folder, FolderOpen, Github, Sparkles } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolioConfig';
import { ProjectItem } from '../../types';

const CATEGORIES = ['All', 'AI & Analytics', 'Creative Tech', 'Web Apps', 'Tools'] as const;

export const ProjectsExplorer: React.FC = () => {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered =
    category === 'All'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) => p.category === category);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ffffff' }}>
      {/* Address Bar */}
      <div
        style={{
          padding: '6px 10px',
          background: '#ece9d8',
          borderBottom: '1px solid #aca899',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: 12,
        }}
      >
        <button
          className="xp-btn"
          onClick={() => setSelected(null)}
          disabled={!selected}
          style={{ padding: '3px 8px', opacity: selected ? 1 : 0.5 }}
        >
          <ArrowLeft size={12} /> Back
        </button>
        <span style={{ color: '#475569' }}>Address</span>
        <div
          style={{
            flex: 1,
            background: '#fff',
            border: '1px solid #7f9db9',
            padding: '3px 8px',
            fontFamily: 'var(--font-mono)',
            fontSize: 11.5,
            color: '#0f172a',
          }}
        >
          C:\Portfolio\Projects\{category}
          {selected ? `\\${selected.id}` : ''}
        </div>
      </div>

      {/* Main Split */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* Classic XP Blue Task Sidebar */}
        <div
          style={{
            width: 175,
            flexShrink: 0,
            background: 'linear-gradient(180deg, #7ba2e7 0%, #6375d6 100%)',
            padding: 10,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            overflowY: 'auto',
          }}
        >
          <div style={{ background: '#d6dff7', borderRadius: '6px 6px 2px 2px', overflow: 'hidden' }}>
            <div
              style={{
                background: 'linear-gradient(90deg, #ffffff 0%, #c6d3f7 100%)',
                padding: '6px 10px',
                fontSize: 11.5,
                fontWeight: 700,
                color: '#215dc6',
              }}
            >
              Project Folders
            </div>
            <div style={{ padding: 6, display: 'flex', flexDirection: 'column', gap: 2 }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setCategory(cat);
                    setSelected(null);
                  }}
                  style={{
                    border: 'none',
                    background: category === cat ? '#316ac5' : 'transparent',
                    color: category === cat ? '#ffffff' : '#1e3a8a',
                    borderRadius: 3,
                    padding: '5px 7px',
                    fontSize: 11.5,
                    fontWeight: category === cat ? 700 : 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  {category === cat ? <FolderOpen size={13} /> : <Folder size={13} />}
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ background: '#d6dff7', borderRadius: '6px 6px 2px 2px', padding: 10, fontSize: 11, color: '#1e3a8a', lineHeight: 1.45 }}>
            <strong>Tip:</strong> Click any project card to open its full case study, highlights, and links.
          </div>
        </div>

        {/* Right View */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
          {selected ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div
                style={{
                  borderRadius: 10,
                  padding: '22px 24px',
                  background: `linear-gradient(135deg, ${selected.accent}, #0f172a)`,
                  color: '#fff',
                }}
              >
                <div style={{ fontSize: 11, opacity: 0.85, textTransform: 'uppercase', letterSpacing: 1 }}>
                  {selected.category} · {selected.year}
                </div>
                <h2 style={{ margin: '6px 0 8px', fontSize: 22 }}>{selected.title}</h2>
                <p style={{ margin: 0, fontSize: 13.5, opacity: 0.92, lineHeight: 1.5 }}>
                  {selected.tagline}
                </p>
              </div>

              <div>
                <h3 style={{ margin: '0 0 6px', fontSize: 13.5, color: '#0f172a' }}>Overview</h3>
                <p style={{ margin: 0, fontSize: 13, color: '#334155', lineHeight: 1.6 }}>
                  {selected.description}
                </p>
              </div>

              <div>
                <h3 style={{ margin: '0 0 6px', fontSize: 13.5, color: '#0f172a' }}>Key Highlights</h3>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: '#334155', lineHeight: 1.65 }}>
                  {selected.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: 11.5,
                      padding: '3px 9px',
                      borderRadius: 999,
                      background: '#eff6ff',
                      border: '1px solid #bfdbfe',
                      color: '#1d4ed8',
                      fontWeight: 600,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 10, paddingTop: 6 }}>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="xp-btn primary"
                    style={{ textDecoration: 'none' }}
                  >
                    <ExternalLink size={13} />{' '}
                    {selected.liveUrl.includes('github.io') ? 'Open Live Site' : 'Open Public Link'}
                  </a>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="xp-btn"
                    style={{ textDecoration: 'none' }}
                  >
                    <Github size={13} /> Source Code
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: 12,
              }}
            >
              {filtered.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setSelected(project)}
                  style={{
                    textAlign: 'left',
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: 8,
                    padding: 0,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.12s ease, border-color 0.12s ease',
                  }}
                >
                  <div
                    style={{
                      height: 54,
                      background: `linear-gradient(135deg, ${project.accent}, #1e293b)`,
                      padding: '10px 12px',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span style={{ fontSize: 11, opacity: 0.9 }}>{project.category}</span>
                    {project.featured && <Sparkles size={13} color="#fde047" />}
                  </div>
                  <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: 13, color: '#0f172a' }}>{project.title}</strong>
                      <span style={{ fontSize: 10.5, color: '#64748b' }}>{project.year}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 11.5, color: '#475569', lineHeight: 1.45 }}>
                      {project.tagline}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 'auto', paddingTop: 4 }}>
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          style={{
                            fontSize: 10,
                            padding: '2px 6px',
                            borderRadius: 4,
                            background: '#e2e8f0',
                            color: '#1e293b',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div
        style={{
          padding: '4px 10px',
          background: '#ece9d8',
          borderTop: '1px solid #aca899',
          fontSize: 11,
          color: '#334155',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>{filtered.length} object(s)</span>
        <span>My Computer</span>
      </div>
    </div>
  );
};
