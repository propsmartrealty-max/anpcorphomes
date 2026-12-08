import React from 'react';
import { Award, Compass, Quote, ShieldCheck, Trees } from 'lucide-react';
import { OFFICIAL_TESTIMONIALS } from '../data/projects';

export const PhilosophySection: React.FC = () => {
  const pillars = [
    {
      icon: Compass,
      number: '01',
      title: 'Quality & Proportion',
      description:
        'Floor plates engineered for natural cross-ventilation, zero wasted corridors, and generous daylight across every living room.',
    },
    {
      icon: Trees,
      number: '02',
      title: 'Sustainability & Greens',
      description:
        'Up to 80% open landscaped greens, vehicle-free podiums, rainwater harvesting, and Miyawaki woodland courts.',
    },
    {
      icon: ShieldCheck,
      number: '03',
      title: 'Integrity & On-Time Delivery',
      description:
        'Three decades of engineering precision, transparent MahaRERA compliance, and legally clear peace of mind.',
    },
    {
      icon: Award,
      number: '04',
      title: 'Innovation & Craft',
      description:
        'Travertine tones, champagne bronze accents, acoustic glazing, and enduring finishes built down to the last detail.',
    },
  ];

  return (
    <section
      id="philosophy"
      style={{
        padding: 'clamp(4.5rem, 8vw, 7.5rem) 0',
        backgroundColor: 'var(--bg-ivory)',
        color: 'var(--text-dark)',
        borderBottom: '1px solid rgba(22, 20, 18, 0.12)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '2rem',
            marginBottom: '4rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid rgba(22, 20, 18, 0.14)',
          }}
        >
          <div style={{ maxWidth: '660px' }}>
            <div
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.22em',
                color: '#8B6834',
                textTransform: 'uppercase',
                marginBottom: '0.75rem',
              }}
            >
              04 · Quality · Integrity · Innovation · Sustainability
            </div>
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2.35rem, 4.4vw, 3.8rem)',
                fontWeight: 500,
                lineHeight: 1.05,
                color: 'var(--text-dark)',
              }}
            >
              Think Creatively, Build Elegantly,{' '}
              <span style={{ fontStyle: 'italic', color: '#8B6834' }}>Grow Exponentially.</span>
            </h2>
          </div>

          <p
            style={{
              maxWidth: '400px',
              color: 'var(--text-dark-muted)',
              fontSize: '0.96rem',
              lineHeight: 1.7,
            }}
          >
            Since 1996, ANP Corp has built spaces for people who love design down to the last
            detail — delivering on time with transparency and architectural honesty.
          </p>
        </div>

        {/* 4 Core Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '1.75rem',
            marginBottom: '4.5rem',
          }}
          className="philosophy-grid"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                style={{
                  backgroundColor: 'var(--bg-ivory-card)',
                  border: '1px solid rgba(22, 20, 18, 0.1)',
                  padding: '2.25rem 1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '2rem',
                    }}
                  >
                    <Icon size={22} style={{ color: '#8B6834' }} />
                    <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-dark-muted)' }}>
                      {pillar.number}
                    </span>
                  </div>
                  <h3
                    className="font-serif"
                    style={{
                      fontSize: '1.6rem',
                      fontWeight: 600,
                      marginBottom: '0.85rem',
                      color: 'var(--text-dark)',
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    style={{
                      color: 'var(--text-dark-muted)',
                      fontSize: '0.9rem',
                      lineHeight: 1.68,
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Official Homeowner Voices */}
        <div style={{ paddingTop: '3rem', borderTop: '1px solid rgba(22, 20, 18, 0.14)' }}>
          <div
            className="font-mono"
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              color: '#8B6834',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
            }}
          >
            Homeowner Voices · Verified ANP Corp Experiences
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '1.5rem',
            }}
            className="testimonials-grid"
          >
            {OFFICIAL_TESTIMONIALS.map((item) => (
              <div
                key={item.project}
                style={{
                  backgroundColor: '#FAF6F0',
                  border: '1px solid rgba(154, 112, 54, 0.22)',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <Quote size={18} style={{ color: '#9A7036', marginBottom: '0.85rem' }} />
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.68, color: 'var(--text-dark)' }}>
                    “{item.quote}”
                  </p>
                </div>
                <div style={{ paddingTop: '0.85rem', borderTop: '1px solid rgba(154, 112, 54, 0.15)' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#7C5624' }}>
                    {item.highlight}
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-dark-muted)', marginTop: '0.15rem' }}>
                    {item.project}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .philosophy-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .philosophy-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
