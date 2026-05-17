// Inline SVG art for the old-world aesthetic.
// TODO: replace with hand-engraved heirloom illustrations when ready.
import React from 'react';

type SVGProps = React.SVGProps<SVGSVGElement>;

/** Heraldic crest: oval cartouche with anahaw fronds and banner ribbon. */
export function HeraldicCrest({
  size = 280,
  showDate = true,
  className = '',
}: {
  size?: number;
  showDate?: boolean;
  className?: string;
}) {
  const h = Math.round(size * (360 / 280));
  return (
    <svg
      viewBox="0 0 280 360"
      width={size}
      height={h}
      className={className}
      role="img"
      aria-label="A and D heraldic crest"
    >
      <defs>
        <linearGradient id="giltGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9B981" />
          <stop offset="50%" stopColor="#C9A368" />
          <stop offset="100%" stopColor="#8C7449" />
        </linearGradient>
      </defs>

      {/* Anahaw fronds left/right curling around the oval, meeting at the top */}
      <g fill="none" stroke="url(#giltGrad)" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" opacity="0.95">
        {/* Left frond */}
        <path d="M140 30 C 110 38, 78 70, 60 110 C 46 144, 50 200, 70 240" />
        {[0,1,2,3,4,5,6,7,8].map((i) => {
          const t = i / 8;
          const cx = 140 - (30 + 80*t);
          const cy = 30 + (40 + 200*t);
          const a = -45 + t*70;
          return (
            <g key={`lf${i}`} transform={`translate(${cx} ${cy}) rotate(${a})`}>
              <path d="M0 0 q -10 -2 -16 -8" />
              <path d="M0 0 q -8 -4 -12 -10" />
              <path d="M0 0 q -12 4 -18 2" />
            </g>
          );
        })}
        {/* Right frond */}
        <path d="M140 30 C 170 38, 202 70, 220 110 C 234 144, 230 200, 210 240" />
        {[0,1,2,3,4,5,6,7,8].map((i) => {
          const t = i / 8;
          const cx = 140 + (30 + 80*t);
          const cy = 30 + (40 + 200*t);
          const a = 45 - t*70;
          return (
            <g key={`rf${i}`} transform={`translate(${cx} ${cy}) rotate(${a})`}>
              <path d="M0 0 q 10 -2 16 -8" />
              <path d="M0 0 q 8 -4 12 -10" />
              <path d="M0 0 q 12 4 18 2" />
            </g>
          );
        })}
        {/* Small medallion where the fronds meet at top */}
        <circle cx="140" cy="28" r="5" fill="url(#giltGrad)" stroke="none" />
        <circle cx="140" cy="28" r="9" />
      </g>

      {/* Oval cartouche — double-line border */}
      <g fill="none" stroke="url(#giltGrad)" strokeWidth="1">
        <ellipse cx="140" cy="160" rx="78" ry="112" />
        <ellipse cx="140" cy="160" rx="72" ry="106" strokeWidth="0.5" />
      </g>

      {/* A · D inside the oval */}
      <text
        x="140"
        y="178"
        textAnchor="middle"
        fill="url(#giltGrad)"
        fontFamily="var(--font-cormorant), Cormorant Garamond, serif"
        fontWeight="500"
        fontStyle="italic"
        fontSize="64"
        letterSpacing="2"
      >
        A
        <tspan dx="6" dy="-4" fontSize="22" fontStyle="normal">·</tspan>
        <tspan dx="6" dy="4">D</tspan>
      </text>

      {/* Banner ribbon below the oval */}
      <g>
        <path
          d="M52 296 L 228 296 L 220 318 L 60 318 Z"
          fill="#F4EFE6"
          stroke="url(#giltGrad)"
          strokeWidth="0.8"
        />
        {/* Ribbon tail folds */}
        <path d="M52 296 L 38 304 L 50 312 L 60 318" fill="#EBE3D2" stroke="url(#giltGrad)" strokeWidth="0.8" />
        <path d="M228 296 L 242 304 L 230 312 L 220 318" fill="#EBE3D2" stroke="url(#giltGrad)" strokeWidth="0.8" />
        {/* Cross-hatch shading hint on ribbon ends */}
        <g stroke="#8C7449" strokeWidth="0.3" opacity="0.55">
          <line x1="40" y1="298" x2="50" y2="312" />
          <line x1="44" y1="298" x2="54" y2="312" />
          <line x1="48" y1="298" x2="58" y2="312" />
          <line x1="232" y1="298" x2="222" y2="312" />
          <line x1="236" y1="298" x2="226" y2="312" />
          <line x1="240" y1="298" x2="230" y2="312" />
        </g>
        {showDate && (
          <text
            x="140"
            y="312"
            textAnchor="middle"
            fill="#8C7449"
            fontFamily="var(--font-inter), system-ui, sans-serif"
            fontSize="9"
            letterSpacing="2.5"
          >
            XVII · XVIII · XIX · APRIL · MMXXVI
          </text>
        )}
      </g>
    </svg>
  );
}

/** Small banner ribbon (date or label). */
export function BannerRibbon({
  text = 'XVII · XVIII · XIX  APRIL  MMXXVI',
  width = 360,
  className = '',
}: { text?: string; width?: number; className?: string }) {
  const h = Math.round(width * (54 / 360));
  return (
    <svg viewBox="0 0 360 54" width={width} height={h} className={className} role="img" aria-label={text}>
      <defs>
        <linearGradient id="ribGilt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9B981" />
          <stop offset="100%" stopColor="#8C7449" />
        </linearGradient>
      </defs>
      <path d="M30 14 L 330 14 L 322 40 L 38 40 Z" fill="#FAF6EE" stroke="url(#ribGilt)" strokeWidth="0.8" />
      <path d="M30 14 L 10 24 L 28 34 L 38 40" fill="#EBE3D2" stroke="url(#ribGilt)" strokeWidth="0.8" />
      <path d="M330 14 L 350 24 L 332 34 L 322 40" fill="#EBE3D2" stroke="url(#ribGilt)" strokeWidth="0.8" />
      <text
        x="180"
        y="32"
        textAnchor="middle"
        fill="#8C7449"
        fontFamily="var(--font-inter), system-ui, sans-serif"
        fontSize="10"
        letterSpacing="3"
      >
        {text}
      </text>
    </svg>
  );
}

/** Wax seal — circular oxblood seal with embossed A·D in gilt. */
export function WaxSeal({ size = 96, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} role="img" aria-label="A and D wax seal">
      <defs>
        <radialGradient id="waxGrad" cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#8E3934" />
          <stop offset="55%" stopColor="#6B2C28" />
          <stop offset="100%" stopColor="#4A1B18" />
        </radialGradient>
        <radialGradient id="waxHi" cx="32%" cy="28%" r="40%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <filter id="waxNoise">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#waxGrad)" />
      <circle cx="50" cy="50" r="46" fill="url(#waxHi)" />
      <circle cx="50" cy="50" r="46" filter="url(#waxNoise)" opacity="0.5" />
      <circle cx="50" cy="50" r="42" fill="none" stroke="#C9A368" strokeWidth="0.7" opacity="0.7" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#C9A368" strokeWidth="0.4" opacity="0.5" />
      <text
        x="50"
        y="59"
        textAnchor="middle"
        fill="#C9A368"
        fontFamily="var(--font-cormorant), Cormorant Garamond, serif"
        fontStyle="italic"
        fontWeight="500"
        fontSize="28"
        letterSpacing="1"
      >
        A·D
      </text>
    </svg>
  );
}

/** Engraved corner flourish (acanthus + frond). */
export function CornerFlourish({ className = '', ...rest }: SVGProps & { flipX?: boolean; flipY?: boolean }) {
  const flipX = (rest as any).flipX as boolean | undefined;
  const flipY = (rest as any).flipY as boolean | undefined;
  const t = `${flipX ? 'scaleX(-1) ' : ''}${flipY ? 'scaleY(-1)' : ''}`.trim();
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      style={t ? { transform: t } : undefined}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* Curling acanthus scroll */}
      <path d="M6 6 C 28 14, 44 26, 56 44 C 64 56, 70 70, 78 84" />
      <path d="M6 6 C 18 28, 26 50, 30 72 C 32 86, 30 100, 22 110" />
      <path d="M14 14 q 10 -2 18 4" />
      <path d="M26 28 q 12 0 20 8" />
      <path d="M40 46 q 14 2 22 12" />
      <path d="M56 64 q 14 6 20 18" />
      {/* Anahaw fronds */}
      <path d="M22 22 q -4 12 2 22" />
      <path d="M28 22 q 2 12 8 18" />
      <path d="M36 22 q 6 10 14 14" />
      {/* Leaf accents */}
      <ellipse cx="20" cy="14" rx="5" ry="2" transform="rotate(-25 20 14)" />
      <ellipse cx="36" cy="30" rx="6" ry="2.4" transform="rotate(-12 36 30)" />
      <ellipse cx="54" cy="50" rx="6" ry="2.6" transform="rotate(10 54 50)" />
      <ellipse cx="70" cy="72" rx="6" ry="2.6" transform="rotate(28 70 72)" />
      {/* Crosshatch shading on inner curl */}
      <g opacity="0.45" strokeWidth="0.4">
        <line x1="10" y1="10" x2="16" y2="16" />
        <line x1="14" y1="10" x2="20" y2="16" />
        <line x1="18" y1="10" x2="24" y2="16" />
        <line x1="22" y1="24" x2="28" y2="30" />
        <line x1="26" y1="24" x2="32" y2="30" />
      </g>
    </svg>
  );
}

/** Top cartouche cap medallion. */
export function CartoucheCap({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 40" className={className} fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <ellipse cx="40" cy="22" rx="14" ry="10" />
      <ellipse cx="40" cy="22" rx="11" ry="7.5" strokeWidth="0.4" />
      <circle cx="40" cy="22" r="2" fill="currentColor" stroke="none" />
      {/* Frond sprigs */}
      <path d="M26 22 q -8 -2 -14 -8" />
      <path d="M54 22 q 8 -2 14 -8" />
      <path d="M26 22 q -6 4 -10 4" />
      <path d="M54 22 q 6 4 10 4" />
      <ellipse cx="14" cy="14" rx="4" ry="1.6" transform="rotate(-30 14 14)" />
      <ellipse cx="66" cy="14" rx="4" ry="1.6" transform="rotate(30 66 14)" />
    </svg>
  );
}

/** Pemberley-style oil-painting landscape backdrop. */
export function PemberleyLandscape({ className = '', opacity = 0.12 }: { className?: string; opacity?: number }) {
  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={{ opacity }}
      aria-hidden
    >
      <defs>
        <linearGradient id="skyGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4EFE6" stopOpacity="0" />
          <stop offset="40%" stopColor="#E2C58A" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#C9A368" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="lakeGilt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A368" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#3D4A3D" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      {/* Sky */}
      <rect x="0" y="0" width="1200" height="320" fill="url(#skyGold)" />
      {/* Distant hills */}
      <path d="M0 280 C 200 240, 360 260, 520 250 C 700 240, 900 270, 1200 250 L 1200 340 L 0 340 Z" fill="#2F3A2C" opacity="0.55" />
      {/* Mid hills */}
      <path d="M0 340 C 180 300, 380 330, 600 320 C 820 310, 1020 340, 1200 320 L 1200 420 L 0 420 Z" fill="#3D4A3D" opacity="0.7" />
      {/* Pavilion silhouette */}
      <g fill="#2A2E27" opacity="0.85">
        <rect x="556" y="298" width="36" height="22" />
        <polygon points="548,298 600,298 574,282" />
        <rect x="568" y="306" width="4" height="14" />
        <rect x="578" y="306" width="4" height="14" />
      </g>
      {/* Foreground forest */}
      <path d="M0 410 C 200 380, 400 420, 600 410 C 800 400, 1000 430, 1200 410 L 1200 600 L 0 600 Z" fill="#2F3A2C" />
      {/* Lake */}
      <ellipse cx="600" cy="430" rx="320" ry="22" fill="url(#lakeGilt)" />
      {/* Lake highlights */}
      <g stroke="#C9A368" strokeWidth="0.6" opacity="0.45">
        <line x1="420" y1="430" x2="520" y2="430" />
        <line x1="540" y1="434" x2="660" y2="434" />
        <line x1="680" y1="430" x2="780" y2="430" />
      </g>
      {/* Tree silhouettes flanking */}
      <g fill="#1F2A1E" opacity="0.85">
        <ellipse cx="80" cy="380" rx="60" ry="100" />
        <ellipse cx="150" cy="390" rx="40" ry="80" />
        <ellipse cx="1120" cy="380" rx="60" ry="100" />
        <ellipse cx="1050" cy="390" rx="40" ry="80" />
      </g>
    </svg>
  );
}

/** Small oil-painting venue vignette inside an ornate oval mat. */
export function VenueVignette({
  tone = 'lake',
  className = '',
}: {
  tone?: 'lake' | 'sunset' | 'hall' | 'night' | 'morning';
  className?: string;
}) {
  const palettes: Record<string, { sky: [string,string]; mid: string; fore: string; accent: string }> = {
    lake:    { sky: ['#E2C58A','#F4EFE6'], mid: '#3D4A3D', fore: '#2F3A2C', accent: '#C9A368' },
    sunset:  { sky: ['#D78A55','#E2C58A'], mid: '#5C3A2A', fore: '#2F2520', accent: '#E2C58A' },
    hall:    { sky: ['#2A1F18','#4A2E22'], mid: '#3A2A20', fore: '#1A1410', accent: '#E2C58A' },
    night:   { sky: ['#1B2233','#2A3146'], mid: '#1F2A1E', fore: '#10160F', accent: '#C9A368' },
    morning: { sky: ['#EFE4C8','#F4EFE6'], mid: '#5C6E5A', fore: '#3D4A3D', accent: '#B89968' },
  };
  const p = palettes[tone];
  return (
    <svg viewBox="0 0 400 260" className={className} role="img" aria-label="Venue vignette">
      <defs>
        <linearGradient id={`vgSky-${tone}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.sky[1]} />
          <stop offset="100%" stopColor={p.sky[0]} />
        </linearGradient>
        <linearGradient id={`vgGilt-${tone}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9B981" />
          <stop offset="100%" stopColor="#8C7449" />
        </linearGradient>
        <clipPath id={`vgOval-${tone}`}>
          <ellipse cx="200" cy="130" rx="160" ry="100" />
        </clipPath>
      </defs>

      {/* Parchment mat */}
      <rect x="0" y="0" width="400" height="260" fill="#FAF6EE" />

      {/* Scene clipped to oval */}
      <g clipPath={`url(#vgOval-${tone})`}>
        <rect x="40" y="30" width="320" height="200" fill={`url(#vgSky-${tone})`} />
        {tone === 'hall' && (
          <>
            {/* candlelit hall: chandeliers + columns */}
            <rect x="40" y="160" width="320" height="70" fill={p.fore} />
            {[80,160,240,320].map((x)=>(
              <g key={x}>
                <rect x={x-6} y="80" width="12" height="80" fill={p.mid} />
                <ellipse cx={x} cy="80" rx="14" ry="6" fill={p.accent} opacity="0.6" />
              </g>
            ))}
            <ellipse cx="200" cy="100" rx="40" ry="14" fill={p.accent} opacity="0.5" />
          </>
        )}
        {tone === 'night' && (
          <>
            {[80,140,220,300,340].map((x,i)=>(
              <circle key={i} cx={x} cy={50 + (i%2)*20} r="1.5" fill="#F4EFE6" />
            ))}
            <path d="M40 200 C 120 180, 200 200, 360 190 L 360 230 L 40 230 Z" fill={p.fore} />
            {/* palms */}
            <g stroke="#1A1410" strokeWidth="2" fill="none">
              <path d="M120 200 L 120 150" />
              <path d="M120 150 q -20 -10 -34 -6" />
              <path d="M120 150 q 20 -10 34 -6" />
              <path d="M280 200 L 280 140" />
              <path d="M280 140 q -22 -10 -36 -4" />
              <path d="M280 140 q 22 -10 36 -4" />
            </g>
          </>
        )}
        {(tone === 'lake' || tone === 'sunset' || tone === 'morning') && (
          <>
            {/* hills */}
            <path d="M40 150 C 120 120, 200 140, 280 130 C 340 122, 360 130, 360 130 L 360 230 L 40 230 Z" fill={p.mid} opacity="0.85" />
            {/* pavilion */}
            <g fill={p.fore}>
              <rect x="186" y="138" width="28" height="16" />
              <polygon points="180,138 220,138 200,126" />
            </g>
            {/* foreground */}
            <path d="M40 200 C 140 180, 260 200, 360 190 L 360 230 L 40 230 Z" fill={p.fore} />
            {/* lake */}
            <ellipse cx="200" cy="185" rx="120" ry="8" fill={p.accent} opacity="0.6" />
            <g stroke={p.accent} strokeWidth="0.6" opacity="0.7">
              <line x1="140" y1="185" x2="180" y2="185" />
              <line x1="200" y1="187" x2="240" y2="187" />
              <line x1="250" y1="185" x2="280" y2="185" />
            </g>
          </>
        )}
      </g>

      {/* Ornate oval mat — double line + corner sprigs */}
      <g fill="none" stroke={`url(#vgGilt-${tone})`} strokeWidth="0.9">
        <ellipse cx="200" cy="130" rx="160" ry="100" />
        <ellipse cx="200" cy="130" rx="154" ry="94" strokeWidth="0.4" />
      </g>
      {/* Cartouche cap top + bottom */}
      <g stroke={`url(#vgGilt-${tone})`} strokeWidth="0.7" fill="none">
        <path d="M180 30 q 20 -14 40 0" />
        <path d="M180 230 q 20 14 40 0" />
        <circle cx="200" cy="28" r="2" fill="#C9A368" stroke="none" />
        <circle cx="200" cy="232" r="2" fill="#C9A368" stroke="none" />
      </g>
      {/* Side fronds */}
      <g stroke={`url(#vgGilt-${tone})`} strokeWidth="0.6" fill="none">
        <path d="M40 130 q -14 -8 -22 -20" />
        <path d="M40 130 q -14 8 -22 20" />
        <path d="M360 130 q 14 -8 22 -20" />
        <path d="M360 130 q 14 8 22 20" />
      </g>
    </svg>
  );
}

/** Engraved fleuron (for FAQ closed state / side rail accents). */
export function Fleuron({ className = '', size = 18 }: { className?: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3 q -4 4 -4 8 q 0 4 4 6 q 4 -2 4 -6 q 0 -4 -4 -8 Z" />
      <path d="M12 12 q -6 1 -8 4" />
      <path d="M12 12 q 6 1 8 4" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Ribbon-style dress code banner. */
export function DressRibbon({ label, className = '' }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 260 36" width="100%" height="32" className={className} role="img" aria-label={label}>
      <defs>
        <linearGradient id="drbGilt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9B981" />
          <stop offset="100%" stopColor="#8C7449" />
        </linearGradient>
      </defs>
      <path d="M20 6 L 240 6 L 234 28 L 26 28 Z" fill="#FAF6EE" stroke="url(#drbGilt)" strokeWidth="0.8" />
      <path d="M20 6 L 6 17 L 22 22 L 26 28" fill="#EBE3D2" stroke="url(#drbGilt)" strokeWidth="0.8" />
      <path d="M240 6 L 254 17 L 238 22 L 234 28" fill="#EBE3D2" stroke="url(#drbGilt)" strokeWidth="0.8" />
      <text
        x="130"
        y="22"
        textAnchor="middle"
        fill="#6F4A28"
        fontFamily="var(--font-cormorant), Cormorant Garamond, serif"
        fontStyle="italic"
        fontSize="13"
        letterSpacing="1.2"
      >
        {label}
      </text>
    </svg>
  );
}
