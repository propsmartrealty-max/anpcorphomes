import React from 'react';
import { Project } from '../data/projects';

interface ArchitecturalVisualProps {
  project: Project;
  className?: string;
  height?: number | string;
}

export const ArchitecturalVisual: React.FC<ArchitecturalVisualProps> = ({
  project,
  className = '',
  height = '100%',
}) => {
  const { architecturalStyle, palette, id } = project;
  const gradId = `sky-${id}`;
  const glowId = `glow-${id}`;
  const waterId = `water-${id}`;

  return (
    <svg
      viewBox="0 0 800 520"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={{ width: '100%', height, display: 'block' }}
      aria-label={`${project.name} architectural elevation`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={palette.skyTop} />
          <stop offset="68%" stopColor={palette.skyBottom} />
          <stop offset="100%" stopColor="#0C0B0A" />
        </linearGradient>

        <radialGradient id={glowId} cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor={palette.glow} stopOpacity="0.28" />
          <stop offset="55%" stopColor={palette.accent} stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={waterId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#121C24" />
          <stop offset="100%" stopColor="#080A0D" />
        </linearGradient>
      </defs>

      {/* Atmospheric Twilight Sky */}
      <rect width="800" height="520" fill={`url(#${gradId})`} />
      <rect width="800" height="520" fill={`url(#${glowId})`} />

      {/* Subtle architectural blueprint grid */}
      <g stroke={palette.accent} strokeOpacity="0.06" strokeWidth="0.75">
        {[100, 200, 300, 400, 500, 600, 700].map((x) => (
          <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="520" />
        ))}
        {[80, 160, 240, 320, 400].map((y) => (
          <line key={`hy-${y}`} x1="0" y1={y} x2="800" y2={y} />
        ))}
      </g>

      {/* Distant Sahyadri Ridge Silhouette */}
      <path
        d="M0 390 Q140 345 270 375 T540 360 T800 385 L800 520 L0 520 Z"
        fill="#0D0C0B"
        fillOpacity="0.65"
      />

      {/* Render unique architectural silhouette per project */}
      {architecturalStyle === 'twin-spire' && (
        <g>
          {/* Left High-Rise Tower (G+33) */}
          <rect x="195" y="75" width="145" height="335" fill="#171513" stroke={palette.accent} strokeOpacity="0.35" strokeWidth="1" />
          <rect x="202" y="62" width="131" height="13" fill="#1F1C18" stroke={palette.accent} strokeOpacity="0.45" />
          {/* Right High-Rise Tower */}
          <rect x="445" y="95" width="145" height="315" fill="#161412" stroke={palette.accent} strokeOpacity="0.35" strokeWidth="1" />
          <rect x="452" y="82" width="131" height="13" fill="#1F1C18" stroke={palette.accent} strokeOpacity="0.45" />
          {/* Skybridge Clubhouse */}
          <rect x="340" y="210" width="105" height="24" fill="#1C1916" stroke={palette.accent} strokeOpacity="0.6" />
          <rect x="346" y="216" width="93" height="10" fill={palette.glow} fillOpacity="0.45" />
          {/* Glowing Windows & Vertical Bronze Fins */}
          {Array.from({ length: 16 }).map((_, row) => (
            <g key={`ts-${row}`}>
              <rect x="212" y={92 + row * 19} width="50" height="7" fill={palette.glow} fillOpacity={row % 3 === 0 ? 0.55 : 0.22} />
              <rect x="275" y={92 + row * 19} width="50" height="7" fill={palette.glow} fillOpacity={row % 2 === 0 ? 0.48 : 0.16} />
              {row < 15 && (
                <>
                  <rect x="462" y={112 + row * 19} width="50" height="7" fill={palette.glow} fillOpacity={row % 2 === 1 ? 0.52 : 0.2} />
                  <rect x="525" y={112 + row * 19} width="50" height="7" fill={palette.glow} fillOpacity={row % 3 === 1 ? 0.45 : 0.18} />
                </>
              )}
            </g>
          ))}
          {/* Vertical Bronze Fins */}
          {[268, 518].map((x) => (
            <line key={x} x1={x} y1="75" x2={x} y2="410" stroke={palette.accent} strokeWidth="2" strokeOpacity="0.7" />
          ))}
          {/* Reflecting Pool Foreground */}
          <rect x="120" y="410" width="560" height="110" fill={`url(#${waterId})`} />
          <line x1="120" y1="410" x2="680" y2="410" stroke={palette.accent} strokeWidth="1.5" strokeOpacity="0.7" />
          <rect x="212" y="424" width="110" height="3" fill={palette.glow} fillOpacity="0.25" />
          <rect x="462" y="424" width="110" height="3" fill={palette.glow} fillOpacity="0.22" />
        </g>
      )}

      {architecturalStyle === 'sky-deck' && (
        <g>
          {/* Sculpted Modern Tower */}
          <rect x="230" y="88" width="340" height="322" fill="#14181F" stroke={palette.accent} strokeOpacity="0.4" />
          {/* Cantilevered Sky-Deck Infinity Crown */}
          <path d="M185 88 L615 88 L600 112 L200 112 Z" fill="#1D222B" stroke={palette.accent} strokeWidth="1.2" />
          <rect x="210" y="82" width="380" height="6" fill={palette.glow} fillOpacity="0.65" />
          {/* Cantilevered Glass Balconies */}
          {Array.from({ length: 12 }).map((_, i) => {
            const offset = (i % 2) * 18;
            return (
              <g key={`sd-${i}`}>
                <rect x={245 + offset} y={125 + i * 22} width="290" height="10" fill="#1F2733" stroke={palette.accent} strokeOpacity="0.3" />
                <rect x={252 + offset} y={127 + i * 22} width="130" height="6" fill={palette.glow} fillOpacity={i % 2 === 0 ? 0.45 : 0.2} />
                <rect x={395 + offset} y={127 + i * 22} width="120" height="6" fill="#F2C98A" fillOpacity={i % 3 === 0 ? 0.55 : 0.25} />
              </g>
            );
          })}
          {/* Illuminated Podium */}
          <rect x="140" y="395" width="520" height="125" fill="#0F1218" />
          <rect x="160" y="395" width="480" height="4" fill={palette.accent} fillOpacity="0.7" />
        </g>
      )}

      {architecturalStyle === 'travertine-fins' && (
        <g>
          {/* Central Travertine Massing */}
          <rect x="215" y="72" width="165" height="340" fill="#1E1915" stroke={palette.accent} strokeOpacity="0.45" />
          <rect x="405" y="108" width="180" height="304" fill="#1A1612" stroke={palette.accent} strokeOpacity="0.4" />
          {/* Vertical Stone Fins */}
          {[235, 265, 295, 325, 355, 425, 455, 485, 515, 545].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1={idx < 5 ? 72 : 108}
              x2={x}
              y2="412"
              stroke={palette.accent}
              strokeWidth="2.5"
              strokeOpacity="0.55"
            />
          ))}
          {/* Warm Recessed Terraces */}
          {Array.from({ length: 13 }).map((_, r) => (
            <g key={`tf-${r}`}>
              <rect x="225" y={92 + r * 23} width="145" height="8" fill={palette.glow} fillOpacity={r % 2 === 0 ? 0.42 : 0.16} />
              {r > 1 && (
                <rect x="415" y={92 + r * 23} width="160" height="8" fill={palette.glow} fillOpacity={r % 3 === 0 ? 0.46 : 0.18} />
              )}
            </g>
          ))}
          {/* Grand Porte-Cochere */}
          <rect x="260" y="378" width="280" height="34" fill="#2A221B" stroke={palette.accent} strokeWidth="1.5" />
          <rect x="285" y="388" width="230" height="24" fill={palette.glow} fillOpacity="0.3" />
          <rect x="0" y="412" width="800" height="108" fill="#0B0A09" />
        </g>
      )}

      {architecturalStyle === 'podium-courtyard' && (
        <g>
          {/* Three Harmonious Residential Wings */}
          <rect x="150" y="125" width="145" height="260" fill="#181B1E" stroke={palette.accent} strokeOpacity="0.35" />
          <rect x="325" y="85" width="150" height="300" fill="#1C2024" stroke={palette.accent} strokeOpacity="0.45" />
          <rect x="505" y="135" width="145" height="250" fill="#181B1E" stroke={palette.accent} strokeOpacity="0.35" />
          {/* Elevated Podium */}
          <rect x="105" y="365" width="590" height="48" fill="#15171A" stroke={palette.accent} strokeOpacity="0.6" />
          <rect x="130" y="365" width="540" height="5" fill={palette.glow} fillOpacity="0.5" />
          {/* Windows */}
          {Array.from({ length: 11 }).map((_, r) => (
            <g key={`pc-${r}`}>
              <rect x="168" y={145 + r * 20} width="108" height="7" fill={palette.glow} fillOpacity={r % 2 === 0 ? 0.42 : 0.18} />
              <rect x="345" y={108 + r * 22} width="110" height="8" fill={palette.glow} fillOpacity={r % 3 === 0 ? 0.52 : 0.22} />
              <rect x="523" y={155 + r * 19} width="108" height="7" fill={palette.glow} fillOpacity={r % 2 === 1 ? 0.44 : 0.16} />
            </g>
          ))}
          <rect x="0" y="413" width="800" height="107" fill="#0A0B0D" />
        </g>
      )}

      {architecturalStyle === 'monolith-glass' && (
        <g>
          {/* Sleek Asymmetric Glass Monolith */}
          <polygon points="260,70 540,95 540,410 260,410" fill="#15131B" stroke={palette.accent} strokeOpacity="0.5" strokeWidth="1.2" />
          {/* Diagonal Glass Reflection */}
          <polygon points="280,85 410,97 340,410 265,410" fill="#FFFFFF" fillOpacity="0.03" />
          {Array.from({ length: 15 }).map((_, r) => (
            <g key={`mg-${r}`}>
              <line x1="265" y1={105 + r * 20} x2="535" y2={115 + r * 20} stroke={palette.accent} strokeOpacity="0.25" />
              <rect x="285" y={110 + r * 20} width="220" height="6" fill={palette.glow} fillOpacity={r % 2 === 0 ? 0.38 : 0.15} />
            </g>
          ))}
          <rect x="0" y="410" width="800" height="110" fill="#0B0A0D" />
        </g>
      )}

      {architecturalStyle === 'waterfront-step' && (
        <g>
          {/* Stepped Terraced Architecture */}
          <rect x="170" y="210" width="130" height="190" fill="#122129" stroke={palette.accent} strokeOpacity="0.4" />
          <rect x="280" y="140" width="150" height="260" fill="#152730" stroke={palette.accent} strokeOpacity="0.48" />
          <rect x="410" y="95" width="180" height="305" fill="#182D38" stroke={palette.accent} strokeOpacity="0.55" />
          {Array.from({ length: 11 }).map((_, r) => (
            <g key={`ws-${r}`}>
              {r > 4 && <rect x="185" y={130 + r * 22} width="95" height="7" fill={palette.glow} fillOpacity="0.35" />}
              {r > 1 && <rect x="298" y={120 + r * 22} width="110" height="7" fill={palette.glow} fillOpacity="0.42" />}
              <rect x="430" y={115 + r * 23} width="140" height="8" fill="#F2C98A" fillOpacity={r % 2 === 0 ? 0.5 : 0.22} />
            </g>
          ))}
          {/* Water Court */}
          <rect x="0" y="400" width="800" height="120" fill={`url(#${waterId})`} />
          <line x1="120" y1="400" x2="680" y2="400" stroke={palette.glow} strokeOpacity="0.45" strokeWidth="1.5" />
        </g>
      )}

      {architecturalStyle === 'boutique-terrace' && (
        <g>
          {/* Refined Boutique Mid-Rise */}
          <rect x="220" y="135" width="360" height="265" fill="#1A1816" stroke={palette.accent} strokeOpacity="0.45" />
          {/* Rooftop Pergola Crown */}
          <rect x="205" y="120" width="390" height="15" fill="#26211D" stroke={palette.accent} strokeOpacity="0.7" />
          {[230, 290, 350, 410, 470, 530].map((x) => (
            <line key={x} x1={x} y1="120" x2={x} y2="400" stroke={palette.accent} strokeOpacity="0.22" />
          ))}
          {Array.from({ length: 10 }).map((_, r) => (
            <g key={`bt-${r}`}>
              <rect x="242" y={152 + r * 23} width="145" height="9" fill={palette.glow} fillOpacity={r % 2 === 0 ? 0.45 : 0.22} />
              <rect x="412" y={152 + r * 23} width="145" height="9" fill={palette.glow} fillOpacity={r % 3 === 0 ? 0.48 : 0.2} />
            </g>
          ))}
          <rect x="0" y="400" width="800" height="120" fill="#0B0A09" />
        </g>
      )}

      {architecturalStyle === 'commercial-atrium' && (
        <g>
          {/* Sculptural Commercial Glass & Bronze Tower */}
          <rect x="190" y="80" width="420" height="330" fill="#111824" stroke={palette.accent} strokeOpacity="0.55" strokeWidth="1.5" />
          {/* Double-Height High-Street Retail Podium */}
          <rect x="160" y="330" width="480" height="80" fill="#182232" stroke={palette.accent} strokeWidth="1.5" />
          {[200, 280, 360, 440, 520, 600].map((x) => (
            <rect key={`ret-${x}`} x={x - 28} y="344" width="56" height="58" fill={palette.glow} fillOpacity="0.22" stroke={palette.accent} strokeOpacity="0.4" />
          ))}
          {/* Curtain Wall Grid */}
          {Array.from({ length: 9 }).map((_, r) => (
            <g key={`ca-${r}`}>
              <line x1="190" y1={105 + r * 24} x2="610" y2={105 + r * 24} stroke={palette.accent} strokeOpacity="0.28" />
              <rect x="208" y={110 + r * 24} width="384" height="10" fill={palette.glow} fillOpacity={r % 2 === 0 ? 0.28 : 0.14} />
            </g>
          ))}
          <rect x="0" y="410" width="800" height="110" fill="#080B10" />
        </g>
      )}

      {/* Subtle Bottom Vignette */}
      <rect
        x="0"
        y="360"
        width="800"
        height="160"
        fill="url(#vignette)"
        opacity="0.6"
      />
    </svg>
  );
};
