import React, { useState } from 'react';
import { Compass, Layers, Map as MapIcon, Maximize2 } from 'lucide-react';
import { Project } from '../data/projects';

export const MasterLayoutViewer: React.FC<{ project: Project }> = ({ project }) => {
  const { masterLayout, masterPlanImage, elevationImage, locationMapImage } = project;
  const [activeZone, setActiveZone] = useState<string>(masterLayout.zones[0]?.code || '01');
  const [viewMode, setViewMode] = useState<'official' | 'elevation' | 'map' | 'cad'>(
    masterPlanImage ? 'official' : 'cad'
  );

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
            Architectural Master Plan · {project.scale}
          </div>
          <h3 className="font-serif" style={{ fontSize: '1.85rem', fontWeight: 500, marginTop: '0.25rem' }}>
            {project.name} — Site Master Layout
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          <div>
            <div className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Towers / Wings</div>
            <div className="font-mono" style={{ fontSize: '0.82rem', fontWeight: 600 }}>{masterLayout.towers}</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Open Landscape</div>
            <div className="font-mono" style={{ fontSize: '0.82rem', fontWeight: 600 }}>{masterLayout.openGreens}</div>
          </div>
        </div>
      </div>

      {/* View Switcher Pills */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {masterPlanImage && (
          <button
            onClick={() => setViewMode('official')}
            style={{
              backgroundColor: viewMode === 'official' ? 'var(--accent-bronze)' : 'var(--bg-obsidian)',
              color: viewMode === 'official' ? '#FAF6F0' : 'var(--text-alabaster)',
              border: '1px solid var(--accent-bronze-border)',
              padding: '0.45rem 0.9rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Official Master Plan
          </button>
        )}
        {elevationImage && (
          <button
            onClick={() => setViewMode('elevation')}
            style={{
              backgroundColor: viewMode === 'elevation' ? 'var(--accent-bronze)' : 'var(--bg-obsidian)',
              color: viewMode === 'elevation' ? '#FAF6F0' : 'var(--text-alabaster)',
              border: '1px solid var(--accent-bronze-border)',
              padding: '0.45rem 0.9rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Tower Elevation Section
          </button>
        )}
        {locationMapImage && (
          <button
            onClick={() => setViewMode('map')}
            style={{
              backgroundColor: viewMode === 'map' ? 'var(--accent-bronze)' : 'var(--bg-obsidian)',
              color: viewMode === 'map' ? '#FAF6F0' : 'var(--text-alabaster)',
              border: '1px solid var(--accent-bronze-border)',
              padding: '0.45rem 0.9rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            <MapIcon size={12} /> Location Map
          </button>
        )}
        <button
          onClick={() => setViewMode('cad')}
          style={{
            backgroundColor: viewMode === 'cad' ? 'var(--accent-bronze)' : 'var(--bg-obsidian)',
            color: viewMode === 'cad' ? '#FAF6F0' : 'var(--text-alabaster)',
            border: '1px solid var(--accent-bronze-border)',
            padding: '0.45rem 0.9rem',
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          Interactive Zoning CAD
        </button>
      </div>

      {viewMode === 'official' && masterPlanImage && (
        <div style={{ border: '1px solid var(--accent-bronze-border)', backgroundColor: '#FAF6F0', padding: '0.75rem' }}>
          <img
            src={masterPlanImage}
            alt={`${project.name} Official Master Plan`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      )}

      {viewMode === 'elevation' && elevationImage && (
        <div style={{ border: '1px solid var(--accent-bronze-border)', backgroundColor: '#FAF6F0', padding: '0.75rem' }}>
          <img
            src={elevationImage}
            alt={`${project.name} Architectural Elevation`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      )}

      {viewMode === 'map' && locationMapImage && (
        <div style={{ border: '1px solid var(--accent-bronze-border)', backgroundColor: '#FAF6F0', padding: '0.75rem' }}>
          <img
            src={locationMapImage}
            alt={`${project.name} Official Location Map`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      )}

      {viewMode === 'cad' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem' }} className="master-plan-grid">
          {/* CAD-Style Architectural Site Plan SVG */}
          <div
            style={{
              backgroundColor: '#FAF6F0',
              border: '1px solid var(--accent-bronze-border)',
              padding: '1.25rem',
              position: 'relative',
            }}
          >
            <svg viewBox="0 0 640 420" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <defs>
                <pattern id={`grid-${project.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#9A7036" strokeWidth="0.35" strokeOpacity="0.22" />
                </pattern>
              </defs>
              <rect width="640" height="420" fill="#F7F1E7" />
              <rect width="640" height="420" fill={`url(#grid-${project.id})`} />

              <polygon
                points="44,38 596,38 596,382 44,382"
                fill="#EFE6D8"
                stroke="#9A7036"
                strokeWidth="1.75"
                strokeDasharray="6 3"
              />

              <rect x="64" y="58" width="512" height="304" rx="14" fill="none" stroke="#B8A996" strokeWidth="10" strokeOpacity="0.45" />
              <rect x="92" y="84" width="456" height="252" rx="10" fill="#E3DAC8" stroke="#9A7036" strokeWidth="1" />

              <ellipse cx="320" cy="210" rx="95" ry="52" fill="#D5DEC8" stroke="#7A8F66" strokeWidth="1.2" />
              <rect x="274" y="188" width="92" height="44" rx="22" fill="#C2D6DA" stroke="#6E929B" strokeWidth="1.2" />
              <text x="320" y="214" textAnchor="middle" fontSize="9.5" fill="#2A4046" fontFamily="JetBrains Mono, monospace">
                WATER COURT
              </text>

              {[
                { x: 118, y: 106, w: 86, h: 56, label: 'TOWER A', code: '01' },
                { x: 436, y: 106, w: 86, h: 56, label: 'TOWER B', code: '02' },
                { x: 118, y: 256, w: 86, h: 56, label: 'TOWER C', code: '03' },
                { x: 436, y: 256, w: 86, h: 56, label: 'CLUBHOUSE', code: '04' },
              ].map((block) => {
                const isSelected = activeZone === block.code;
                return (
                  <g key={block.code} style={{ cursor: 'pointer' }} onClick={() => setActiveZone(block.code)}>
                    <rect
                      x={block.x}
                      y={block.y}
                      width={block.w}
                      height={block.h}
                      fill={isSelected ? '#9A7036' : '#FAF6F0'}
                      stroke="#7C5624"
                      strokeWidth={isSelected ? '2' : '1.2'}
                    />
                    <text
                      x={block.x + block.w / 2}
                      y={block.y + block.h / 2 - 2}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="600"
                      fill={isSelected ? '#FAF6F0' : '#1E1A15'}
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {block.label}
                    </text>
                    <text
                      x={block.x + block.w / 2}
                      y={block.y + block.h / 2 + 11}
                      textAnchor="middle"
                      fontSize="8"
                      fill={isSelected ? '#EDE3D5' : '#857868'}
                      fontFamily="JetBrains Mono, monospace"
                    >
                      [{block.code}]
                    </text>
                  </g>
                );
              })}

              <rect x="255" y="346" width="130" height="24" fill="#9A7036" />
              <text x="320" y="361" textAnchor="middle" fontSize="9" fontWeight="600" fill="#FAF6F0" fontFamily="JetBrains Mono, monospace">
                GRAND ARRIVAL ENTRY
              </text>

              <g transform="translate(564, 72)">
                <circle cx="0" cy="0" r="16" fill="#FAF6F0" stroke="#9A7036" strokeWidth="1" />
                <polygon points="0,-10 4,2 0,-1 -4,2" fill="#9A7036" />
                <text x="0" y="12" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1E1A15" fontFamily="JetBrains Mono, monospace">
                  N
                </text>
              </g>
            </svg>
          </div>

          {/* Interactive Master Plan Zone Legend */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-bronze)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
              <Layers size={12} style={{ display: 'inline', marginRight: '6px' }} />
              Master Plan Zoning
            </div>
            {masterLayout.zones.map((zone) => {
              const active = activeZone === zone.code;
              return (
                <div
                  key={zone.code}
                  onClick={() => setActiveZone(zone.code)}
                  style={{
                    padding: '0.9rem 1rem',
                    backgroundColor: active ? 'var(--bg-card)' : 'var(--bg-obsidian)',
                    border: active ? '1px solid var(--accent-bronze)' : '1px solid var(--accent-bronze-border)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-bronze)', fontWeight: 600 }}>
                      ZONE {zone.code}
                    </span>
                    <span className="font-mono" style={{ fontSize: '0.64rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      {zone.type}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-alabaster)', marginTop: '0.2rem' }}>
                    {zone.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 780px) {
          .master-plan-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export const FloorPlanViewer: React.FC<{ project: Project }> = ({ project }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const plan = project.floorPlans[selectedIdx] || project.floorPlans[0];

  if (!plan) return null;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-bronze)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
            Typical Architectural Floor Plan · RERA Carpet Area
          </div>
          <h3 className="font-serif" style={{ fontSize: '1.85rem', fontWeight: 500, marginTop: '0.25rem' }}>
            {plan.unitType} — {plan.carpetArea}
          </h3>
        </div>

        {/* Unit Selector Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {project.floorPlans.map((fp, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={fp.unitType}
                onClick={() => setSelectedIdx(idx)}
                style={{
                  backgroundColor: active ? 'var(--accent-bronze)' : 'var(--bg-obsidian)',
                  color: active ? '#FAF6F0' : 'var(--text-alabaster)',
                  border: '1px solid var(--accent-bronze-border)',
                  padding: '0.45rem 0.9rem',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {fp.unitType}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '1.5rem' }} className="floor-plan-grid">
        {/* Detailed Architectural CAD Floor Plan Blueprint */}
        <div
          style={{
            backgroundColor: '#FAF6F0',
            border: '1px solid var(--accent-bronze-border)',
            padding: '1.25rem',
          }}
        >
          <svg viewBox="0 0 600 400" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <defs>
              <pattern id={`fp-grid-${project.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#9A7036" strokeWidth="0.3" strokeOpacity="0.2" />
              </pattern>
            </defs>
            <rect width="600" height="400" fill="#F7F1E7" />
            <rect width="600" height="400" fill={`url(#fp-grid-${project.id})`} />

            {/* Double-Line Exterior Structural Shell */}
            <rect x="38" y="32" width="524" height="336" fill="#EFE6D8" stroke="#1E1A15" strokeWidth="3.5" />
            <rect x="44" y="38" width="512" height="324" fill="none" stroke="#1E1A15" strokeWidth="1" />

            {/* Living & Dining Spine */}
            <rect x="46" y="40" width="250" height="190" fill="#FAF6F0" stroke="#7C5624" strokeWidth="1.5" />
            {/* Sofa & Dining Table CAD Silhouettes */}
            <rect x="64" y="64" width="76" height="26" rx="2" fill="none" stroke="#9A7036" strokeWidth="0.9" strokeOpacity="0.55" />
            <rect x="195" y="66" width="68" height="40" rx="3" fill="none" stroke="#9A7036" strokeWidth="0.9" strokeOpacity="0.55" />
            <text x="171" y="138" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E1A15" fontFamily="JetBrains Mono, monospace">
              {plan.rooms[0]?.name || 'LIVING & DINING'}
            </text>
            <text x="171" y="154" textAnchor="middle" fontSize="9.5" fill="#7C5624" fontFamily="JetBrains Mono, monospace">
              {plan.rooms[0]?.dimensions || '12\'0" × 22\'0"'}
            </text>

            {/* Sit-Out Deck */}
            <rect x="46" y="230" width="250" height="58" fill="#E3DAC8" stroke="#9A7036" strokeWidth="1.2" strokeDasharray="5 3" />
            <text x="171" y="263" textAnchor="middle" fontSize="9.5" fill="#5E5448" fontFamily="JetBrains Mono, monospace">
              PRIVATE DECK / SIT-OUT BALCONY
            </text>

            {/* Kitchen & Utility */}
            <rect x="46" y="288" width="250" height="72" fill="#F4EDE2" stroke="#7C5624" strokeWidth="1.5" />
            <path d="M54 296 L54 352 L135 352" fill="none" stroke="#9A7036" strokeWidth="1.2" strokeOpacity="0.6" />
            <text x="184" y="322" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1E1A15" fontFamily="JetBrains Mono, monospace">
              {plan.rooms[1]?.name || 'KITCHEN & UTILITY'}
            </text>
            <text x="184" y="338" textAnchor="middle" fontSize="9" fill="#7C5624" fontFamily="JetBrains Mono, monospace">
              {plan.rooms[1]?.dimensions || '9\'0" × 13\'0"'}
            </text>

            {/* Master Suite */}
            <rect x="296" y="40" width="258" height="162" fill="#FAF6F0" stroke="#7C5624" strokeWidth="1.5" />
            <rect x="456" y="56" width="76" height="56" fill="none" stroke="#9A7036" strokeWidth="0.9" strokeOpacity="0.55" />
            {/* Door Swing Arc */}
            <path d="M296 168 A 26 26 0 0 0 322 194" fill="none" stroke="#9A7036" strokeWidth="0.9" strokeDasharray="3 2" />
            <text x="398" y="118" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E1A15" fontFamily="JetBrains Mono, monospace">
              {plan.rooms[2]?.name || 'MASTER SUITE'}
            </text>
            <text x="398" y="134" textAnchor="middle" fontSize="9.5" fill="#7C5624" fontFamily="JetBrains Mono, monospace">
              {plan.rooms[2]?.dimensions || '12\'6" × 15\'0"'}
            </text>

            {/* Bedroom 2 / Flex Suite */}
            <rect x="296" y="202" width="258" height="158" fill="#FAF6F0" stroke="#7C5624" strokeWidth="1.5" />
            <rect x="456" y="284" width="76" height="54" fill="none" stroke="#9A7036" strokeWidth="0.9" strokeOpacity="0.55" />
            <text x="412" y="264" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1E1A15" fontFamily="JetBrains Mono, monospace">
              {plan.rooms[3]?.name || 'BEDROOM / SUITE'}
            </text>
            <text x="412" y="280" textAnchor="middle" fontSize="9.5" fill="#7C5624" fontFamily="JetBrains Mono, monospace">
              {plan.rooms[3]?.dimensions || '11\'0" × 13\'0"'}
            </text>

            {/* Entrance Foyer Marker */}
            <rect x="256" y="32" width="66" height="8" fill="#9A7036" />
            <text x="289" y="24" textAnchor="middle" fontSize="8" fontWeight="600" fill="#7C5624" fontFamily="JetBrains Mono, monospace">
              FOYER ENTRY
            </text>
          </svg>
        </div>

        {/* Room Dimension Schedule */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-bronze)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                <Maximize2 size={12} style={{ display: 'inline', marginRight: '6px' }} />
                Dimension Schedule
              </span>
              <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-stone)' }}>
                <Compass size={12} style={{ display: 'inline', marginRight: '4px' }} />
                {plan.facing}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {plan.rooms.map((room) => (
                <div
                  key={room.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    padding: '0.8rem 1rem',
                    backgroundColor: 'var(--bg-obsidian)',
                    border: '1px solid var(--accent-bronze-border)',
                  }}
                >
                  <span style={{ fontSize: '0.84rem', fontWeight: 500 }}>{room.name}</span>
                  <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--accent-bronze-light)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    {room.dimensions}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: '0.9rem 1rem',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--accent-bronze-border)',
              fontSize: '0.78rem',
              color: 'var(--text-stone)',
              lineHeight: 1.55,
            }}
          >
            Architectural layout & RERA carpet area schedule. Refer to the official project
            brochure for sanctioned tower-specific wing variations.
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 780px) {
          .floor-plan-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
