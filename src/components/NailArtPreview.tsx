import React, { useState } from 'react';
import { NailShape, StudioFinish } from '../data/products';

interface NailArtPreviewProps {
  image: string | null;
  studioFinish?: StudioFinish;
  shape: NailShape;
  name: string;
  alt: string;
  objectPosition?: string;
  className?: string;
  priority?: boolean;
}

const FINISH_PALETTES: Record<
  StudioFinish,
  {
    backdrop: string;
    plinth: string;
    accentGlow: string;
    baseGrad: [string, string, string];
    tipColor?: string;
    hasAura?: boolean;
    hasVelvet?: boolean;
    hasChromeSheen?: boolean;
    hasMicroTip?: boolean;
  }
> = {
  'classic-french': {
    backdrop: 'linear-gradient(155deg, #FAF5EE 0%, #EFEAF3 55%, #E4E3E8 100%)',
    plinth: 'linear-gradient(180deg, rgba(253,251,247,0.94) 0%, rgba(228,227,232,0.88) 100%)',
    accentGlow: 'rgba(191, 174, 224, 0.35)',
    baseGrad: ['#F2EDF6', '#E1D8EC', '#C9BEDA'],
    tipColor: '#FDFBF7',
    hasChromeSheen: false,
  },
  'pearl-aura': {
    backdrop: 'linear-gradient(145deg, #F8F4F9 0%, #EDE7F5 52%, #E4E3E8 100%)',
    plinth: 'linear-gradient(180deg, rgba(253,251,247,0.92) 0%, rgba(228,222,238,0.88) 100%)',
    accentGlow: 'rgba(124, 82, 181, 0.24)',
    baseGrad: ['#FAF7FC', '#EDE6F4', '#DDD3E9'],
    hasAura: true,
    hasChromeSheen: true,
  },
  'lilac-haze': {
    backdrop: 'linear-gradient(150deg, #F2EEF8 0%, #E8E1F2 50%, #E2E0E6 100%)',
    plinth: 'linear-gradient(180deg, rgba(253,251,247,0.9) 0%, rgba(222,216,236,0.84) 100%)',
    accentGlow: 'rgba(124, 82, 181, 0.28)',
    baseGrad: ['#DED4F0', '#BCA8DE', '#9378C4'],
    hasChromeSheen: true,
  },
  'rose-gold-stiletto': {
    backdrop: 'linear-gradient(145deg, #FAF5EE 0%, #EAE4EC 48%, #DEDCE4 100%)',
    plinth: 'linear-gradient(180deg, rgba(253,251,247,0.92) 0%, rgba(223,218,228,0.85) 100%)',
    accentGlow: 'rgba(155, 134, 174, 0.32)',
    baseGrad: ['#E3D4E4', '#B99FC2', '#826790'],
    hasChromeSheen: true,
  },
  'nude-minimal': {
    backdrop: 'linear-gradient(155deg, #FAF5EE 0%, #EDE8E4 55%, #E4E3E8 100%)',
    plinth: 'linear-gradient(180deg, rgba(253,251,247,0.94) 0%, rgba(228,224,228,0.86) 100%)',
    accentGlow: 'rgba(192, 184, 200, 0.32)',
    baseGrad: ['#F0E7E0', '#DDD3CE', '#C4B9BC'],
    hasChromeSheen: false,
  },
  'black-velvet': {
    backdrop: 'linear-gradient(145deg, #ECE9F0 0%, #DCD9E2 52%, #C9C5D0 100%)',
    plinth: 'linear-gradient(180deg, rgba(253,251,247,0.9) 0%, rgba(212,208,220,0.86) 100%)',
    accentGlow: 'rgba(43, 35, 53, 0.18)',
    baseGrad: ['#50455E', '#332A3E', '#1F1828'],
    hasVelvet: true,
    hasChromeSheen: true,
  },
  'glazed-donut': {
    backdrop: 'linear-gradient(150deg, #FDFBF7 0%, #ECE9F1 50%, #FAF5EE 100%)',
    plinth: 'linear-gradient(180deg, rgba(253,251,247,0.96) 0%, rgba(228,227,232,0.88) 100%)',
    accentGlow: 'rgba(191, 174, 224, 0.24)',
    baseGrad: ['#FDFBF9', '#EEEBF3', '#DCD6E5'],
    hasChromeSheen: true,
  },
};

function getNailPath(shape: NailShape, width: number, height: number): string {
  const half = width / 2;
  switch (shape) {
    case 'stiletto':
      return `M ${-half} ${height * 0.62} C ${-half} ${height * 0.92}, ${-half * 0.55} ${height}, 0 ${height} C ${half * 0.55} ${height}, ${half} ${height * 0.92}, ${half} ${height * 0.62} C ${half} ${height * 0.25}, ${half * 0.28} ${height * 0.08}, 0 0 C ${-half * 0.28} ${height * 0.08}, ${-half} ${height * 0.25}, ${-half} ${height * 0.62} Z`;
    case 'coffin':
      return `M ${-half} ${height * 0.64} C ${-half} ${height * 0.92}, ${-half * 0.58} ${height}, 0 ${height} C ${half * 0.58} ${height}, ${half} ${height * 0.92}, ${half} ${height * 0.64} L ${half * 0.56} ${height * 0.06} Q ${half * 0.52} 0, ${half * 0.34} 0 L ${-half * 0.34} 0 Q ${-half * 0.52} 0, ${-half * 0.56} ${height * 0.06} Z`;
    case 'square':
      return `M ${-half} ${height * 0.62} C ${-half} ${height * 0.92}, ${-half * 0.6} ${height}, 0 ${height} C ${half * 0.6} ${height}, ${half} ${height * 0.92}, ${half} ${height * 0.62} L ${half * 0.94} ${height * 0.14} Q ${half * 0.92} 0, ${half * 0.6} 0 L ${-half * 0.6} 0 Q ${-half * 0.92} 0, ${-half * 0.94} ${height * 0.14} Z`;
    case 'almond':
    default:
      return `M ${-half} ${height * 0.62} C ${-half} ${height * 0.92}, ${-half * 0.58} ${height}, 0 ${height} C ${half * 0.58} ${height}, ${half} ${height * 0.92}, ${half} ${height * 0.62} C ${half} ${height * 0.26}, ${half * 0.56} ${height * 0.01}, 0 0 C ${-half * 0.56} ${height * 0.01}, ${-half} ${height * 0.26}, ${-half} ${height * 0.62} Z`;
  }
}

export const NailArtPreview: React.FC<NailArtPreviewProps> = ({
  image,
  studioFinish = 'glazed-donut',
  shape,
  name,
  alt,
  objectPosition = 'center center',
  className = '',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (image && !failed) {
    return (
      <div className="relative w-full h-full overflow-hidden">
        <img
          src={image}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover editorial-purple-img ${className}`}
          style={{ objectPosition }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 editorial-purple-wash"
        />
      </div>
    );
  }

  const palette = FINISH_PALETTES[studioFinish];
  const uid = `${studioFinish}-${shape}-${name.replace(/\W+/g, '').toLowerCase()}`;

  // Five curated nail sizes arranged in a balanced studio display arc
  const nails = [
    { x: 76, y: 120, w: 32, h: shape === 'stiletto' ? 116 : shape === 'square' ? 88 : 102, rot: -14 },
    { x: 132, y: 92, w: 38, h: shape === 'stiletto' ? 132 : shape === 'square' ? 98 : 116, rot: -7 },
    { x: 200, y: 78, w: 42, h: shape === 'stiletto' ? 142 : shape === 'square' ? 104 : 124, rot: 0 },
    { x: 268, y: 92, w: 38, h: shape === 'stiletto' ? 132 : shape === 'square' ? 98 : 116, rot: 7 },
    { x: 324, y: 120, w: 32, h: shape === 'stiletto' ? 116 : shape === 'square' ? 88 : 102, rot: 14 },
  ];

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{ background: palette.backdrop }}
    >
      {/* Subtle studio ambient radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${palette.accentGlow} 0%, transparent 64%)`,
        }}
      />

      {/* Sculpted curved acrylic display plinth */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[82%] h-[34%] rounded-t-[28px] border-t border-white/80 shadow-[0_-12px_32px_rgba(26,18,22,0.05)]"
        style={{ background: palette.plinth }}
      />

      {/* Bespoke 5-nail sculpted flat-lay SVG */}
      <svg
        viewBox="0 0 400 300"
        className="relative z-10 w-full h-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={`grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.baseGrad[0]} />
            <stop offset="52%" stopColor={palette.baseGrad[1]} />
            <stop offset="100%" stopColor={palette.baseGrad[2]} />
          </linearGradient>

          <linearGradient id={`gloss-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="28%" stopColor="rgba(255,255,255,0.68)" />
            <stop offset="44%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <radialGradient id={`aura-${uid}`} cx="50%" cy="46%" r="46%">
            <stop offset="0%" stopColor="rgba(124,82,181,0.78)" />
            <stop offset="48%" stopColor="rgba(191,174,224,0.48)" />
            <stop offset="100%" stopColor="rgba(250,245,238,0)" />
          </radialGradient>

          <linearGradient id={`velvet-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="45%" stopColor="rgba(228,227,232,0.52)" />
            <stop offset="58%" stopColor="rgba(191,174,224,0.28)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id={`shadow-${uid}`} x="-40%" y="-20%" width="180%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#2B2335" floodOpacity="0.14" />
          </filter>

          <linearGradient id={`bar-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(228,227,232,0.4)" />
            <stop offset="50%" stopColor="rgba(253,251,247,0.95)" />
            <stop offset="100%" stopColor="rgba(228,227,232,0.4)" />
          </linearGradient>
        </defs>

        {/* Minimal silver display strip behind nails */}
        <rect
          x="52"
          y="214"
          width="296"
          height="10"
          rx="5"
          fill={`url(#bar-${uid})`}
          opacity="0.9"
        />

        {nails.map((n, idx) => {
          const d = getNailPath(shape, n.w, n.h);
          const clipId = `clip-${uid}-${idx}`;
          return (
            <g
              key={idx}
              transform={`translate(${n.x}, ${n.y}) rotate(${n.rot})`}
              filter={`url(#shadow-${uid})`}
            >
              <clipPath id={clipId}>
                <path d={d} />
              </clipPath>

              {/* Base nail body */}
              <path d={d} fill={`url(#grad-${uid})`} />

              {/* Classic French crisp smile arc */}
              {palette.tipColor && (
                <g clipPath={`url(#${clipId})`}>
                  <path
                    d={`M ${-n.w} -6 L ${n.w} -6 L ${n.w} ${n.h * 0.25} Q 0 ${n.h * 0.42} ${-n.w} ${n.h * 0.25} Z`}
                    fill={palette.tipColor}
                  />
                </g>
              )}

              {/* Pearl Aura centered soft airbrush blush */}
              {palette.hasAura && (
                <g clipPath={`url(#${clipId})`}>
                  <ellipse cx="0" cy={n.h * 0.5} rx={n.w * 0.56} ry={n.h * 0.38} fill={`url(#aura-${uid})`} />
                </g>
              )}

              {/* Magnetic Velvet diagonal shimmer */}
              {palette.hasVelvet && (
                <g clipPath={`url(#${clipId})`}>
                  <rect
                    x={-n.w * 0.8}
                    y={-n.h * 0.1}
                    width={n.w * 1.6}
                    height={n.h * 1.2}
                    fill={`url(#velvet-${uid})`}
                  />
                </g>
              )}

              {/* Specular chrome gloss reflection strip */}
              <g clipPath={`url(#${clipId})`}>
                <path
                  d={`M ${-n.w * 0.36} ${n.h * 0.08} Q ${-n.w * 0.44} ${n.h * 0.48} ${-n.w * 0.28} ${n.h * 0.88} L ${-n.w * 0.08} ${n.h * 0.86} Q ${-n.w * 0.18} ${n.h * 0.48} ${-n.w * 0.12} ${n.h * 0.08} Z`}
                  fill={`url(#gloss-${uid})`}
                />
                {palette.hasChromeSheen && (
                  <ellipse
                    cx={n.w * 0.18}
                    cy={n.h * 0.28}
                    rx={n.w * 0.12}
                    ry={n.h * 0.2}
                    fill="rgba(255,255,255,0.42)"
                    transform={`rotate(-12 ${n.w * 0.18} ${n.h * 0.28})`}
                  />
                )}
              </g>

              {/* Soft curved rim light */}
              <path
                d={d}
                fill="none"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="0.9"
              />
            </g>
          );
        })}
      </svg>

      {/* Quiet studio label at bottom edge */}
      <div
        aria-hidden="true"
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap text-[11px] font-medium tracking-wide text-espresso-muted/80"
      >
        Studio Finish · 24 Tips
      </div>
    </div>
  );
};
