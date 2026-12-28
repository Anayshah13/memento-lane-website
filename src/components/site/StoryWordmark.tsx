/**
 * The name with a few letters telling a gift's story: printed (M), made into a
 * cake topper (t), wrapped (n) and loved (e). x positions follow Fraunces' own
 * letter widths at 210 units.
 */

const HEART = "M0 9C-13 0-15-9-9-13-5-16-1-14 0-10 1-14 5-16 9-13 15-9 13 0 0 9Z";
const CREAM = "#FFF3EA";
const BASE = 250;

const LETTER = { fontSize: 210, fontWeight: 600, style: { fontFamily: "var(--font-display)" } };

/** A letter with a darker copy stepped behind it, so it looks printed thick. */
function Solid({ x, y = BASE, fill, side, children }: { x: number; y?: number; fill: string; side: string; children: string }) {
  return (
    <>
      {[8, 6, 4, 2].map((o) => (
        <text key={o} {...LETTER} x={x + o} y={y + o * 0.4} fill={side}>{children}</text>
      ))}
      <text {...LETTER} x={x} y={y} fill={fill}>{children}</text>
    </>
  );
}

export function StoryWordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 52 1535 199" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="wm-filament" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9CFC0" />
          <stop offset="0.5" stopColor="#F3B3BC" />
          <stop offset="1" stopColor="#E08E9C" />
        </linearGradient>
        <pattern id="wm-lines" width="10" height="5.500" patternUnits="userSpaceOnUse">
          <rect width="10" height="1.400" fill="#fff" fillOpacity="0.4" />
          <rect y="4" width="10" height="1.500" fill="#8A3F4D" fillOpacity="0.38" />
        </pattern>
        <pattern id="wm-wrap" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="22" height="22" fill={CREAM} />
          <rect width="11" height="22" fill="#F0B4BD" />
        </pattern>
        <clipPath id="wm-printed">
          <rect className="wm-rise" x="14" y="165" width="215" height="165" />
        </clipPath>
        <clipPath id="wm-n">
          <text {...LETTER} x="1271" y={BASE}>n</text>
        </clipPath>
      </defs>

      {/* Letters that just hold the word together */}
      <g fill={CREAM}>
        <text {...LETTER} x="217" y={BASE}>e</text>
        <text {...LETTER} x="329" y={BASE}>m</text>
        <text {...LETTER} x="530" y={BASE}>e</text>
        <text {...LETTER} x="642" y={BASE}>n</text>
        <text {...LETTER} x="893" y={BASE}>o</text>
        <text {...LETTER} x="1020" y={BASE}>L</text>
        <text {...LETTER} x="1153" y={BASE}>a</text>
        <text {...LETTER} x="1406" y={BASE}>e</text>
      </g>

      {/* M: printed layer by layer. The clip and the print head rise together. */}
      <text {...LETTER} x="22" y={BASE} fill={CREAM} fillOpacity="0.28">M</text>
      <g clipPath="url(#wm-printed)">
        <g className="wm-print">
          {[7, 5, 3, 1].map((o) => (
            <text key={o} {...LETTER} x={22 + o} y={BASE} fill="#B55F6E">M</text>
          ))}
          <text {...LETTER} x="22" y={BASE} fill="url(#wm-filament)">M</text>
          <text {...LETTER} x="22" y={BASE} fill="url(#wm-lines)">M</text>
        </g>
      </g>
      <g className="wm-rise">
        <g className="wm-head">
          <rect x="16" y="124" width="202" height="5" rx="2.500" fill="#5C9E8A" />
          <rect x="16" y="133" width="202" height="5" rx="2.500" fill="#81B9A6" />
          <g className="wm-nozzle">
            <rect x="24" y="118" width="34" height="28" rx="6" fill="#DDF0EA" />
            <circle cx="41" cy="132" r="7.500" fill="#4F8F7C" />
            <circle cx="41" cy="132" r="2.500" fill="#DDF0EA" />
            <path d="M32 146h18v5l-6.500 12h-5L32 151Z" fill="#E8B96A" />
            <circle cx="41" cy="165" r="3.500" fill="#FFE3A8" />
          </g>
        </g>
      </g>

      {/* t: the topper on a cake */}
      <path d="M818 190v24M846 190v24" stroke={CREAM} strokeWidth="6" />
      <Solid x={791} y={194} fill="#F4D08A" side="#C08F43">t</Solid>
      <path d="M775 212h114v39H775Z" fill="#E9A3AE" />
      <path d="M775 236h114v15H775Z" fill="#81B9A6" />
      <path d="M770 210q0-8 8-8h108q8 0 8 8v12c0 9-13 9-13 0 0-6-10-6-10 0v7c0 9-14 9-14 0v-6c0-7-11-7-11 0v2c0 9-14 9-14 0v-3c0-6-11-6-11 0v8c0 9-14 9-14 0v-7c0-7-11-7-11 0 0 8-16 8-16 0Z" fill={CREAM} />

      {/* n: wrapped, with a bow */}
      <text {...LETTER} x="1271" y={BASE} fill="url(#wm-wrap)">n</text>
      <rect x="1265" y="190" width="145" height="17" fill="#D9775A" clipPath="url(#wm-n)" />
      <g transform="translate(1340 142)" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-4 4-26 30M4 4 26 30" stroke="#D9775A" strokeWidth="10" />
        <path d="M0 0C-14-34-48-40-50-16-51 6-20 8 0 0ZM0 0C14-34 48-40 50-16 51 6 20 8 0 0Z" fill="#B9583D" stroke="#E58F73" strokeWidth="9" />
        <rect x="-10" y="-11" width="20" height="22" rx="7" fill="#F0A98C" />
      </g>

      {/* e: it has arrived */}
      <g fill="#F0B4BD">
        <path d={HEART} transform="translate(1462 120) scale(1.7)" />
        <path d={HEART} transform="translate(1501 82) rotate(14) scale(1.15)" fill="#F4D08A" />
        <path d={HEART} transform="translate(1448 66) rotate(-12) scale(0.9)" fill="#81B9A6" />
      </g>
    </svg>
  );
}
