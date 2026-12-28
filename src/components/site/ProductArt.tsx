import type { ReactNode } from "react";
import type { ProductId } from "../../lib/brand";

/**
 * Illustrations of what we print. Everything is drawn in a 240 x 240 box, with a
 * darker copy offset underneath to give each piece a printed thickness.
 */

const HEART = "M0 9C-13 0-15-9-9-13-5-16-1-14 0-10 1-14 5-16 9-13 15-9 13 0 0 9Z";

/** Lettering on a backing plate that hugs the letters, like our real keychains. */
function PlateText({
  children,
  x,
  y,
  size,
  plate,
  side,
  fill = "#FFFAF8",
  pad = 24,
  font = "var(--font-display)",
}: {
  children: string;
  x: number;
  y: number;
  size: number;
  plate: string;
  side: string;
  fill?: string;
  pad?: number;
  font?: string;
}) {
  const base = {
    x,
    y,
    textAnchor: "middle" as const,
    fontSize: size,
    fontWeight: 700,
    style: { fontFamily: font },
  };
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <text {...base} y={y + 6} fill={side} stroke={side} strokeWidth={pad}>{children}</text>
      <text {...base} fill={plate} stroke={plate} strokeWidth={pad}>{children}</text>
      <text {...base} y={y + 2.5} fill="#2c2c2c" fillOpacity="0.25">{children}</text>
      <text {...base} fill={fill}>{children}</text>
    </g>
  );
}

function CakeTopper() {
  return (
    <>
      <ellipse cx="120" cy="215" rx="96" ry="13" fill="#D9C3B3" />
      <ellipse cx="120" cy="211" rx="96" ry="13" fill="#FFFAF8" />
      <path d="M44 150v52c0 9 34 16 76 16s76-7 76-16v-52Z" fill="#D98F9A" />
      <path d="M44 184v13c0 9 34 16 76 16s76-7 76-16v-13c0 9-34 16-76 16s-76-7-76-16Z" fill="#81B9A6" />
      <path
        d="M44 148v18c0 10 14 10 14 0 0-7 13-6 13 1v13c0 10 15 10 15 0v-9c0-8 14-7 14 0v18c0 10 16 10 16 0v-16c0-8 14-8 14 0v8c0 10 15 10 15 0v-9c0-8 14-8 14 0v14c0 10 15 9 15 0v-16c0-7 12-7 12 0 0 7 10 6 10-3v-19Z"
        fill="#FFF3EA"
      />
      <ellipse cx="120" cy="148" rx="76" ry="17" fill="#FFFAF8" />
      <path d="M86 100v50M154 100v50" stroke="#2E6056" strokeWidth="7" strokeLinecap="round" />
      <PlateText x={120} y={82} size={58} plate="#2E6056" side="#1D443C" pad={30} font="var(--font-script)">
        Riya
      </PlateText>
      <PlateText x={120} y={117} size={19} plate="#B85D43" side="#8A412C" pad={14}>
        turns five
      </PlateText>
      <g transform="translate(187 34) rotate(14) scale(1.15)">
        <path d={HEART} transform="translate(0 3)" fill="#A65C66" />
        <path d={HEART} fill="#E9A3AE" />
      </g>
    </>
  );
}

function NameEmblem() {
  const letter = { x: 120, y: 200, textAnchor: "middle" as const, fontSize: 232, fontWeight: 700, style: { fontFamily: "var(--font-display)" } };
  const name = { x: 118, y: 158, textAnchor: "middle" as const, fontSize: 82, style: { fontFamily: "var(--font-script)" } };
  return (
    <>
      <ellipse cx="124" cy="206" rx="92" ry="9" fill="#2c2c2c" opacity="0.1" />
      {[12, 9, 6, 3].map((o) => (
        <text key={o} {...letter} x={120 + o} y={200 + o * 0.5} fill="#1D443C">A</text>
      ))}
      <text {...letter} fill="#2E6056">A</text>
      <g strokeLinejoin="round">
        {[9, 6, 3].map((o) => (
          <text key={o} {...name} x={118 + o * 0.6} y={158 + o} fill="#A65C66" stroke="#A65C66" strokeWidth="1.5">Anvi</text>
        ))}
        <text {...name} fill="#F0B4BD" stroke="#F0B4BD" strokeWidth="1.5">Anvi</text>
      </g>
    </>
  );
}

function Keychain() {
  return (
    <g transform="rotate(-9 120 120)">
      <circle cx="35" cy="84" r="25" fill="none" stroke="#9A8A7E" strokeWidth="7" />
      <circle cx="35" cy="82" r="25" fill="none" stroke="#CDBFB3" strokeWidth="6" />
      <circle cx="42" cy="121" r="15" fill="none" stroke="#8A412C" strokeWidth="13" />
      <circle cx="42" cy="115" r="15" fill="none" stroke="#C9694D" strokeWidth="13" />
      <PlateText x={138} y={138} size={56} plate="#C9694D" side="#8A412C" pad={32}>
        Kabir
      </PlateText>
      <g transform="translate(200 176) scale(1.7)">
        <path d={HEART} transform="translate(0 3)" fill="#5C9382" />
        <path d={HEART} fill="#8FC7B4" />
      </g>
    </g>
  );
}

function CustomPrint() {
  const arms = [
    "M92 128C62 120 46 134 24 122",
    "M90 142C62 152 52 176 26 174",
    "M104 152C96 178 82 188 78 212",
    "M136 152C144 178 158 188 162 212",
    "M150 142C178 152 188 176 214 174",
    "M148 128C178 120 194 134 216 122",
  ];
  return (
    <>
      <ellipse cx="120" cy="212" rx="86" ry="9" fill="#2c2c2c" opacity="0.08" />
      <g fill="none" strokeLinecap="round">
        {arms.map((d) => <path key={d} d={d} transform="translate(0 6)" stroke="#D4806A" strokeWidth="19" />)}
        {arms.map((d) => <path key={d} d={d} stroke="#4F8F7C" strokeWidth="21" />)}
        {arms.map((d) => <path key={d} d={d} stroke="#81B9A6" strokeWidth="21" strokeLinecap="butt" strokeDasharray="11 3" />)}
      </g>
      <path d="M62 86c0-36 24-62 58-62s58 26 58 62c0 26-10 40-16 56-6 15-78 15-84 0-6-16-16-30-16-56Z" fill="#5C9E8A" />
      <path d="M62 82c0-34 24-58 58-58s58 24 58 58c0 26-10 38-16 53-6 14-78 14-84 0-6-15-16-27-16-53Z" fill="#81B9A6" />
      <path d="M80 72c3-16 13-27 27-31" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="7" strokeLinecap="round" />
      <circle cx="98" cy="102" r="16" fill="#FFFAF8" />
      <circle cx="142" cy="102" r="16" fill="#FFFAF8" />
      <circle cx="101" cy="105" r="8.5" fill="#2c2c2c" />
      <circle cx="139" cy="105" r="8.5" fill="#2c2c2c" />
      <circle cx="104" cy="102" r="2.6" fill="#fff" />
      <circle cx="142" cy="102" r="2.6" fill="#fff" />
      <path d="M111 126q9 8 18 0" fill="none" stroke="#2c2c2c" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="80" cy="122" rx="8" ry="5" fill="#E9A3AE" />
      <ellipse cx="160" cy="122" rx="8" ry="5" fill="#E9A3AE" />
    </>
  );
}

function Tray() {
  return (
    <>
      <ellipse cx="120" cy="186" rx="98" ry="22" fill="#2c2c2c" opacity="0.08" />
      <g fill="none" strokeLinecap="round" strokeWidth="32" strokeDasharray="0 26.2">
        <ellipse cx="120" cy="158" rx="88" ry="44" stroke="#A65C66" />
        <ellipse cx="120" cy="147" rx="88" ry="44" stroke="#E9A9B2" />
      </g>
      <ellipse cx="120" cy="148" rx="86" ry="42" fill="#D98F9A" />
      <ellipse cx="120" cy="153" rx="80" ry="36" fill="#F3C5CB" />
      {/* Ring */}
      <ellipse cx="86" cy="142" rx="17" ry="20" fill="none" stroke="#C99A55" strokeWidth="6" />
      <path d="M76 116 86 104 96 116 86 126Z" fill="#CFE9E0" stroke="#81B9A6" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Key */}
      <g transform="translate(140 158) rotate(-16)">
        <path d="M10 0h46M42 0v11M52 0v9" stroke="#8F7868" strokeWidth="6" strokeLinecap="round" />
        <circle r="11" fill="none" stroke="#8F7868" strokeWidth="6.5" />
      </g>
      {/* Pearls */}
      <circle cx="122" cy="134" r="7" fill="#FFFAF8" />
      <circle cx="137" cy="129" r="6" fill="#FFF3EA" />
      <circle cx="116" cy="170" r="6" fill="#FFFAF8" />
    </>
  );
}

function Memorabilia() {
  return (
    <>
      <ellipse cx="120" cy="214" rx="74" ry="9" fill="#2c2c2c" opacity="0.1" />
      <path d="M58 196h124l8 18H50Z" fill="#5E4A40" />
      <rect x="54" y="188" width="132" height="13" rx="6" fill="#7A6255" />
      <ellipse cx="126" cy="108" rx="74" ry="88" fill="#8A412C" />
      <ellipse cx="120" cy="106" rx="74" ry="88" fill="#F6DDD2" />
      <ellipse cx="120" cy="106" rx="64" ry="78" fill="#C9694D" />
      {/* Paw, raised off the medallion */}
      {[
        { t: "translate(3 4)", f: "#8A412C" },
        { t: "translate(0 0)", f: "#FFF3EA" },
      ].map(({ t, f }) => (
        <g key={f} transform={t} fill={f}>
          <path d="M120 88c18 0 32 18 32 32 0 12-9 16-17 14-6-2-10-3-15-3s-9 1-15 3c-8 2-17-2-17-14 0-14 14-32 32-32Z" />
          <ellipse cx="85" cy="89" rx="9" ry="13" transform="rotate(-24 85 89)" />
          <ellipse cx="106" cy="69" rx="10" ry="14" transform="rotate(-8 106 69)" />
          <ellipse cx="134" cy="69" rx="10" ry="14" transform="rotate(8 134 69)" />
          <ellipse cx="155" cy="89" rx="9" ry="13" transform="rotate(24 155 89)" />
        </g>
      ))}
      <text x="120" y="164" textAnchor="middle" fontSize="23" fontWeight="600" fill="#FFF3EA" style={{ fontFamily: "var(--font-display)" }}>
        Bruno
      </text>
    </>
  );
}

function Ornament() {
  const jumper =
    "M84 62 60 70Q44 76 38 96L22 166Q20 176 30 179L52 185Q61 187 64 178L74 140V196Q74 206 84 206H156Q166 206 166 196V140L176 178Q179 187 188 185L210 179Q220 176 218 166L202 96Q196 76 180 70L156 62Q120 84 84 62Z";
  return (
    <>
      <circle cx="120" cy="38" r="15" fill="none" stroke="#CDBFB3" strokeWidth="6" />
      <path d={jumper} transform="translate(4 7)" fill="#7E3F49" />
      <path d={jumper} fill="#C9626F" />
      <path d="M84 62Q120 84 156 62L152 49Q120 64 88 49Z" fill="#FFF3EA" stroke="#FFF3EA" strokeWidth="4" strokeLinejoin="round" />
      <path d="M76 104l11-11 11 11 11-11 11 11 11-11 11 11 11-11 11 11" fill="none" stroke="#FFF3EA" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M78 192h84" stroke="#FFF3EA" strokeWidth="6" strokeLinecap="round" strokeDasharray="0.1 12" />
      <path d="M27 160l36 10M213 160l-36 10" stroke="#FFF3EA" strokeWidth="6" strokeLinecap="round" />
      <text x="120" y="158" textAnchor="middle" fontSize="40" fontWeight="700" fill="#FFF3EA" style={{ fontFamily: "var(--font-display)" }}>
        Tara
      </text>
    </>
  );
}

function Medallion() {
  const star = "M0-9 2.500-2.500 9 0 2.500 2.500 0 9-2.500 2.500-9 0-2.500-2.500Z";
  return (
    <>
      <ellipse cx="124" cy="222" rx="66" ry="8" fill="#2c2c2c" opacity="0.1" />
      <circle cx="126" cy="124" r="94" fill="#1D443C" />
      <circle cx="120" cy="118" r="94" fill="#2E6056" />
      <circle cx="120" cy="118" r="80" fill="none" stroke="#E8B96A" strokeWidth="5" strokeDasharray="0.1 14" strokeLinecap="round" />
      {/* Leo, drawn as its constellation */}
      <path d="M150 58 128 66 122 88 138 104 178 118 172 140 88 132 74 112 138 104" fill="none" stroke="#81B9A6" strokeWidth="3.5" strokeLinejoin="round" />
      {[[150, 58, 1], [128, 66, 0.9], [122, 88, 1], [138, 104, 1.3], [178, 118, 1], [172, 140, 1.1], [88, 132, 1], [74, 112, 1.5]].map(([x, y, s]) => (
        <path key={`${x}-${y}`} d={star} transform={`translate(${x} ${y}) scale(${s * 1.3})`} fill="#F4D08A" />
      ))}
      <text x="120" y="180" textAnchor="middle" fontSize="36" fontWeight="700" fill="#FFF3EA" style={{ fontFamily: "var(--font-display)" }}>
        Leo
      </text>
    </>
  );
}

const ART: Record<ProductId, () => ReactNode> = {
  "cake-topper": CakeTopper,
  "name-emblem": NameEmblem,
  keychain: Keychain,
  "custom-print": CustomPrint,
  tray: Tray,
  memorabilia: Memorabilia,
  ornament: Ornament,
  medallion: Medallion,
};

export function ProductArt({ id, className = "" }: { id: ProductId; className?: string }) {
  const Art = ART[id];
  return (
    <svg viewBox="0 0 240 240" className={`overflow-visible ${className}`} aria-hidden="true">
      <Art />
    </svg>
  );
}

/** The studio teddy, with faint print layers. */
export function Bear({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 290" className={className} aria-hidden="true">
      <defs>
        <pattern id="bear-layers" width="8" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 4.5h8" stroke="#7A4A35" strokeOpacity="0.13" strokeWidth="1.2" />
        </pattern>
      </defs>
      <ellipse cx="130" cy="274" rx="98" ry="11" fill="#2c2c2c" opacity="0.1" />
      {["#D9A284", "url(#bear-layers)"].map((fill) => (
        <g key={fill} fill={fill}>
          <circle cx="72" cy="42" r="28" />
          <circle cx="188" cy="42" r="28" />
          <ellipse cx="52" cy="184" rx="22" ry="42" transform="rotate(28 52 184)" />
          <ellipse cx="208" cy="184" rx="22" ry="42" transform="rotate(-28 208 184)" />
          <ellipse cx="130" cy="204" rx="74" ry="70" />
        </g>
      ))}
      <circle cx="72" cy="42" r="15" fill="#F0B4BD" />
      <circle cx="188" cy="42" r="15" fill="#F0B4BD" />
      <ellipse cx="130" cy="212" rx="48" ry="46" fill="#F6E3D6" />
      {["#D9A284", "url(#bear-layers)"].map((fill) => (
        <g key={fill} fill={fill}>
          <ellipse cx="70" cy="250" rx="33" ry="29" />
          <ellipse cx="190" cy="250" rx="33" ry="29" />
          <ellipse cx="130" cy="88" rx="80" ry="70" />
        </g>
      ))}
      <ellipse cx="70" cy="253" rx="18" ry="16" fill="#F0B4BD" />
      <ellipse cx="190" cy="253" rx="18" ry="16" fill="#F0B4BD" />
      <ellipse cx="130" cy="108" rx="34" ry="27" fill="#F6E3D6" />
      <circle cx="98" cy="82" r="8" fill="#2c2c2c" />
      <circle cx="162" cy="82" r="8" fill="#2c2c2c" />
      <circle cx="101" cy="79" r="2.6" fill="#fff" />
      <circle cx="165" cy="79" r="2.6" fill="#fff" />
      <ellipse cx="130" cy="98" rx="10" ry="7" fill="#5E4A40" />
      <path d="M130 104v8M118 115q6 7 12-3 6 10 12 3" fill="none" stroke="#5E4A40" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="76" cy="106" rx="11" ry="7" fill="#F0B4BD" />
      <ellipse cx="184" cy="106" rx="11" ry="7" fill="#F0B4BD" />
      <path d={HEART} transform="translate(130 214) scale(1.9)" fill="#C97E87" />
      {/* Bow tie */}
      <path d="M130 156 100 143q-6 14 0 28ZM130 156l30-13q6 14 0 28Z" fill="#2E6056" stroke="#2E6056" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="130" cy="157" r="9" fill="#81B9A6" />
    </svg>
  );
}
