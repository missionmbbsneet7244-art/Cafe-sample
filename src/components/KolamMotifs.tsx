interface MotifProps {
  className?: string;
  tone?: 'dark' | 'light';
}

/**
 * Minimal traditional South Indian vegetarian symbol strictly in deep green / white.
 */
export function VegIndicator({
  tone = 'dark',
  showLabel = false,
}: {
  tone?: 'dark' | 'light';
  showLabel?: boolean;
}) {
  const borderColor = tone === 'light' ? 'border-white/90' : 'border-[#164D31]';
  const dotColor = tone === 'light' ? 'bg-white' : 'bg-[#164D31]';
  const textColor = tone === 'light' ? 'text-white/90' : 'text-[#164D31]';

  return (
    <span className="inline-flex items-center gap-1.5 shrink-0" title="Pure Vegetarian">
      <span
        className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border ${borderColor}`}
        aria-hidden="true"
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      </span>
      {showLabel ? (
        <span className={`text-xs font-medium whitespace-nowrap ${textColor}`}>
          Veg
        </span>
      ) : (
        <span className="sr-only">Vegetarian</span>
      )}
    </span>
  );
}

/**
 * Delicate Kolam-inspired horizontal divider line with refined diamond lotus motif.
 */
export function KolamDivider({ className = '', tone = 'dark' }: MotifProps) {
  const stroke = tone === 'light' ? '#FFFFFF' : '#0E3823';
  const lineClass = tone === 'light' ? 'bg-white/20' : 'bg-[#0E3823]/15';

  return (
    <div
      className={`flex items-center gap-5 w-full ${className}`}
      aria-hidden="true"
    >
      <div className={`h-px flex-1 ${lineClass}`} />
      <svg
        width="72"
        height="16"
        viewBox="0 0 72 16"
        fill="none"
        className="shrink-0 opacity-65"
      >
        <circle cx="4" cy="8" r="1.25" fill={stroke} />
        <line x1="9" y1="8" x2="21" y2="8" stroke={stroke} strokeWidth="0.9" />
        <path
          d="M25 8L36 2L47 8L36 14L25 8Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M31 8L36 5L41 8L36 11L31 8Z"
          stroke={stroke}
          strokeWidth="0.8"
          opacity="0.6"
        />
        <circle cx="36" cy="8" r="1.6" fill={stroke} />
        <line x1="51" y1="8" x2="63" y2="8" stroke={stroke} strokeWidth="0.9" />
        <circle cx="68" cy="8" r="1.25" fill={stroke} />
      </svg>
      <div className={`h-px flex-1 ${lineClass}`} />
    </div>
  );
}

/**
 * Subtle corner Kolam lattice accent for framed deep-green / white photography.
 */
export function KolamCorner({
  position = 'tl',
  tone = 'light',
}: {
  position?: 'tl' | 'tr' | 'bl' | 'br';
  tone?: 'dark' | 'light';
}) {
  const stroke = tone === 'light' ? 'rgba(255,255,255,0.42)' : 'rgba(14,56,35,0.28)';
  const posClasses: Record<string, string> = {
    tl: 'top-4 left-4 rotate-0',
    tr: 'top-4 right-4 rotate-90',
    br: 'bottom-4 right-4 rotate-180',
    bl: 'bottom-4 left-4 -rotate-90',
  };

  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      className={`pointer-events-none absolute ${posClasses[position]}`}
      aria-hidden="true"
    >
      <path d="M1 24V1H24" stroke={stroke} strokeWidth="1.1" />
      <path d="M6 15V6H15" stroke={stroke} strokeWidth="0.9" />
      <circle cx="10.5" cy="10.5" r="1.25" fill={stroke} />
    </svg>
  );
}

/**
 * Minimal architectural banana-leaf emblem for brand footer & fallbacks.
 */
export function BananaLeafEmblem({
  className = 'w-6 h-6',
  stroke = 'currentColor',
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 27C5 14.5 12.5 5.5 27 5C26 19.5 17.5 27 5 27Z"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M5 27L24 8"
        stroke={stroke}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path d="M11 21L10 14.5" stroke={stroke} strokeWidth="0.95" strokeLinecap="round" />
      <path d="M16 16L15 9.5" stroke={stroke} strokeWidth="0.95" strokeLinecap="round" />
      <path d="M11 21L17.5 22" stroke={stroke} strokeWidth="0.95" strokeLinecap="round" />
      <path d="M16 16L22.5 17" stroke={stroke} strokeWidth="0.95" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Delicate repeating kolam-inspired lattice band between major sections.
 */
export function KolamBand({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const bg = tone === 'light' ? 'bg-white' : 'bg-[#061F12]';
  const dot = tone === 'light' ? 'kolam-border-light' : 'kolam-border-dark';
  const rule = tone === 'light' ? 'border-[#DCE7E0]' : 'border-white/10';

  return (
    <div
      className={`h-4 w-full ${bg} border-y ${rule} relative overflow-hidden`}
      aria-hidden="true"
    >
      <div className={`absolute inset-0 ${dot}`} />
    </div>
  );
}
