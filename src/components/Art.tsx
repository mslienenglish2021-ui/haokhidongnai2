import type { JSX } from 'react';
import { useState } from 'react';

const GOLD = '#B8862F';

// Flat produce drawings with a thin gold outline, all on a 100×100 canvas.
const PRODUCE: Record<string, JSX.Element> = {
  pomelo: (
    <g>
      <circle cx="50" cy="56" r="32" fill="#B7D45A" stroke={GOLD} strokeWidth="2.5" />
      <ellipse cx="40" cy="46" rx="8" ry="5" fill="#D3E78A" />
      <path d="M50 24 v-8" stroke="#6B4A1E" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="62" cy="18" rx="12" ry="5.5" fill="#4E9A3E" transform="rotate(-20 62 18)" />
    </g>
  ),
  mango: (
    <g transform="rotate(25 50 50)">
      <path d="M50 14 C74 16 80 48 66 72 C56 88 34 88 30 70 C26 52 40 46 40 32 C40 20 44 14 50 14Z" fill="#F2A93B" stroke={GOLD} strokeWidth="2.5" />
      <path d="M44 26 C40 36 38 44 36 52" stroke="#F8CB72" strokeWidth="6" strokeLinecap="round" fill="none" />
      <ellipse cx="56" cy="12" rx="9" ry="4" fill="#4E9A3E" transform="rotate(-25 56 12)" />
    </g>
  ),
  banana: (
    <g>
      <path d="M18 34 C26 72 64 86 86 62 C78 66 50 70 36 34Z" fill="#E9B949" stroke={GOLD} strokeWidth="2.5" />
      <path d="M24 30 C34 64 66 74 84 58" stroke="#C98B2E" strokeWidth="2" fill="none" opacity=".6" />
      <path d="M16 34 l6 -8" stroke="#6B4A1E" strokeWidth="4" strokeLinecap="round" />
      <path d="M60 30 c6 -10 14 -10 18 -4 c-6 0 -12 6 -18 4z" fill="#C8A35A" />
    </g>
  ),
  rambutan: (
    <g>
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const x1 = 50 + Math.cos(a) * 26, y1 = 54 + Math.sin(a) * 26;
        const x2 = 50 + Math.cos(a + 0.25) * 38, y2 = 54 + Math.sin(a + 0.25) * 38;
        return <path key={i} d={`M${x1} ${y1} Q${50 + Math.cos(a) * 36} ${54 + Math.sin(a) * 36} ${x2} ${y2}`} stroke="#7AA02B" strokeWidth="3" fill="none" strokeLinecap="round" />;
      })}
      <circle cx="50" cy="54" r="27" fill="#E2404E" stroke={GOLD} strokeWidth="2" />
      <ellipse cx="41" cy="45" rx="7" ry="4" fill="#F07B84" />
    </g>
  ),
  durian: (
    <g>
      <path d="M50 22 C76 22 84 46 80 64 C76 84 24 84 20 64 C16 46 24 22 50 22Z" fill="#7CA236" stroke={GOLD} strokeWidth="2.5" />
      {[30, 42, 54, 66].flatMap((y) => [28, 40, 52, 64, 74].map((x) => (
        <path key={`${x}-${y}`} d={`M${x - 4} ${y + 4} L${x} ${y - 4} L${x + 4} ${y + 4}Z`} fill="#567A1E" opacity={x > 70 && y < 40 ? 0 : 1} />
      )))}
      <path d="M50 22 v-10" stroke="#5A3B1A" strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  jackfruit: (
    <g>
      <ellipse cx="50" cy="54" rx="26" ry="34" fill="#E8C33A" stroke={GOLD} strokeWidth="2.5" />
      {Array.from({ length: 30 }).map((_, i) => {
        const r = Math.floor(i / 5), c = i % 5;
        const x = 34 + c * 8 + (r % 2 ? 4 : 0), y = 30 + r * 9;
        const inside = ((x - 50) / 24) ** 2 + ((y - 54) / 32) ** 2 < 0.85;
        return inside ? <circle key={i} cx={x} cy={y} r="1.8" fill="#A9841A" /> : null;
      })}
      <path d="M50 20 v-8" stroke="#5A3B1A" strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  pepper: (
    <g>
      <path d="M50 12 Q56 50 48 88" stroke="#3E6B2C" strokeWidth="3" fill="none" />
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={i % 2 ? 58 : 42 + (i % 3)} cy={22 + i * 7.5} r="6" fill={i % 3 ? '#C7322B' : '#8E1F1A'} stroke={GOLD} strokeWidth="1" />
      ))}
      <ellipse cx="66" cy="18" rx="10" ry="4.5" fill="#4E9A3E" transform="rotate(-30 66 18)" />
    </g>
  ),
  coffee: (
    <g>
      <ellipse cx="50" cy="52" rx="24" ry="32" fill="#5B3420" stroke={GOLD} strokeWidth="2.5" transform="rotate(20 50 52)" />
      <path d="M44 24 C58 40 42 62 56 82" stroke="#2E190F" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  ),
  cacao: (
    <g transform="rotate(-15 50 50)">
      <path d="M50 12 C70 24 74 60 62 80 C56 90 44 90 38 80 C26 60 30 24 50 12Z" fill="#D9A43A" stroke={GOLD} strokeWidth="2.5" />
      {[-10, 0, 10].map((d) => (
        <path key={d} d={`M${50 + d} 18 C${50 + d * 1.6} 40 ${50 + d * 1.6} 62 ${50 + d} 84`} stroke="#B07D22" strokeWidth="2" fill="none" />
      ))}
    </g>
  ),
  mushroom: (
    <g>
      <path d="M18 58 C12 24 64 10 82 44 C86 54 70 74 52 74 C40 74 30 68 18 58Z" fill="#4B2A1D" stroke={GOLD} strokeWidth="2.5" />
      <path d="M30 56 C40 36 58 32 72 44" stroke="#8A5A3F" strokeWidth="2.5" fill="none" />
      <path d="M36 62 C46 48 60 48 68 56" stroke="#8A5A3F" strokeWidth="2" fill="none" />
    </g>
  ),
  cashew: (
    <g>
      <path d="M64 20 C88 26 88 64 66 80 C48 92 22 82 24 64 C26 52 40 54 48 50 C56 46 46 30 54 22 C57 19 60 19 64 20Z" fill="#F3C96B" stroke={GOLD} strokeWidth="2.5" />
      <path d="M56 30 C70 34 74 54 64 66" stroke="#FBE3A6" strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  ),
  jelly: (
    <g>
      <rect x="28" y="30" width="44" height="54" rx="10" fill="#FFF3D6" stroke={GOLD} strokeWidth="2.5" />
      <rect x="32" y="48" width="36" height="32" rx="7" fill="#F6D98C" />
      <rect x="25" y="20" width="50" height="12" rx="4" fill="#C9862A" stroke={GOLD} strokeWidth="2" />
      <path d="M44 62 l6 -6 l6 6 l-6 6z" fill="#E0A12A" />
    </g>
  ),
  pollen: (
    <g>
      {Array.from({ length: 22 }).map((_, i) => {
        const a = i * 2.4, r = 6 + i * 1.35;
        return <circle key={i} cx={50 + Math.cos(a) * r} cy={52 + Math.sin(a) * r * 0.8} r="5" fill={['#F2B233', '#E58A2E', '#F7CF5A', '#D9A43A'][i % 4]} stroke={GOLD} strokeWidth=".8" />;
      })}
    </g>
  ),
};

export function ProduceIcon({ name, size = 62 }: { name: string; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      {PRODUCE[name]}
    </svg>
  );
}

// Hills, sun and river: the Festival backdrop drawn in code, used as a band.
export function Landscape({ height = 110, flip = false }: { height?: number; flip?: boolean }) {
  return (
    <svg className="landscape" viewBox="0 0 400 120" preserveAspectRatio="none" style={{ height, transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden="true">
      <circle cx="318" cy="46" r="20" fill="#F8C35A" opacity=".75" />
      <path d="M0 78 C40 40 80 44 120 66 C160 34 210 30 250 62 C290 40 340 42 400 70 V120 H0Z" fill="#9CC27A" opacity=".55" />
      <path d="M0 92 C50 66 100 70 150 86 C200 62 260 66 300 84 C340 70 380 72 400 80 V120 H0Z" fill="#4F9A5B" opacity=".75" />
      <path d="M0 104 C60 90 120 96 180 104 C240 92 320 92 400 100 V120 H0Z" fill="#0D5949" />
      <path d="M-10 116 C80 100 160 120 240 108 S360 104 410 112" stroke="#5BA7C9" strokeWidth="5" fill="none" opacity=".75" />
    </svg>
  );
}

// Shows the logo file (img/<name>.png, .jpg, .jpeg or .webp, whichever exists);
// until one is uploaded, shows the brand name styled instead.
const EXT = ['png', 'jpg', 'jpeg', 'webp'];
export function Logo({ src, alt, color, style }: { src: string; alt: string; color?: string; style?: React.CSSProperties }) {
  const [i, setI] = useState(0);
  if (i >= EXT.length) {
    return (
      <span className="logo-fallback" style={{ color: color || '#70321A', ...style }}>
        {alt}
      </span>
    );
  }
  return <img src={`${src}.${EXT[i]}`} alt={alt} style={style} onError={() => setI(i + 1)} />;
}
