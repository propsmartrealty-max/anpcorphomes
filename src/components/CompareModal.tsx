import React from 'react';
import { ArrowUpRight, GitCompare, X } from 'lucide-react';
import { Project } from '../data/projects';

interface CompareBarProps {
  projects: Project[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onOpenCompare: () => void;
}

export const CompareBar: React.FC<CompareBarProps> = ({
  projects,
  onRemove,
  onClear,
  onOpenCompare,
}) => {
  if (projects.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1.25rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 80,
        width: 'min(92vw, 880px)',
        backgroundColor: '#1E1A15',
        color: '#FAF6F0',
        border: '1px solid var(--accent-bronze)',
        padding: '0.9rem 1.25rem',
        boxShadow: '0 18px 48px rgba(0, 0, 0, 0.35)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <span className="font-mono" style={{ fontSize: '0.7rem', color: '#DFBE89', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
          <GitCompare size={13} style={{ display: 'inline', marginRight: '6px' }} />
          Compare ({projects.length}/3):
        </span>
        {projects.map((p) => (
          <span
            key={p.id}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              backgroundColor: 'rgba(250, 246, 240, 0.1)',
              border: '1px solid rgba(200, 164, 107, 0.4)',
              padding: '0.3rem 0.65rem',
              fontSize: '0.76rem',
            }}
          >
            {p.name}
            <button
              onClick={() => onRemove(p.id)}
              aria-label={`Remove ${p.name}`}
              style={{
                background: 'none',
                border: 'none',
                color: '#DFBE89',
                cursor: 'pointer',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <X size={13} />
            </button>
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button
          onClick={onClear}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#A39A8E',
            fontSize: '0.72rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            cursor: 'pointer',
          }}
        >
          Clear
        </button>
        <button
          onClick={onOpenCompare}
          disabled={projects.length < 2}
          className="btn-bronze"
          style={{
            padding: '0.55rem 1.15rem',
            fontSize: '0.72rem',
            opacity: projects.length < 2 ? 0.5 : 1,
            cursor: projects.length < 2 ? 'not-allowed' : 'pointer',
          }}
        >
          Compare Now
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
};

interface CompareModalProps {
  projects: Project[];
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  projects,
  isOpen,
  onClose,
  onSelectProject,
}) => {
  if (!isOpen || projects.length < 2) return null;

  const rows: { label: string; getValue: (p: Project) => string }[] = [
    { label: 'Corridor & Address', getValue: (p) => `${p.corridor} · ${p.location}` },
    { label: 'Category', getValue: (p) => p.category },
    { label: 'Configurations', getValue: (p) => p.configSummary },
    { label: 'Carpet Area Range', getValue: (p) => p.carpetAreaRange },
    { label: 'Master Scale', getValue: (p) => `${p.scale} (${p.elevation})` },
    { label: 'Possession', getValue: (p) => p.possession },
    { label: 'MahaRERA ID', getValue: (p) => p.reraNumber },
    { label: 'Signature Highlight', getValue: (p) => p.highlights[0] || p.tagline },
  ];

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        backgroundColor: 'rgba(30, 26, 21, 0.7)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(0.75rem, 3vw, 2rem)',
      }}
    >
      <div
        className="modal-animate-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '1040px',
          maxHeight: '88vh',
          overflow: 'auto',
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--accent-bronze)',
          padding: 'clamp(1.25rem, 3vw, 2.25rem)',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-bronze)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
              Side-by-Side Architectural Comparison
            </div>
            <h3 className="font-serif" style={{ fontSize: '2rem', fontWeight: 500 }}>
              Compare Selected Landmarks
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Compare Modal"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--accent-bronze-border)',
              color: 'var(--text-alabaster)',
              width: '38px',
              height: '38px',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '640px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--accent-bronze-border)' }}>
                <th style={{ textAlign: 'left', padding: '0.85rem', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>
                  Specification
                </th>
                {projects.map((p) => (
                  <th key={p.id} style={{ textAlign: 'left', padding: '0.85rem' }}>
                    <div className="font-serif" style={{ fontSize: '1.45rem', fontWeight: 600 }}>{p.name}</div>
                    <button
                      onClick={() => {
                        onClose();
                        onSelectProject(p);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        marginTop: '0.25rem',
                        color: 'var(--accent-bronze)',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                      }}
                    >
                      Open Dossier ↗
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} style={{ borderBottom: '1px solid rgba(154, 112, 54, 0.14)' }}>
                  <td className="font-mono" style={{ padding: '0.85rem', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {row.label}
                  </td>
                  {projects.map((p) => (
                    <td key={p.id} style={{ padding: '0.85rem', fontSize: '0.86rem', color: 'var(--text-alabaster)', lineHeight: 1.5 }}>
                      {row.getValue(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
