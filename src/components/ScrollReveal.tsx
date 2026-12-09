import React, { useEffect, useRef, useState } from 'react';
import { ONGOING_PROJECTS } from '../data/projects';

export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
};

export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        zIndex: 90,
        backgroundColor: 'rgba(154, 112, 54, 0.12)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #9A7036, #C8A46B, #7C5624)',
          transition: 'width 0.12s linear',
        }}
      />
    </div>
  );
};

export const ArchitecturalMarquee: React.FC = () => {
  const items = ONGOING_PROJECTS.map((p) => `${p.name.toUpperCase()} · ${p.corridor.toUpperCase()}`);

  return (
    <div
      style={{
        overflow: 'hidden',
        borderBottom: '1px solid var(--accent-bronze-border)',
        backgroundColor: 'var(--bg-elevated)',
        padding: '0.85rem 0',
      }}
    >
      <div className="marquee-track">
        {[...items, ...items].map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="font-mono"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-bronze-light)',
              paddingRight: '2.5rem',
              whiteSpace: 'nowrap',
            }}
          >
            {label} <span style={{ color: 'var(--accent-bronze)', marginLeft: '2.5rem' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export const SectionDivider: React.FC = () => (
  <div
    aria-hidden="true"
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      padding: '0 2rem',
      backgroundColor: 'var(--bg-obsidian)',
      position: 'relative',
      height: '1px',
    }}
  >
    <span
      style={{
        width: '10px',
        height: '10px',
        backgroundColor: 'var(--bg-obsidian)',
        border: '1px solid var(--accent-bronze)',
        transform: 'rotate(45deg)',
        zIndex: 2,
      }}
    />
  </div>
);
