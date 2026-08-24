'use client';

import { Product } from '@/data/products';
import { classNames } from '@/lib/format';

const TONE_MAP: Record<
  Product['art']['tone'],
  { base: string; mid: string; deep: string; edge: string; glass: string }
> = {
  graphite: { base: '#4a4a50', mid: '#2b2b30', deep: '#0f0f12', edge: '#6a6a70', glass: '#8a8a90' },
  titanium: { base: '#a8a49a', mid: '#726d61', deep: '#302d27', edge: '#c9c4b6', glass: '#d8d3c4' },
  silver: { base: '#e2e2e4', mid: '#adadb2', deep: '#57575c', edge: '#f4f4f5', glass: '#ffffff' },
  midnight: { base: '#3c4863', mid: '#222a3d', deep: '#0a0d16', edge: '#5c6c94', glass: '#8fa2cf' },
  starlight: { base: '#efe8da', mid: '#c9beA8', deep: '#7d7360', edge: '#faf6ec', glass: '#ffffff' },
  blue: { base: '#5a86bf', mid: '#2e4d78', deep: '#101f36', edge: '#8bb0dd', glass: '#c3daf2' },
  gold: { base: '#e2c99a', mid: '#a9895c', deep: '#5c4a2e', edge: '#f2e2bd', glass: '#fbf0d8' },
  pink: { base: '#e6b3bd', mid: '#b5717f', deep: '#5c2f38', edge: '#f4d3da', glass: '#fbe8ec' },
  green: { base: '#8fab97', mid: '#546e5c', deep: '#232f27', edge: '#b6cabc', glass: '#dceadf' },
};

interface DeviceArtProps {
  art: Product['art'];
  className?: string;
  accent?: boolean;
}

/**
 * Кусь does not use real Apple product photography — instead every device
 * is rendered as a brand-owned, stylised illustration with accurate device
 * proportions, glass highlights and soft studio shadows. This keeps every
 * listing visually consistent, license-safe, and dependency-free on static
 * hosting, while reading as a deliberate "premium render" style rather than
 * a generic placeholder.
 */
export default function DeviceArt({ art, className, accent = false }: DeviceArtProps) {
  const t = TONE_MAP[art.tone];
  const gradId = `g-${art.tone}`;
  const glassId = `glass-${art.tone}`;
  const shadowId = `shadow-${art.tone}`;

  return (
    <div
      className={classNames(
        'relative w-full h-full flex items-center justify-center overflow-hidden group/art',
        className
      )}
      style={{
        background: `radial-gradient(130% 130% at 22% 12%, ${t.mid}2e 0%, transparent 62%), linear-gradient(160deg, #17171a 0%, #0b0b0d 100%)`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 220 220" className="w-[72%] h-[72%] drop-shadow-2xl transition-transform duration-700 ease-out group-hover/art:scale-[1.04]">
        <defs>
          <linearGradient id={gradId} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor={t.edge} />
            <stop offset="45%" stopColor={t.base} />
            <stop offset="100%" stopColor={t.deep} />
          </linearGradient>
          <linearGradient id={glassId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={t.glass} stopOpacity="0.5" />
            <stop offset="35%" stopColor={t.glass} stopOpacity="0.06" />
            <stop offset="100%" stopColor={t.glass} stopOpacity="0" />
          </linearGradient>
          <radialGradient id={shadowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <Shape kind={art.kind} gradId={gradId} glassId={glassId} shadowId={shadowId} />
      </svg>

      {accent && (
        <div
          className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ background: '#FF4D2E' }}
        />
      )}

      {/* subtle diagonal light sweep on hover — premium "studio light" feel */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover/art:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.09) 50%, transparent 60%)',
          transform: 'translateX(-30%)',
          animation: 'none',
        }}
      />
    </div>
  );
}

function Shape({
  kind,
  gradId,
  glassId,
  shadowId,
}: {
  kind: Product['art']['kind'];
  gradId: string;
  glassId: string;
  shadowId: string;
}) {
  switch (kind) {
    case 'phone':
      return (
        <>
          <ellipse cx="110" cy="196" rx="46" ry="8" fill={`url(#${shadowId})`} />
          <rect x="62" y="14" width="96" height="176" rx="26" fill={`url(#${gradId})`} />
          <rect x="66" y="18" width="88" height="168" rx="22" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="1" />
          <rect x="70" y="22" width="80" height="160" rx="18" fill="#0a0a0c" />
          <rect x="70" y="22" width="80" height="80" rx="18" fill={`url(#${glassId})`} />
          <rect x="95" y="30" width="30" height="9" rx="4.5" fill="#0a0a0c" stroke="#2a2a2e" strokeWidth="0.6" />
          <rect x="90" y="8" width="40" height="5" rx="2.5" fill={`url(#${gradId})`} opacity="0.6" />
        </>
      );
    case 'tablet':
      return (
        <>
          <ellipse cx="110" cy="198" rx="60" ry="7" fill={`url(#${shadowId})`} />
          <rect x="38" y="16" width="144" height="180" rx="18" fill={`url(#${gradId})`} />
          <rect x="42" y="20" width="136" height="172" rx="14" fill="#0a0a0c" />
          <rect x="42" y="20" width="136" height="90" rx="14" fill={`url(#${glassId})`} />
          <circle cx="110" cy="24" r="2" fill="#3a3a3e" />
        </>
      );
    case 'laptop':
      return (
        <>
          <ellipse cx="110" cy="182" rx="82" ry="8" fill={`url(#${shadowId})`} />
          <rect x="46" y="20" width="128" height="88" rx="7" fill={`url(#${gradId})`} />
          <rect x="50" y="24" width="120" height="80" rx="4" fill="#0a0a0c" />
          <rect x="50" y="24" width="120" height="48" rx="4" fill={`url(#${glassId})`} />
          <path d="M28 108 H192 L178 132 H42 Z" fill={`url(#${gradId})`} />
          <rect x="90" y="108" width="40" height="4" rx="2" fill="#000" opacity="0.3" />
        </>
      );
    case 'desktop':
      return (
        <>
          <ellipse cx="110" cy="192" rx="56" ry="7" fill={`url(#${shadowId})`} />
          <rect x="36" y="24" width="148" height="96" rx="8" fill={`url(#${gradId})`} />
          <rect x="41" y="29" width="138" height="80" rx="5" fill="#0a0a0c" />
          <rect x="41" y="29" width="138" height="46" rx="5" fill={`url(#${glassId})`} />
          <path d="M98 120 L92 152 H128 L122 120" fill={`url(#${gradId})`} />
          <rect x="66" y="160" width="88" height="6" rx="3" fill={`url(#${gradId})`} />
        </>
      );
    case 'watch':
      return (
        <>
          <ellipse cx="110" cy="200" rx="30" ry="6" fill={`url(#${shadowId})`} />
          <path d="M84 30 H136 L142 62 H78 Z" fill={`url(#${gradId})`} opacity="0.9" />
          <path d="M84 190 H136 L142 158 H78 Z" fill={`url(#${gradId})`} opacity="0.9" />
          <rect x="70" y="58" width="80" height="104" rx="24" fill={`url(#${gradId})`} />
          <rect x="78" y="66" width="64" height="88" rx="17" fill="#0a0a0c" />
          <rect x="78" y="66" width="64" height="44" rx="17" fill={`url(#${glassId})`} />
          <rect x="150" y="96" width="10" height="16" rx="3" fill={`url(#${gradId})`} />
        </>
      );
    case 'earbuds':
      return (
        <>
          <ellipse cx="110" cy="200" rx="46" ry="7" fill={`url(#${shadowId})`} />
          <rect x="56" y="120" width="108" height="64" rx="14" fill={`url(#${gradId})`} />
          <rect x="62" y="126" width="96" height="30" rx="8" fill={`url(#${glassId})`} />
          <rect x="76" y="30" width="26" height="48" rx="13" fill={`url(#${gradId})`} />
          <path d="M83 76 Q78 100 88 116" stroke={`url(#${gradId})`} strokeWidth="7" fill="none" strokeLinecap="round" />
          <rect x="118" y="30" width="26" height="48" rx="13" fill={`url(#${gradId})`} />
          <path d="M137 76 Q142 100 132 116" stroke={`url(#${gradId})`} strokeWidth="7" fill="none" strokeLinecap="round" />
        </>
      );
    case 'accessory':
    default:
      return (
        <>
          <ellipse cx="110" cy="198" rx="42" ry="7" fill={`url(#${shadowId})`} />
          <circle cx="110" cy="108" r="66" fill={`url(#${gradId})`} />
          <circle cx="110" cy="108" r="66" fill={`url(#${glassId})`} />
          <circle cx="110" cy="108" r="24" fill="#0a0a0c" />
          <circle cx="110" cy="108" r="24" fill={`url(#${glassId})`} opacity="0.5" />
        </>
      );
  }
}
