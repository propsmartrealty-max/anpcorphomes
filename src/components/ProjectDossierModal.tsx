import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Clock, Compass, Copy, FileText, MapPin, MessageCircle, Sparkles, X } from 'lucide-react';
import { Project } from '../data/projects';
import { FloorPlanViewer, MasterLayoutViewer } from './MasterAndFloorPlans';
import { ProjectMedia } from './ProjectMedia';

interface ProjectDossierModalProps {
  project: Project | null;
  onClose: () => void;
}

type ModalTab = 'overview' | 'gallery' | 'master' | 'floorplans' | 'amenities' | 'inquiry';

export const ProjectDossierModal: React.FC<ProjectDossierModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [submitted, setSubmitted] = useState(false);
  const [copiedRera, setCopiedRera] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', preferredUnit: '' });

  useEffect(() => {
    setActiveTab('overview');
    setSubmitted(false);
    setCopiedRera(false);
    if (project) {
      setFormData((prev) => ({
        ...prev,
        preferredUnit: project.units[0]?.type || '',
      }));
    }
  }, [project]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          project: project.name,
        }),
      });
    } catch {
      // Fallback gracefully in static/dev environments
    }
    setSubmitted(true);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(30, 26, 21, 0.65)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(0.75rem, 3vw, 2.25rem)',
      }}
    >
      <div
        className="modal-animate-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '1120px',
          maxHeight: '92vh',
          overflowY: 'auto',
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--accent-bronze-border)',
          position: 'relative',
          boxShadow: '0 32px 80px rgba(0, 0, 0, 0.45)',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Dossier"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            zIndex: 20,
            backgroundColor: 'rgba(250, 246, 240, 0.94)',
            border: '1px solid var(--accent-bronze-border)',
            color: 'var(--text-alabaster)',
            width: '40px',
            height: '40px',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {/* Hero Visual Banner */}
        <div style={{ position: 'relative', height: '300px', overflow: 'hidden' }}>
          <ProjectMedia project={project} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(237,227,213,0.25) 0%, rgba(237,227,213,0.88) 65%, rgba(237,227,213,1) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '1.5rem',
              left: 'clamp(1.25rem, 4vw, 3rem)',
              right: 'clamp(1.25rem, 4vw, 3rem)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.18em',
                  color: 'var(--accent-bronze-light)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  marginBottom: '0.35rem',
                }}
              >
                {project.category} · {project.corridor} Corridor · RERA {project.reraNumber}
              </div>
              <h2 className="font-serif" style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', fontWeight: 500, lineHeight: 1.05 }}>
                {project.name}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-stone)', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                <MapPin size={14} style={{ color: 'var(--accent-bronze)' }} />
                {project.location}
              </div>
            </div>

            <a
              href={project.brochureUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-bronze"
              style={{
                padding: '0.6rem 1.1rem',
                fontSize: '0.72rem',
                textDecoration: 'none',
                backgroundColor: 'rgba(250, 246, 240, 0.88)',
              }}
            >
              <FileText size={14} />
              Official Brochure (PDF)
            </a>
          </div>
        </div>

        {/* Spec Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            borderTop: '1px solid var(--accent-bronze-border)',
            borderBottom: '1px solid var(--accent-bronze-border)',
            backgroundColor: 'var(--bg-obsidian)',
          }}
          className="modal-specs"
        >
          {[
            { label: 'Carpet Area', value: project.carpetAreaRange },
            { label: 'Master Scale', value: `${project.scale} · ${project.elevation}` },
            { label: 'Possession', value: project.possession },
          ].map((spec) => (
            <div key={spec.label} style={{ padding: '1rem 1.5rem', borderRight: '1px solid rgba(154,112,54,0.14)' }}>
              <div className="font-mono" style={{ fontSize: '0.64rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
                {spec.label}
              </div>
              <div style={{ fontSize: '0.86rem', fontWeight: 500, color: 'var(--text-alabaster)', marginTop: '0.2rem' }}>
                {spec.value}
              </div>
            </div>
          ))}
          <div style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <div className="font-mono" style={{ fontSize: '0.64rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
                MahaRERA Reg.
              </div>
              <div className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-alabaster)', marginTop: '0.2rem', wordBreak: 'break-all' }}>
                {project.reraNumber}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (navigator.clipboard?.writeText) {
                  navigator.clipboard.writeText(project.reraNumber).catch(() => {});
                } else {
                  const ta = document.createElement('textarea');
                  ta.value = project.reraNumber;
                  document.body.appendChild(ta);
                  ta.select();
                  document.execCommand('copy');
                  document.body.removeChild(ta);
                }
                setCopiedRera(true);
                setTimeout(() => setCopiedRera(false), 1800);
              }}
              title="Copy MahaRERA ID"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--accent-bronze-border)',
                color: 'var(--accent-bronze-light)',
                padding: '0.35rem 0.55rem',
                fontSize: '0.65rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              {copiedRera ? <Check size={12} /> : <Copy size={12} />}
              {copiedRera ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '0.25rem',
            padding: '0 clamp(1.25rem, 4vw, 3rem)',
            borderBottom: '1px solid rgba(154, 112, 54, 0.18)',
            overflowX: 'auto',
          }}
        >
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'gallery', label: 'Original Gallery' },
              { id: 'master', label: 'Master Layout' },
              { id: 'floorplans', label: 'Floor Plans' },
              { id: 'amenities', label: 'Amenities & Connectivity' },
              { id: 'inquiry', label: 'Private Viewing' },
            ] as const
          ).map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  borderBottom: active ? '2px solid var(--accent-bronze)' : '2px solid transparent',
                  color: active ? 'var(--accent-bronze-light)' : 'var(--text-stone)',
                  padding: '0.95rem 1.05rem',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  letterSpacing: '0.11em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div style={{ padding: 'clamp(1.5rem, 4vw, 2.75rem)' }}>
          {activeTab === 'overview' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2.5rem' }} className="modal-body-grid">
              <div>
                <h3 className="font-serif" style={{ fontSize: '1.75rem', marginBottom: '0.85rem' }}>
                  {project.tagline}
                </h3>
                <p style={{ color: 'var(--text-stone)', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '1.75rem' }}>
                  {project.narrative}
                </p>

                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.9rem' }}>
                  Key Architectural Highlights
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  {project.highlights.map((h) => (
                    <div key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem' }}>
                      <Sparkles size={14} style={{ color: 'var(--accent-bronze)', marginTop: '4px', flexShrink: 0 }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.9rem' }}>
                  Material & Engineering Specifications
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  {project.specifications.map((spec) => (
                    <div
                      key={spec.category}
                      style={{
                        backgroundColor: 'var(--bg-obsidian)',
                        border: '1px solid var(--accent-bronze-border)',
                        padding: '0.9rem',
                      }}
                    >
                      <div className="font-mono" style={{ fontSize: '0.64rem', color: 'var(--accent-bronze-light)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.25rem' }}>
                        {spec.category}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-stone)', lineHeight: 1.5 }}>
                        {spec.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                  Available Configurations & Carpet Areas
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {project.units.map((unit) => (
                    <div
                      key={unit.type}
                      style={{
                        backgroundColor: 'var(--bg-obsidian)',
                        border: '1px solid var(--accent-bronze-border)',
                        padding: '1.25rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                        <span className="font-serif" style={{ fontSize: '1.35rem', fontWeight: 600 }}>
                          {unit.type}
                        </span>
                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.65rem',
                            color: 'var(--accent-bronze-light)',
                            border: '1px solid var(--accent-bronze-border)',
                            padding: '0.2rem 0.5rem',
                            textTransform: 'uppercase',
                          }}
                        >
                          {unit.tag}
                        </span>
                      </div>
                      <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--accent-bronze)', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Carpet Area: {unit.carpetArea}
                      </div>
                      <p style={{ color: 'var(--text-stone)', fontSize: '0.84rem' }}>{unit.description}</p>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <button
                    onClick={() => setActiveTab('floorplans')}
                    className="btn-outline-bronze"
                    style={{ flex: 1, justifyContent: 'center', padding: '0.85rem 1rem', fontSize: '0.72rem' }}
                  >
                    View Floor Plans
                  </button>
                  <button
                    onClick={() => setActiveTab('inquiry')}
                    className="btn-bronze"
                    style={{ flex: 1, justifyContent: 'center', padding: '0.85rem 1rem', fontSize: '0.72rem' }}
                  >
                    Book Site Visit
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div>
              <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                Original Renders & Clubhouse Photography
              </div>
              <h3 className="font-serif" style={{ fontSize: '1.85rem', marginBottom: '1.5rem' }}>
                {project.name} — Visual Gallery
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {project.galleryImages.map((img) => (
                  <div
                    key={img.url}
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--accent-bronze-border)',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                      <img
                        src={img.url}
                        alt={img.caption}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                    <div style={{ padding: '0.85rem 1rem', fontSize: '0.84rem', fontWeight: 500, color: 'var(--text-alabaster)' }}>
                      {img.caption}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'master' && <MasterLayoutViewer project={project} />}

          {activeTab === 'floorplans' && <FloorPlanViewer project={project} />}

          {activeTab === 'amenities' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              <div>
                <h3 className="font-serif" style={{ fontSize: '1.85rem', marginBottom: '1.25rem' }}>
                  Signature Lifestyle & Wellness Amenities
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
                  {project.amenities.map((amenity, i) => (
                    <div
                      key={amenity}
                      style={{
                        backgroundColor: 'var(--bg-obsidian)',
                        border: '1px solid var(--accent-bronze-border)',
                        padding: '1.15rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                      }}
                    >
                      <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-bronze)' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-alabaster)' }}>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif" style={{ fontSize: '1.85rem', marginBottom: '1.25rem' }}>
                  {project.corridor} Neighbourhood & Commute Matrix
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
                  {project.connectivity.map((item) => (
                    <div
                      key={item.place}
                      style={{
                        backgroundColor: 'var(--bg-obsidian)',
                        border: '1px solid var(--accent-bronze-border)',
                        padding: '1.2rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-bronze)', marginBottom: '0.4rem' }}>
                        <Clock size={14} />
                        <span className="font-mono" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                          {item.time}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.94rem', fontWeight: 500 }}>{item.place}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inquiry' && (
            <div style={{ maxWidth: '580px', margin: '0 auto' }}>
              {submitted ? (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '2.5rem',
                    backgroundColor: 'var(--bg-obsidian)',
                    border: '1px solid var(--accent-bronze)',
                  }}
                >
                  <CheckCircle2 size={40} style={{ color: 'var(--accent-bronze)', marginBottom: '1rem' }} />
                  <h3 className="font-serif" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                    Private Viewing Requested
                  </h3>
                  <p style={{ color: 'var(--text-stone)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                    Thank you, {formData.name || 'Guest'}. Our senior relationship director for{' '}
                    <strong style={{ color: 'var(--text-alabaster)' }}>{project.name}</strong> will
                    reach out shortly with the bespoke brochure and floor plans.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                      <Compass size={12} style={{ display: 'inline', marginRight: '6px' }} />
                      ANP Private Concierge
                    </div>
                    <h3 className="font-serif" style={{ fontSize: '1.9rem', marginTop: '0.25rem' }}>
                      Request Dossier & Private Tour — {project.name}
                    </h3>
                  </div>

                  <input
                    required
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                    value={formData.preferredUnit}
                    onChange={(e) => setFormData({ ...formData, preferredUnit: e.target.value })}
                    style={{
                      backgroundColor: 'var(--bg-obsidian)',
                      border: '1px solid var(--accent-bronze-border)',
                      color: 'var(--text-alabaster)',
                      padding: '0.9rem 1.1rem',
                      fontSize: '0.9rem',
                    }}
                  >
                    {project.units.map((u) => (
                      <option key={u.type} value={u.type}>
                        {u.type} ({u.carpetArea})
                      </option>
                    ))}
                  </select>

                  <button type="submit" className="btn-bronze" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
                    Confirm Private Viewing Request
                  </button>
                  <a
                    href={`https://wa.me/912067089900?text=${encodeURIComponent(`Hello ANP Corp Concierge, I would like to request the brochure and schedule a private viewing for ${project.name} (${project.corridor}).`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-bronze"
                    style={{ justifyContent: 'center', textDecoration: 'none' }}
                  >
                    <MessageCircle size={15} />
                    Connect via WhatsApp Concierge
                  </a>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 780px) {
          .modal-specs { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .modal-body-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
