import React, { useRef } from 'react';
import { Minus, Square, X } from 'lucide-react';
import { WindowState } from '../../types';

interface XpWindowProps {
  win: WindowState;
  active: boolean;
  icon: React.ReactNode;
  children: React.ReactNode;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onMove: (x: number, y: number) => void;
}

export const XpWindow: React.FC<XpWindowProps> = ({
  win,
  active,
  icon,
  children,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
}) => {
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  if (win.minimized) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    if (win.maximized) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const nextX = Math.max(0, Math.min(window.innerWidth - 160, dragRef.current.origX + dx));
    const nextY = Math.max(0, Math.min(window.innerHeight - 80, dragRef.current.origY + dy));
    onMove(nextX, nextY);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 640;
  const taskbarHeight = isMobile ? 42 : 36;

  const style: React.CSSProperties = win.maximized
    ? {
        left: 0,
        top: 0,
        width: '100%',
        height: `calc(100dvh - ${taskbarHeight}px)`,
        zIndex: win.zIndex,
        borderRadius: 0,
      }
    : {
        left: win.x,
        top: win.y,
        width: Math.min(win.width, window.innerWidth - 16),
        height: Math.min(win.height, window.innerHeight - taskbarHeight - 16),
        zIndex: win.zIndex,
      };

  return (
    <section
      className={`xp-window ${active ? '' : 'inactive'}`}
      style={style}
      role="dialog"
      aria-label={win.title}
      onMouseDown={onFocus}
    >
      <div
        className="xp-titlebar"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={onToggleMaximize}
      >
        <div className="xp-titlebar-left">
          <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>
          <span>{win.title}</span>
        </div>
        <div className="xp-window-controls">
          <button className="xp-win-btn" onClick={onMinimize} title="Minimize" aria-label="Minimize">
            <Minus size={12} strokeWidth={3} />
          </button>
          <button className="xp-win-btn" onClick={onToggleMaximize} title="Maximize" aria-label="Maximize">
            <Square size={10} strokeWidth={2.5} />
          </button>
          <button className="xp-win-btn close" onClick={onClose} title="Close" aria-label="Close">
            <X size={13} strokeWidth={3} />
          </button>
        </div>
      </div>
      <div className="xp-window-body">{children}</div>
    </section>
  );
};
