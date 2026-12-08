import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ONGOING_PROJECTS } from '../data/projects';

interface ConciergeFooterProps {
  onNavigate?: (path: '/disclaimer' | '/privacy-policy') => void;
}

export const ConciergeFooter: React.FC<ConciergeFooterProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [selectedProject, setSelectedProject] = useState(ONGOING_PROJECTS[0].name);
  const [form, setForm] = useState({ name: '', phone: '', email: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          project: selectedProject,
        }),
      });
    } catch {
      // Fallback gracefully in static/dev environments
    }
    setSubmitted(true);
  };

  return (
    <footer
      id="concierge"
      style={{
        backgroundColor: 'var(--bg-obsidian)',
        paddingTop: 'clamp(4.5rem, 8vw, 7rem)',
        paddingBottom: '3rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
            gap: '4rem',
            paddingBottom: '4.5rem',
            borderBottom: '1px solid var(--accent-bronze-border)',
          }}
          className="concierge-grid"
        >
          {/* Left Concierge Pitch */}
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
              05 · Private Client Concierge
            </div>
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2.3rem, 4.2vw, 3.6rem)',
                fontWeight: 500,
                lineHeight: 1.05,
                marginBottom: '1.5rem',
              }}
            >
              Arrange a Bespoke{' '}
              <span style={{ fontStyle: 'italic', color: 'var(--accent-bronze-light)' }}>
                Site Walkthrough
              </span>
            </h2>
            <p
              style={{
                color: 'var(--text-stone)',
                fontSize: '0.96rem',
                lineHeight: 1.75,
                maxWidth: '460px',
                marginBottom: '2.25rem',
              }}
            >
              Experience the scale, finishes, and vistas of ANP Corp’s ongoing developments in
              person. Our private advisory team coordinates curated tours across Baner, Balewadi,
              Wakad, and Tathawade.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-alabaster)', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <MapPin size={16} style={{ color: 'var(--accent-bronze)' }} />
                <span>ANP Corp — Corporate Office, Spicer College Road, Aundh, Pune</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={16} style={{ color: 'var(--accent-bronze)' }} />
                <span className="font-mono">+91 20 6708 9900</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={16} style={{ color: 'var(--accent-bronze)' }} />
                <span>concierge@anpcorp.in</span>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <a
                  href="https://wa.me/912067089900?text=Hello%20ANP%20Corp%20Concierge%2C%20I%20would%20like%20details%20on%20your%20ongoing%20projects%20in%20Pune."
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-bronze"
                  style={{ textDecoration: 'none', padding: '0.65rem 1.2rem', fontSize: '0.74rem' }}
                >
                  <MessageCircle size={15} />
                  WhatsApp Concierge
                </a>
              </div>
            </div>
          </div>

          {/* Right Concierge Form */}
          <div
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--accent-bronze-border)',
              padding: 'clamp(1.75rem, 3.5vw, 2.75rem)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <CheckCircle2 size={42} style={{ color: 'var(--accent-bronze)', marginBottom: '1rem' }} />
                <h3 className="font-serif" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                  Consultation Scheduled
                </h3>
                <p style={{ color: 'var(--text-stone)', fontSize: '0.92rem' }}>
                  An ANP Corp Senior Advisor for <strong>{selectedProject}</strong> will contact you
                  within 2 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                  Private Advisory Request
                </div>
                <input
                  required
                  type="text"
                  placeholder="Your Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={{
                    backgroundColor: 'var(--bg-obsidian)',
                    border: '1px solid var(--accent-bronze-border)',
                    color: 'var(--text-alabaster)',
                    padding: '0.9rem 1.1rem',
                    fontSize: '0.9rem',
                  }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input
                    required
                    type="tel"
                    placeholder="Mobile Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    style={{
                      backgroundColor: 'var(--bg-obsidian)',
                      border: '1px solid var(--accent-bronze-border)',
                      color: 'var(--text-alabaster)',
                      padding: '0.9rem 1.1rem',
                      fontSize: '0.9rem',
                    }}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={{
                      backgroundColor: 'var(--bg-obsidian)',
                      border: '1px solid var(--accent-bronze-border)',
                      color: 'var(--text-alabaster)',
                      padding: '0.9rem 1.1rem',
                      fontSize: '0.9rem',
                    }}
                  />
                </div>
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  style={{
                    backgroundColor: 'var(--bg-obsidian)',
                    border: '1px solid var(--accent-bronze-border)',
                    color: 'var(--text-alabaster)',
                    padding: '0.9rem 1.1rem',
                    fontSize: '0.9rem',
                  }}
                >
                  {ONGOING_PROJECTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} — {p.corridor} ({p.configSummary})
                    </option>
                  ))}
                </select>
                <button type="submit" className="btn-bronze" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
                  Request Private Consultation
                  <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          style={{
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.25rem',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div
              style={{
                backgroundColor: '#1E1A15',
                border: '1px solid var(--accent-bronze)',
                padding: '0.3rem 0.55rem',
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              <img
                src="/images/anp-logo.png"
                alt="ANP Corp Logo"
                style={{ height: '24px', width: 'auto', objectFit: 'contain', display: 'block' }}
              />
            </div>
            <span>© {new Date().getFullYear()} ANP Corp. All architectural renders & specifications are curated for presentation.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <a
              href="/disclaimer"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/disclaimer');
                }
              }}
              style={{ color: 'var(--text-stone)', textDecoration: 'none', fontWeight: 500 }}
            >
              Disclaimer
            </a>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }
              }}
              style={{ color: 'var(--text-stone)', textDecoration: 'none', fontWeight: 500 }}
            >
              Privacy Policy
            </a>
            <a
              href="https://www.anpcorp.in/ongoing-projects"
              target="_blank"
              rel="noreferrer"
              style={{
                color: 'var(--accent-bronze)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              Official Portal: anpcorp.in/ongoing-projects <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .concierge-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </footer>
  );
};
