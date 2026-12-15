/*
 * Line drawings in the style of patent figures. Decorative only.
 * Stroke is `currentColor` (ink); one detail per figure uses the signal color.
 */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

const signal = { ...stroke, stroke: "var(--signal)", strokeWidth: 1.75 };

function Ref({ x, y, tx, ty, n }: { x: number; y: number; tx: number; ty: number; n: string }) {
  return (
    <g>
      <path d={`M${x} ${y} Q ${(x + tx) / 2} ${ty} ${tx} ${ty}`} {...stroke} strokeWidth={0.9} />
      <text
        x={tx + (tx > x ? 4 : -4)}
        y={ty + 3.5}
        textAnchor={tx > x ? "start" : "end"}
        fontSize="10"
        fontFamily="var(--font-mono)"
        fill="currentColor"
      >
        {n}
      </text>
    </g>
  );
}

/* FIG. 1 - frequency response, the hero figure */
export function ResponseCurve() {
  const xs = [
    { x: 40, l: "20" },
    { x: 118, l: "100" },
    { x: 228, l: "1k" },
    { x: 338, l: "10k" },
    { x: 372, l: "20k" },
  ];
  const ys = [
    { y: 52, l: "+10" },
    { y: 132, l: "0" },
    { y: 212, l: "-10" },
  ];
  return (
    <svg viewBox="0 0 400 260" className="w-full h-auto" aria-hidden="true" focusable="false">
      {/* axes */}
      <path d="M40 20 V232 H380" {...stroke} />
      {xs.map((t) => (
        <g key={t.l}>
          <path d={`M${t.x} 232 v5`} {...stroke} />
          <text x={t.x} y="250" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor">
            {t.l}
          </text>
        </g>
      ))}
      {ys.map((t) => (
        <g key={t.l}>
          <path d={`M35 ${t.y} h5`} {...stroke} />
          <text x="30" y={t.y + 3.5} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor">
            {t.l}
          </text>
        </g>
      ))}
      <text x="380" y="226" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor">
        Hz
      </text>
      <text x="44" y="28" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor">
        dB SPL
      </text>
      {/* reference line */}
      <path d="M40 132 H380" {...stroke} strokeDasharray="2 4" opacity={0.6} />
      {/* measured response (ink) */}
      <path
        d="M40 168 C 70 120, 96 98, 128 102 S 190 128, 228 130 S 280 126, 300 112 S 326 96, 338 118 S 360 190, 378 214"
        {...stroke}
        opacity={0.55}
      />
      {/* target response (signal), draws in once */}
      <path
        className="draw"
        pathLength={1}
        d="M40 150 C 70 112, 100 104, 130 110 S 196 130, 228 132 S 282 128, 302 118 S 326 106, 338 122 S 360 168, 378 196"
        {...signal}
      />
      <Ref x={300} y={118} tx={330} ty={60} n="10" />
      <Ref x={130} y={103} tx={98} ty={56} n="12" />
    </svg>
  );
}

/* Modular acoustic systems */
export function FigModular() {
  return (
    <svg viewBox="0 0 200 140" className="w-full h-auto" aria-hidden="true" focusable="false">
      <rect x="46" y="22" width="64" height="96" {...stroke} />
      <rect x="110" y="40" width="44" height="60" {...stroke} />
      <circle cx="78" cy="52" r="16" {...stroke} />
      <circle cx="78" cy="52" r="6" {...stroke} />
      <circle cx="78" cy="94" r="10" {...stroke} />
      <path d="M110 62 h-6 v16 h6" {...signal} />
      <circle cx="132" cy="70" r="9" {...stroke} />
      <Ref x={46} y={30} tx={24} ty={18} n="20" />
      <Ref x={154} y={46} tx={176} ty={30} n="22" />
      <Ref x={104} y={70} tx={176} ty={118} n="24" />
    </svg>
  );
}

/* Active noise reduction earphone */
export function FigAnr() {
  return (
    <svg viewBox="0 0 200 140" className="w-full h-auto" aria-hidden="true" focusable="false">
      <path d="M70 40 C 100 30, 128 46, 128 72 C 128 98, 100 112, 74 104 C 52 96, 46 52, 70 40 Z" {...stroke} />
      <path d="M126 64 h22 a6 6 0 0 1 0 16 h-22" {...stroke} />
      <circle cx="84" cy="72" r="14" {...stroke} />
      <circle cx="62" cy="58" r="3" {...signal} />
      <path d="M40 46 q -8 12 0 24 M30 40 q -12 18 0 36" {...stroke} opacity={0.6} />
      <path d="M160 60 q 8 12 0 24" {...signal} />
      <Ref x={84} y={58} tx={108} ty={20} n="30" />
      <Ref x={62} y={56} tx={36} ty={110} n="32" />
      <Ref x={162} y={72} tx={182} ty={110} n="34" />
    </svg>
  );
}

/* Integration of sensors into earphones */
export function FigSensor() {
  return (
    <svg viewBox="0 0 200 140" className="w-full h-auto" aria-hidden="true" focusable="false">
      <path d="M60 46 C 92 34, 124 50, 124 76 C 124 102, 94 114, 66 106 C 44 98, 38 58, 60 46 Z" {...stroke} />
      <path d="M122 70 c 14 0, 24 6, 24 14 c 0 8, -10 12, -24 10" {...stroke} />
      <rect x="132" y="78" width="9" height="9" {...signal} />
      <path d="M58 76 h40 M58 84 h28" {...stroke} opacity={0.6} />
      <Ref x={136} y={78} tx={170} ty={34} n="40" />
      <Ref x={70} y={46} tx={40} ty={22} n="42" />
      <Ref x={86} y={84} tx={60} ty={126} n="44" />
    </svg>
  );
}

/* T-shaped joint in a headphone cord */
export function FigJoint() {
  return (
    <svg viewBox="0 0 200 140" className="w-full h-auto" aria-hidden="true" focusable="false">
      <path d="M30 40 C 60 40, 70 56, 86 62" {...stroke} />
      <path d="M170 40 C 140 40, 130 56, 114 62" {...stroke} />
      <path d="M100 82 V 128" {...stroke} />
      <path d="M84 58 h32 v12 h-10 v14 h-12 v-14 h-10 z" {...signal} />
      <Ref x={116} y={62} tx={150} ty={92} n="50" />
      <Ref x={40} y={40} tx={26} ty={74} n="52" />
      <Ref x={100} y={116} tx={64} ty={118} n="54" />
    </svg>
  );
}
