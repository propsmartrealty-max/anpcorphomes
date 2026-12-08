import React, { useState } from 'react';
import { ArrowUpRight, Check, Layers, Sparkles, TreePine } from 'lucide-react';
import { ONGOING_PROJECTS, Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface FlagshipSpotlightProps {
  onSelectProject: (project: Project) => void;
}

export const FlagshipSpotlight: React.FC<FlagshipSpotlightProps> = ({ onSelectProject }) => {
  const flagship = ONGOING_PROJECTS[0];
  const [activeTab, setActiveTab] = useState<'architecture' | 'clubhouse' | 'residences'>('architecture');

  const pillars = {
    architecture: {
      icon: Layers,
      eyebrow: 'Structural Mastery · G + 33 Storeys',
      title: 'Sculpted for Light, Breeze & Quietude',
      body: 'Conceived across an expansive 10+ acre estate off Pan Card Club Road, ANP Privado dedicates 80% of its footprint to vehicle-free botanical gardens, water courts, and shaded promenades.',
      points: [
        'Low-density tower placement for unobstructed Sahyadri views',
        'Double-glazed acoustic facades & champagne bronze vertical fins',
        'Zero surface vehicular traffic across the central podium',
      ],
    },
    clubhouse: {
      icon: Sparkles,
      eyebrow: '50,000+ Sq. Ft. Private Sanctuary',
      title: 'A Resort-Grade Private Members’ Club',
      body: 'Over 60 curated lifestyle amenities span an architectural clubhouse — from temperature-controlled infinity pools and Ayurveda hydrotherapy suites to private cinema salons.',
      points: [
        'Temperature-controlled infinity pool & sunken lounge',
        'Executive co-working atelier & private boardrooms',
        'Championship squash, tennis & holistic wellness spa',
      ],
    },
    residences: {
      icon: TreePine,
      eyebrow: '3, 4 & 5 BHK Sky Residences',
      title: 'Expansive Volumes & Private Decks',
      body: 'Every residence features private elevator foyers, grand living-dining spines, and deep wrap-around decks designed for effortless entertaining and multi-generational privacy.',
      points: [
        '3 BHK Sovereign, 4 BHK Imperial & 5 BHK Duplex Penthouses',
        'Imported marble flooring & bespoke modular kitchen zones',
        'Smart home automation & multi-tier biometric security',
      ],
    },
  };

  const current = pillars[activeTab];
  const Icon = current.icon;

  return (
    <section
      id="spotlight"
      style={{
        padding: 'clamp(4.5rem, 8vw, 7.5rem) 0',
        borderBottom: '1px solid var(--accent-bronze-border)',
        backgroundColor: 'var(--bg-obsidian)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.5rem',
            marginBottom: '3.5rem',
          }}
        >
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.22em',
                color: 'var(--accent-bronze)',
                textTransform: 'uppercase',
                marginBottom: '0.75rem',
              }}
            >
              01 · Flagship Spotlight
            </div>
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)',
                fontWeight: 500,
                lineHeight: 1.05,
              }}
            >
              ANP Privado,{' '}
              <span style={{ fontStyle: 'italic', color: 'var(--accent-bronze-light)' }}>
                Baner
              </span>
            </h2>
          </div>

          <button
            onClick={() => onSelectProject(flagship)}
            className="btn-outline-bronze"
          >
            Open Full Dossier
            <ArrowUpRight size={15} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)',
            gap: '3.5rem',
            alignItems: 'center',
          }}
          className="spotlight-grid"
        >
          {/* Left Architectural Frame */}
          <div
            style={{
              position: 'relative',
              border: '1px solid var(--accent-bronze-border)',
              backgroundColor: 'var(--bg-card)',
              overflow: 'hidden',
              aspectRatio: '16 / 11',
            }}
          >
            <ProjectMedia project={flagship} />
            <div
              style={{
                position: 'absolute',
                bottom: '1.25rem',
                left: '1.25rem',
                right: '1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.9rem 1.2rem',
                backgroundColor: 'rgba(250, 246, 240, 0.92)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--accent-bronze-border)',
              }}
            >
              <div>
                <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em' }}>
                  PAN CARD CLUB ROAD · BANER
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                  10+ Acres · 80% Open Space · 60+ Amenities
                </div>
              </div>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  color: '#FAF6F0',
                  backgroundColor: 'var(--accent-bronze)',
                  padding: '0.3rem 0.65rem',
                  fontWeight: 600,
                }}
              >
                G+33
              </span>
            </div>
          </div>

          {/* Right Interactive Pillar Tabs */}
          <div>
            <div
              style={{
                display: 'flex',
                gap: '0.5rem',
                borderBottom: '1px solid rgba(200, 164, 107, 0.18)',
                marginBottom: '2rem',
                flexWrap: 'wrap',
              }}
            >
              {(
                [
                  { id: 'architecture', label: 'Architecture' },
                  { id: 'clubhouse', label: '50k Sq.Ft. Club' },
                  { id: 'residences', label: 'Residences' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      borderBottom: active ? '2px solid var(--accent-bronze)' : '2px solid transparent',
                      color: active ? 'var(--accent-bronze-light)' : 'var(--text-stone)',
                      padding: '0.75rem 1.1rem',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.72rem',
                color: 'var(--accent-bronze)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '0.85rem',
              }}
            >
              <Icon size={14} />
              {current.eyebrow}
            </div>

            <h3
              className="font-serif"
              style={{
                fontSize: 'clamp(1.8rem, 2.6vw, 2.35rem)',
                fontWeight: 500,
                lineHeight: 1.15,
                marginBottom: '1rem',
              }}
            >
              {current.title}
            </h3>

            <p
              style={{
                color: 'var(--text-stone)',
                fontSize: '0.98rem',
                lineHeight: 1.75,
                marginBottom: '1.75rem',
              }}
            >
              {current.body}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
              {current.points.map((pt) => (
                <div key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      border: '1px solid var(--accent-bronze-border)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                      marginTop: '2px',
                      color: 'var(--accent-bronze)',
                    }}
                  >
                    <Check size={11} />
                  </span>
                  <span style={{ color: 'var(--text-alabaster)', fontSize: '0.92rem' }}>{pt}</span>
                </div>
              ))}
            </div>

            <button onClick={() => onSelectProject(flagship)} className="btn-bronze">
              Request Privado Brochure & Floor Plans
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .spotlight-grid { grid-template-columns: 1fr !important; gap: 2.25rem !important; }
        }
      `}</style>
    </section>
  );
};
