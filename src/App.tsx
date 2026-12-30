import React, { useCallback, useEffect, useState } from 'react';
import { RoomScene } from './components/RoomScene';
import { XpDesktop } from './components/xp/XpDesktop';
import { RecruiterPanel } from './components/RecruiterPanel';
import { PORTFOLIO } from './data/portfolioConfig';
import { AppId } from './types';
import { synthEngine } from './utils/synthEngine';

const SECRETS_STORAGE_KEY = 'portfolio_xp_secrets';

function parseCompanyFromPath(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/\/hi\/([^/]+)/i);
  if (!match) return null;
  return decodeURIComponent(match[1]).replace(/[-_]+/g, ' ').trim();
}

export default function App() {
  const [view, setView] = useState<'room' | 'desktop'>('room');
  const [initialApp, setInitialApp] = useState<AppId>('projects');
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [companyName] = useState<string | null>(() => parseCompanyFromPath());
  const validSecretSet = new Set<string>(PORTFOLIO.secretIds);
  const [secretsFound, setSecretsFound] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SECRETS_STORAGE_KEY);
      if (!saved) return [];
      const parsed: unknown = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      const cleaned = parsed.filter((id): id is string => typeof id === 'string' && validSecretSet.has(id));
      localStorage.setItem(SECRETS_STORAGE_KEY, JSON.stringify(cleaned));
      return cleaned;
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.title = `${PORTFOLIO.owner.name} — ${PORTFOLIO.owner.computerName}`;
  }, []);

  const handleDiscoverSecret = useCallback((secretId: string, label: string) => {
    setSecretsFound((prev) => {
      if (prev.includes(secretId)) return prev;
      const next = [...prev, secretId];
      localStorage.setItem(SECRETS_STORAGE_KEY, JSON.stringify(next));
      synthEngine.playChime('secret');
      setToast(`Secret ${next.length}/${PORTFOLIO.secretsTotal}: ${label}`);
      window.setTimeout(() => setToast(null), 3000);
      return next;
    });
  }, []);

  const enterDesktop = useCallback((app: AppId = 'projects') => {
    setInitialApp(app);
    setView('desktop');
  }, []);

  return (
    <>
      {view === 'room' ? (
        <RoomScene
          companyName={companyName}
          secretsFound={secretsFound}
          onDiscoverSecret={handleDiscoverSecret}
          onEnterDesktop={() => enterDesktop('projects')}
          onOpenRecruiter={() => setRecruiterOpen(true)}
          onOpenResumeFromRoom={() => enterDesktop('resume')}
        />
      ) : (
        <XpDesktop
          initialApp={initialApp}
          onBackToRoom={() => setView('room')}
          onOpenRecruiter={() => setRecruiterOpen(true)}
        />
      )}

      {recruiterOpen && (
        <RecruiterPanel
          onClose={() => setRecruiterOpen(false)}
          onEnterDesktop={() => enterDesktop('projects')}
        />
      )}

      {toast && (
        <div className="secret-toast" role="status" aria-live="polite">
          ✨ {toast}
        </div>
      )}
    </>
  );
}
