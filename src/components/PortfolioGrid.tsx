import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Building2, Check, GitCompare, MapPin, Search, SlidersHorizontal } from 'lucide-react';
import { CorridorName, ONGOING_PROJECTS, Project, ProjectCategory } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface PortfolioGridProps {
  onSelectProject: (project: Project) => void;
  selectedCorridor: CorridorName | 'All';
  onChangeCorridor: (corridor: CorridorName | 'All') => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({
  onSelectProject,
  selectedCorridor,
  onChangeCorridor,
  compareIds,
  onToggleCompare,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: (ProjectCategory | 'All')[] = [
    'All',
    'Ultra-Luxury',
    'Signature Residences',
    'Commercial',
  ];

  const corridors: (CorridorName | 'All')[] = [
    'All',
    'Baner',
    'Balewadi',
    'Wakad',
    'Tathawade',
    'Pimple Saudagar',
    'Pimple Nilakh',
  ];

  const filteredProjects = useMemo(() => {
    return ONGOING_PROJECTS.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const matchesCorridor = selectedCorridor === 'All' || project.corridor === selectedCorridor;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.configSummary.toLowerCase().includes(q) ||
        project.reraNumber.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.possession.toLowerCase().includes(q) ||
        project.configurations.some((c) => c.toLowerCase().includes(q)) ||
        project.amenities.some((a) => a.toLowerCase().includes(q)) ||
        project.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesCategory && matchesCorridor && matchesSearch;
    });
  }, [selectedCategory, selectedCorridor, searchQuery]);

  return (
    <section
      id="portfolio"
      style={{
        padding: 'clamp(4.5rem, 8vw, 7.5rem) 0',
        backgroundColor: 'var(--bg-elevated)',
        borderBottom: '1px solid var(--accent-bronze-border)',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '2rem',
            marginBottom: '2.75rem',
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
              02 · Complete Ongoing Collection
            </div>
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)',
                fontWeight: 500,
                lineHeight: 1.05,
              }}
            >
              Curated Landmarks Across{' '}
              <span style={{ fontStyle: 'italic', color: 'var(--accent-bronze-light)' }}>
                Pune West
              </span>
            </h2>
          </div>

          {/* Search Input */}
          <div style={{ position: 'relative', minWidth: '280px', maxWidth: '340px', width: '100%' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--accent-bronze)',
              }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 3 BHK, Baner, Offices..."
              style={{
                width: '100%',
                backgroundColor: 'var(--bg-obsidian)',
                border: '1px solid var(--accent-bronze-border)',
                color: 'var(--text-alabaster)',
                padding: '0.8rem 1rem 0.8rem 2.65rem',
                fontSize: '0.85rem',
                outline: 'none',
                fontFamily: 'var(--font-sans)',
              }}
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.25rem',
            padding: '1.25rem 1.5rem',
            backgroundColor: 'var(--bg-obsidian)',
            border: '1px solid var(--accent-bronze-border)',
            marginBottom: '3rem',
          }}
        >
          {/* Category Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginRight: '0.5rem',
              }}
            >
              <SlidersHorizontal size={12} /> Type:
            </span>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    backgroundColor: active ? 'var(--accent-bronze)' : 'transparent',
                    color: active ? '#FAF6F0' : 'var(--text-stone)',
                    border: active
                      ? '1px solid var(--accent-bronze)'
                      : '1px solid rgba(200, 164, 107, 0.2)',
                    padding: '0.45rem 0.95rem',
                    fontSize: '0.75rem',
                    fontWeight: active ? 600 : 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Corridor Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginRight: '0.5rem',
              }}
            >
              <MapPin size={12} /> Corridor:
            </span>
            {corridors.map((corr) => {
              const active = selectedCorridor === corr;
              return (
                <button
                  key={corr}
                  onClick={() => onChangeCorridor(corr)}
                  style={{
                    backgroundColor: active ? 'rgba(200, 164, 107, 0.16)' : 'transparent',
                    color: active ? 'var(--accent-bronze-light)' : 'var(--text-stone)',
                    border: active
                      ? '1px solid var(--accent-bronze)'
                      : '1px solid rgba(255, 255, 255, 0.08)',
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.74rem',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {corr}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              border: '1px dashed var(--accent-bronze-border)',
              backgroundColor: 'var(--bg-obsidian)',
            }}
          >
            <Building2 size={32} style={{ color: 'var(--accent-bronze)', marginBottom: '1rem' }} />
            <h3 className="font-serif" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
              No matching residences found
            </h3>
            <p style={{ color: 'var(--text-stone)', marginBottom: '1.5rem' }}>
              Try clearing your filters or searching for Baner, Wakad, Balewadi, or 3 BHK.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                onChangeCorridor('All');
                setSearchQuery('');
              }}
              className="btn-outline-bronze"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '2rem',
            }}
          >
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="project-card"
                onClick={() => onSelectProject(project)}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--accent-bronze-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  transition: 'transform 0.4s var(--ease-editorial), border-color 0.35s ease, box-shadow 0.4s ease',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = 'var(--accent-bronze)';
                  e.currentTarget.style.boxShadow = '0 22px 48px rgba(94, 84, 72, 0.16)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--accent-bronze-border)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Card Visual Header */}
                <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
                  <ProjectMedia project={project} className="project-card-media" />
                  <div
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      right: '1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.65rem',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        backgroundColor: 'rgba(250, 246, 240, 0.92)',
                        color: 'var(--accent-bronze-light)',
                        border: '1px solid var(--accent-bronze-border)',
                        padding: '0.32rem 0.65rem',
                        fontWeight: 600,
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')} · {project.corridor}
                    </span>

                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.65rem',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        backgroundColor:
                          project.id === 'anp-new-launch-wakad' || project.category === 'Commercial'
                            ? 'var(--accent-bronze)'
                            : 'rgba(250, 246, 240, 0.92)',
                        color:
                          project.id === 'anp-new-launch-wakad' || project.category === 'Commercial'
                            ? '#FAF6F0'
                            : 'var(--text-alabaster)',
                        border: '1px solid var(--accent-bronze-border)',
                        padding: '0.32rem 0.65rem',
                        fontWeight: 600,
                      }}
                    >
                      {project.id === 'anp-new-launch-wakad' ? 'Priority Launch' : project.category}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div
                  style={{
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: '0.7rem',
                        color: 'var(--accent-bronze)',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        marginBottom: '0.45rem',
                      }}
                    >
                      {project.configSummary}
                    </div>
                    <h3
                      className="font-serif"
                      style={{
                        fontSize: '1.95rem',
                        fontWeight: 500,
                        lineHeight: 1.1,
                        marginBottom: '0.35rem',
                      }}
                    >
                      {project.name}
                    </h3>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: 'var(--text-stone)',
                        fontSize: '0.82rem',
                        marginBottom: '1rem',
                      }}
                    >
                      <MapPin size={13} style={{ color: 'var(--accent-bronze)', flexShrink: 0 }} />
                      <span>{project.location}</span>
                    </div>

                    <p
                      style={{
                        color: 'var(--text-stone)',
                        fontSize: '0.88rem',
                        lineHeight: 1.65,
                        marginBottom: '1.15rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {project.narrative}
                    </p>

                    {/* Detailed Spec Grid */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '0.65rem',
                        padding: '0.85rem',
                        backgroundColor: 'var(--bg-obsidian)',
                        border: '1px solid rgba(154, 112, 54, 0.14)',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <div>
                        <div className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                          Indicative Price
                        </div>
                        <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-bronze-light)', fontWeight: 600, marginTop: '0.15rem' }}>
                          {project.indicativePrice}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                          Carpet Area
                        </div>
                        <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-alabaster)', fontWeight: 500, marginTop: '0.15rem' }}>
                          {project.carpetAreaRange}
                        </div>
                      </div>
                      <div style={{ gridColumn: '1 / -1', paddingTop: '0.35rem', borderTop: '1px solid rgba(154,112,54,0.1)' }}>
                        <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                          Possession:{' '}
                        </span>
                        <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-alabaster)', fontWeight: 500 }}>
                          {project.possession}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div
                    style={{
                      paddingTop: '1.1rem',
                      borderTop: '1px solid rgba(154, 112, 54, 0.18)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                    }}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCompare(project.id);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        background: compareIds.includes(project.id) ? 'var(--accent-bronze)' : 'transparent',
                        color: compareIds.includes(project.id) ? '#FAF6F0' : 'var(--text-muted)',
                        border: '1px solid var(--accent-bronze-border)',
                        padding: '0.32rem 0.65rem',
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                      }}
                    >
                      {compareIds.includes(project.id) ? <Check size={11} /> : <GitCompare size={11} />}
                      {compareIds.includes(project.id) ? 'Comparing' : 'Compare'}
                    </button>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.74rem',
                        fontWeight: 600,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-bronze-light)',
                      }}
                    >
                      Explore <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
