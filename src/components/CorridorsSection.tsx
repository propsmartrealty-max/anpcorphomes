import React from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { CORRIDORS, CorridorName } from '../data/projects';

interface CorridorsSectionProps {
  onSelectCorridor: (corridor: CorridorName) => void;
}

export const CorridorsSection: React.FC<CorridorsSectionProps> = ({ onSelectCorridor }) => {
  return (
    <section
      id="corridors"
      style={{
        padding: 'clamp(4.5rem, 8vw, 7.5rem) 0',
        backgroundColor: 'var(--bg-obsidian)',
        borderBottom: '1px solid var(--accent-bronze-border)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)',
            gap: '3.5rem',
            alignItems: 'start',
          }}
          className="corridors-layout"
        >
          {/* Left Sticky Editorial Intro */}
          <div>
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.72rem',
                letterSpacing: '0.22em',
                color: 'var(--accent-bronze)',
                textTransform: 'uppercase',
                marginBottom: '0.75rem',
              }}
            >
              <Compass size={14} />
              03 · Strategic Presence
            </div>

            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                fontWeight: 500,
                lineHeight: 1.05,
                marginBottom: '1.5rem',
              }}
            >
              The Western{' '}
              <span style={{ fontStyle: 'italic', color: 'var(--accent-bronze-light)' }}>
                Golden Triangle
              </span>
            </h2>

            <p
              style={{
                color: 'var(--text-stone)',
                fontSize: '0.98rem',
                lineHeight: 1.75,
                marginBottom: '2rem',
                maxWidth: '460px',
              }}
            >
              Every ANP Corp land parcel is selected for enduring appreciation, expressway
              access, and proximity to Pune’s IT, educational, and fine-dining nerve centres.
              Select a corridor to filter the portfolio.
            </p>

            {/* Minimalist Vector Connectivity Diagram */}
            <div
              style={{
                border: '1px solid var(--accent-bronze-border)',
                backgroundColor: 'var(--bg-elevated)',
                padding: '1.5rem',
              }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: '0.68rem',
                  color: 'var(--accent-bronze)',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                Pune West Axis · Commute Matrix
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { route: 'Wakad (Bhumkar Chowk) → Hinjewadi IT Park', time: '07 MINS' },
                  { route: 'Baner (Pan Card Club Rd) → Balewadi High St.', time: '05 MINS' },
                  { route: 'Tathawade (BRTS Rd) → Mumbai–Pune E-Way', time: '05 MINS' },
                ].map((item) => (
                  <div
                    key={item.route}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingBottom: '0.6rem',
                      borderBottom: '1px solid rgba(200, 164, 107, 0.12)',
                      fontSize: '0.84rem',
                    }}
                  >
                    <span style={{ color: 'var(--text-alabaster)' }}>{item.route}</span>
                    <span className="font-mono" style={{ color: 'var(--accent-bronze-light)', fontSize: '0.75rem' }}>
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 2x2 Interactive Corridor Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '1.5rem',
            }}
            className="corridor-cards"
          >
            {CORRIDORS.map((corridor, idx) => (
              <div
                key={corridor.name}
                onClick={() => onSelectCorridor(corridor.name)}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--accent-bronze-border)',
                  padding: '2rem',
                  cursor: 'pointer',
                  transition: 'all 0.35s var(--ease-editorial)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-bronze)';
                  e.currentTarget.style.backgroundColor = '#F5EFE6';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-bronze-border)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em' }}>
                      0{idx + 1}
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.68rem',
                        color: 'var(--text-alabaster)',
                        border: '1px solid var(--accent-bronze-border)',
                        padding: '0.2rem 0.55rem',
                      }}
                    >
                      {corridor.projectCount} {corridor.projectCount === 1 ? 'Project' : 'Projects'}
                    </span>
                  </div>

                  <h3 className="font-serif" style={{ fontSize: '2rem', fontWeight: 500, marginBottom: '0.25rem' }}>
                    {corridor.name}
                  </h3>
                  <div
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--accent-bronze-light)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      marginBottom: '1rem',
                    }}
                  >
                    {corridor.subtitle}
                  </div>
                  <p style={{ color: 'var(--text-stone)', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                    {corridor.description}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(200, 164, 107, 0.14)',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-bronze)',
                  }}
                >
                  <span>View {corridor.name} Projects</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .corridors-layout { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .corridor-cards { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
