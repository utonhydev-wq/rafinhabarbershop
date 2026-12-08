interface ArtProps {
  className?: string;
}

/**
 * Architectural corner brackets for editorial cards and frames.
 * Placed inside overflow-hidden containers so strokes never bleed outside.
 */
export function CornerBrackets({
  size = 'w-3 h-3',
  color = 'border-[#D4A154]/55',
}: {
  size?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <span
        className={`absolute left-2.5 top-2.5 ${size} border-l border-t ${color}`}
      />
      <span
        className={`absolute right-2.5 top-2.5 ${size} border-r border-t ${color}`}
      />
      <span
        className={`absolute bottom-2.5 left-2.5 ${size} border-b border-l ${color}`}
      />
      <span
        className={`absolute bottom-2.5 right-2.5 ${size} border-b border-r ${color}`}
      />
    </div>
  );
}

/**
 * Subtle classic barbershop diagonal stripe ribbon (CSS-free inline SVG pattern)
 */
export function BarberStripeRule({ className = 'h-1.5 w-full' }: ArtProps) {
  return (
    <div
      aria-hidden="true"
      className={`barber-diagonal-band overflow-hidden pointer-events-none ${className}`}
    />
  );
}

/**
 * 01. Corte Masculino — Precision Clipper & Guide Comb line-art (stroke-width 1.5)
 */
export function ClipperLineArt({ className = 'w-full h-full' }: ArtProps) {
  return (
    <svg
      viewBox="0 0 180 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle architectural guide lines */}
      <line x1="12" y1="96" x2="168" y2="96" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
      <line x1="12" y1="20" x2="48" y2="20" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
      <circle cx="148" cy="24" r="14" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 3" />

      {/* Precision Barber Clipper */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Clipper body */}
        <path d="M58 46L108 32C113.5 30.5 119 33.8 120.5 39.2L123.5 50C125 55.5 121.8 61.2 116.2 62.7L66.2 76.7C61.2 78.1 56 75.2 54.6 70.2L51.4 58.6C50 53.5 53 47.4 58 46Z" />
        {/* Blade head */}
        <path d="M40 48.5L54 45.5L59.5 65.5L45.5 68.5L40 48.5Z" />
        {/* Fine clipper teeth */}
        <line x1="34" y1="51.5" x2="40.5" y2="50" />
        <line x1="35.3" y1="56.2" x2="41.8" y2="54.7" />
        <line x1="36.6" y1="60.9" x2="43.1" y2="59.4" />
        <line x1="37.9" y1="65.6" x2="44.4" y2="64.1" />
        {/* Side taper lever & detail */}
        <circle cx="71" cy="59" r="3" />
        <line x1="78" y1="57" x2="96" y2="52" strokeOpacity="0.7" />
        <line x1="104" y1="49.5" x2="112" y2="47.3" strokeOpacity="0.5" />
        {/* Cord tail */}
        <path d="M122.5 46.5C132 44 139 48 144 55" strokeOpacity="0.55" />
      </g>

      {/* Minimalist Barber Comb beneath */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.72">
        <path d="M58 84H144" />
        <line x1="66" y1="84" x2="66" y2="92" />
        <line x1="74" y1="84" x2="74" y2="92" />
        <line x1="82" y1="84" x2="82" y2="92" />
        <line x1="90" y1="84" x2="90" y2="92" />
        <line x1="98" y1="84" x2="98" y2="92" />
        <line x1="106" y1="84" x2="106" y2="92" />
        <line x1="114" y1="84" x2="114" y2="92" />
        <line x1="122" y1="84" x2="122" y2="92" />
        <line x1="130" y1="84" x2="130" y2="92" />
        <line x1="138" y1="84" x2="138" y2="92" />
      </g>
    </svg>
  );
}

/**
 * 02. Combo Corte + Barba — Crossed Barber Shears & Straight Razor line-art (stroke-width 1.5)
 */
export function ScissorsAndRazorLineArt({ className = 'w-full h-full' }: ArtProps) {
  return (
    <svg
      viewBox="0 0 180 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle geometric framing */}
      <circle cx="90" cy="56" r="38" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
      <circle cx="90" cy="56" r="28" stroke="currentColor" strokeOpacity="0.09" strokeWidth="1" strokeDasharray="2 4" />
      <line x1="18" y1="56" x2="42" y2="56" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
      <line x1="138" y1="56" x2="162" y2="56" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />

      {/* Barber Shears */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Top blade & bottom blade */}
        <path d="M56 30L114 70" />
        <path d="M56 82L114 42" />
        {/* Pivot screw */}
        <circle cx="85" cy="56" r="2.6" fill="#0B0B0D" />
        {/* Finger rings */}
        <circle cx="122" cy="75" r="7.5" />
        <circle cx="122" cy="37" r="7.5" />
        {/* Finger rest tang */}
        <path d="M129.5 35C134 34 137 32 139 29" strokeOpacity="0.7" />
      </g>

      {/* Straight Razor blade line accent */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.68">
        <path d="M38 24L60 40L56 46L34 30L38 24Z" />
        <line x1="34" y1="86" x2="54" y2="72" />
      </g>
    </svg>
  );
}

/**
 * 03. Barba — Classic Straight Razor & Contour Line-Art (stroke-width 1.5)
 */
export function StraightRazorLineArt({ className = 'w-full h-full' }: ArtProps) {
  return (
    <svg
      viewBox="0 0 180 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle geometric precision rules */}
      <line x1="16" y1="92" x2="164" y2="92" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
      <path d="M24 26H52" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />

      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Straight Razor Steel Blade */}
        <path d="M36 44L104 34L106 47L42 57C37 57.5 34.5 50 36 44Z" />
        {/* Blade bevel hairline */}
        <line x1="42" y1="51" x2="102" y2="41.5" strokeOpacity="0.5" />
        {/* Tang & Pivot */}
        <path d="M105 40.5L118 44" />
        <circle cx="118" cy="44" r="3" />
        {/* Folded Handle */}
        <path d="M118 47L66 80C62.5 82.2 58 80.5 57.2 76.5C56.6 73.6 58 70.6 60.8 69.2L115 41.5" />
        {/* Handle rivets */}
        <circle cx="71" cy="72" r="1.4" fill="currentColor" />
        <circle cx="96" cy="58" r="1.4" fill="currentColor" />
      </g>

      {/* Clean contour arc */}
      <path
        d="M128 30C140 42 142 62 132 78"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
    </svg>
  );
}

/**
 * 04. Acabamento / Pezinho — Fine Contour Trimmer & Precision Guide (stroke-width 1.5)
 */
export function TrimmerLineArt({ className = 'w-full h-full' }: ArtProps) {
  return (
    <svg
      viewBox="0 0 180 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Precision grid ticks */}
      <line x1="20" y1="88" x2="160" y2="88" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
      <line x1="142" y1="22" x2="142" y2="74" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="3 3" />

      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* T-Blade precision detailer */}
        <path d="M44 26H80V34H44V26Z" />
        {/* Fine T-blade teeth */}
        <line x1="48" y1="21" x2="48" y2="26" />
        <line x1="54" y1="21" x2="54" y2="26" />
        <line x1="60" y1="21" x2="60" y2="26" />
        <line x1="66" y1="21" x2="66" y2="26" />
        <line x1="72" y1="21" x2="72" y2="26" />
        <line x1="76" y1="21" x2="76" y2="26" />
        {/* Neck & slim body */}
        <path d="M56 34V43H68V34" />
        <rect x="52" y="43" width="20" height="38" rx="6" />
        {/* Power switch detail */}
        <circle cx="62" cy="55" r="2.5" />
        <line x1="57" y1="67" x2="67" y2="67" strokeOpacity="0.55" />
        <line x1="57" y1="72" x2="67" y2="72" strokeOpacity="0.4" />
      </g>

      {/* Precision contour line guide */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.65">
        <path d="M96 34H130V68" />
        <circle cx="96" cy="34" r="2.2" fill="currentColor" />
        <circle cx="130" cy="68" r="2.2" fill="currentColor" />
        <path d="M104 46H120V60" strokeOpacity="0.38" />
      </g>
    </svg>
  );
}

/**
 * Hero Architectural Backdrop — Geometric grid, fine barber stripes & subtle line-art crest
 */
export function HeroArchitecturalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Centered subtle amber radial depth (zero neon) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 48% at 50% 22%, rgba(212, 161, 84, 0.095) 0%, rgba(11, 11, 13, 0) 72%), radial-gradient(45% 40% at 50% 85%, rgba(255, 255, 255, 0.025) 0%, rgba(11, 11, 13, 0) 70%)',
        }}
      />

      {/* Architectural 1px geometric grid */}
      <div className="architectural-grid absolute inset-0 opacity-70" />

      {/* Subtle film grain overlay */}
      <div className="grain-surface absolute inset-0 opacity-[0.035]" />

      {/* Centered symmetrical SVG geometric compass rings */}
      <svg
        viewBox="0 0 640 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute left-1/2 top-1/2 h-[440px] w-[440px] sm:h-[580px] sm:w-[580px] -translate-x-1/2 -translate-y-1/2 text-[#D4A154]/[0.09]"
      >
        <circle cx="320" cy="320" r="245" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="320"
          cy="320"
          r="192"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <line x1="40" y1="320" x2="600" y2="320" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
        <line x1="320" y1="40" x2="320" y2="600" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
      </svg>

      {/* Bottom fade into canvas */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0B0D] to-transparent" />
    </div>
  );
}
