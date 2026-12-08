import React from 'react';
import { ArrowDownRight, ArrowUpRight, Compass } from 'lucide-react';
import { ONGOING_PROJECTS } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface HeroProps {
  onExplorePortfolio: () => void;
  onSelectFlagship: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplorePortfolio, onSelectFlagship }) => {
  const flagship = ONGOING_PROJECTS[0];

  const stats = [
    { value: '30+', label: 'Years of Craftsmanship' },
    { value: '12M+', label: 'Sq. Ft. Delivered' },
    { value: '14', label: 'Ongoing Landmarks' },
    { value: '15,000+', label: 'Discerning Families' },
  ];

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        paddingTop: '110px',
        paddingBottom: '3.5rem',
        overflow: 'hidden',
        borderBottom: '1px solid var(--accent-bronze-border)',
      }}
    >
      {/* Background Architectural Render with Ken Burns Drift */}
      <div
        className="ken-burns"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          opacity: 0.34,
        }}
      >
        <ProjectMedia project={flagship} />
      </div>

      {/* Multi-Layered Warm Beige Editorial Scrim */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(180deg, rgba(245,239,230,0.88) 0%, rgba(245,239,230,0.62) 42%, rgba(245,239,230,0.95) 88%, #F5EFE6 100%)',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.65fr)',
            gap: '3rem',
            alignItems: 'end',
          }}
          className="hero-grid"
        >
          {/* Left Editorial Headline */}
          <div>
            <div
              className="animate-fade-up font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                fontSize: '0.72rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--accent-bronze)',
                marginBottom: '1.5rem',
                padding: '0.45rem 0.9rem',
                border: '1px solid var(--accent-bronze-border)',
                backgroundColor: 'rgba(250, 246, 240, 0.85)',
              }}
            >
              <Compass size={13} />
              Ongoing Architectural Portfolio · Pune West
            </div>

            <h1
              className="font-serif animate-fade-up delay-1"
              style={{
                fontSize: 'clamp(3.1rem, 6.8vw, 6.2rem)',
                fontWeight: 500,
                lineHeight: 0.96,
                letterSpacing: '-0.02em',
                color: 'var(--text-alabaster)',
                marginBottom: '1.75rem',
              }}
            >
              Architecture of{' '}
              <span
                style={{
                  fontStyle: 'italic',
                  color: 'var(--accent-bronze-light)',
                  fontWeight: 400,
                }}
              >
                Enduring
              </span>{' '}
              Grace.
            </h1>

            <p
              className="animate-fade-up delay-2"
              style={{
                maxWidth: '580px',
                fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                color: 'var(--text-stone)',
                lineHeight: 1.7,
                marginBottom: '2.5rem',
              }}
            >
              From 10-acre sky sanctuaries in Baner to high-street commercial icons at Bhumkar
              Chowk, explore ANP Corp’s ongoing residential and commercial landmarks shaping
              Pune’s most coveted western corridors.
            </p>

            <div
              className="animate-fade-up delay-3"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}
            >
              <button onClick={onExplorePortfolio} className="btn-bronze">
                Explore 14 Ongoing Projects
                <ArrowDownRight size={16} />
              </button>
              <button onClick={onSelectFlagship} className="btn-outline-bronze">
                Priority Launch: ANP Wakad
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Architectural Spec Card */}
          <div
            className="animate-fade-up delay-4"
            style={{
              backgroundColor: 'rgba(250, 246, 240, 0.9)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--accent-bronze-border)',
              padding: '1.75rem',
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.2em',
                color: 'var(--accent-bronze)',
                textTransform: 'uppercase',
                marginBottom: '0.75rem',
              }}
            >
              Priority New Launch · 01 / 14
            </div>
            <div
              className="font-serif"
              style={{ fontSize: '1.85rem', fontWeight: 500, marginBottom: '0.25rem' }}
            >
              ANP New Launch — Wakad
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-stone)', marginBottom: '1.25rem' }}>
              Kasturi Chowk, Wakad · 2, 3 &amp; Select 4 BHK · EOI Open
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(200,164,107,0.16)',
              }}
            >
              <div>
                <div className="font-mono" style={{ fontSize: '1.15rem', color: 'var(--text-alabaster)' }}>
                  ~4.5 Acres
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Prime Wakad Parcel
                </div>
              </div>
              <div>
                <div className="font-mono" style={{ fontSize: '1.15rem', color: 'var(--text-alabaster)' }}>
                  ~35 Storeys
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  EOI ₹2L / ₹5L Open
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legacy Metrics Strip */}
        <div
          style={{
            marginTop: '4.5rem',
            paddingTop: '2rem',
            borderTop: '1px solid rgba(200, 164, 107, 0.18)',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '2rem',
          }}
          className="stats-grid"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div
                className="font-serif"
                style={{
                  fontSize: 'clamp(2rem, 3vw, 2.75rem)',
                  fontWeight: 500,
                  color: 'var(--accent-bronze-light)',
                  lineHeight: 1.05,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-stone)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginTop: '0.35rem',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
      `}</style>
    </section>
  );
};
