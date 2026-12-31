import Link from "next/link";
import { BRAND } from "../../lib/brand";
import { LANDING_PAGES, LANDING_SLUGS } from "../../lib/landing";
import type { InfoSlug, SectionSlug } from "../../lib/sections";
import { OrderButton } from "./OrderPanel";
import { NavLink } from "./SectionLink";
import { StoryWordmark } from "./StoryWordmark";

/** Icing running down from the section above: [gap, drip width, drip length]. */
const DRIPS = [
  [30, 62, 24],
  [34, 48, 58],
  [40, 70, 14],
  [30, 54, 72],
  [44, 46, 32],
  [30, 74, 48],
  [38, 50, 10],
  [34, 60, 80],
  [42, 48, 34],
  [30, 72, 18],
  [36, 52, 62],
  [40, 58, 26],
  [32, 46, 52],
  [44, 68, 14],
  [30, 56, 68],
  [36, 50, 30],
];
const DRIP_WIDTH = DRIPS.reduce((sum, [gap, width]) => sum + gap + width, 0);
/** How far the pink coat sits below the pale one. */
const COAT = 42;
/**
 * The pale coat on top: [left, right, lowest point]. Long drips run down inside a long pink
 * one, off centre. Short ones cross the arches between them, so they stop at 36 to stay on pink.
 */
const TOP_DRIPS = [
  [66, 104, 36],
  [134, 164, 84],
  [236, 270, 50],
  [326, 356, 102],
  [446, 486, 36],
  [512, 542, 70],
  [640, 676, 36],
  [700, 730, 108],
  [818, 856, 36],
  [984, 1012, 86],
  [1100, 1138, 36],
  [1166, 1190, 66],
  [1290, 1328, 36],
  [1352, 1382, 94],
];
const PINK_PATH = "M0 0V26" + DRIPS.map(([g, w, d]) => `a${g / 2} ${g / 2} 0 0 1 ${g} 0v${d}a${w / 2} ${w / 2} 0 0 0 ${w} 0v${-d}`).join("") + "V0Z";
/** Highest point of the pale coat's edge between two drips. */
const CREST = 4;
/**
 * Each stretch between drips is a dome. It rolls into a long drip through a deep rounded
 * shoulder, and into a short one through a single S-curve, so no dip starts at a hard corner.
 */
const PALE_PATH =
  "M0 0V16" +
  TOP_DRIPS.map(([l, r, low], i) => {
    const before = (l - (i ? TOP_DRIPS[i - 1][1] : 0)) / 2;
    const after = ((TOP_DRIPS[i + 1]?.[0] ?? DRIP_WIDTH) - r) / 2;
    const start = i ? "" : `A${before} ${16 - CREST} 0 0 1 ${l - before} ${CREST}`;
    const radius = (r - l) / 2;
    if (low <= 36) {
      const middle = l + radius;
      return `${start}C${l} ${CREST} ${l} ${low} ${middle} ${low}C${r} ${low} ${r} ${CREST} ${r + after} ${CREST}`;
    }
    const inDepth = Math.min(30, before * 1.1);
    const outDepth = Math.min(30, after * 1.1);
    return (
      `${start}A${before} ${inDepth} 0 0 1 ${l} ${CREST + inDepth}V${low - radius}` +
      `A${radius} ${radius} 0 0 0 ${r} ${low - radius}V${CREST + outDepth}` +
      `A${after} ${outDepth} 0 0 1 ${r + after} ${CREST}`
    );
  }).join("") +
  `A${(DRIP_WIDTH - TOP_DRIPS[TOP_DRIPS.length - 1][1]) / 2} ${16 - CREST} 0 0 1 ${DRIP_WIDTH} 16V0Z`;
/** A small shine near the tip of each long pink drip. */
const SHINE = DRIPS.map(([gap, , length], i) => {
  const left = DRIPS.slice(0, i).reduce((sum, [g, w]) => sum + g + w, gap);
  return length >= 40 ? `M${left + 11} ${COAT + 10 + length}v16` : "";
}).join("");

const LINKS: (SectionSlug | InfoSlug)[] = ["what-we-make", "faqs", "how-it-works", "who-we-are"];

const linkClass = "w-fit underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#8A4450] text-[#FFF3EA]">
      <svg viewBox={`0 0 ${DRIP_WIDTH} 188`} className="block h-auto w-full min-w-[860px]" aria-hidden="true">
        {/* Each coat has a darker copy just under it, so it looks thick */}
        <path d={PINK_PATH} transform={`translate(0 ${COAT + 6})`} fill="#743843" />
        <rect width={DRIP_WIDTH} height={COAT + 1} fill="#E3A0AB" />
        <path d={PINK_PATH} transform={`translate(0 ${COAT})`} fill="#E3A0AB" />
        <path d={SHINE} stroke="#F8D3D9" strokeWidth="6" strokeLinecap="round" />
        <path d={PALE_PATH} transform="translate(0 5)" fill="#CF8391" />
        <path d={PALE_PATH} fill="#F5E6E4" />
      </svg>

      <div className="mx-auto grid max-w-[1160px] gap-8 px-5 pt-1 sm:px-8 sm:grid-cols-3 md:grid-cols-[1.7fr_1fr_1fr_1fr]">
        <div className="sm:col-span-3 md:col-span-1">
          <p className="font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.02em]">
            Your Memories.
            <br />
            Our Creation.
          </p>
          <OrderButton className="btn-press mt-5 inline-flex h-12 items-center rounded-full bg-[#FFF3EA] px-7 text-[16px] font-semibold text-graphite hover:bg-white">
            Start an order
          </OrderButton>
        </div>
        <nav aria-label="Gifts" className="flex flex-col gap-2 text-[16px]">
          {LANDING_SLUGS.map((slug) => (
            <Link key={slug} href={`/${slug}`} className={linkClass}>
              {LANDING_PAGES[slug].label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-[16px]">
          {LINKS.map((l) => (
            <NavLink key={l} to={l} className={linkClass} />
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-[16px]">
          {BRAND.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className={linkClass}>
              {p.display}
            </a>
          ))}
          <a href={`mailto:${BRAND.email}`} className={linkClass}>
            {BRAND.email}
          </a>
          <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {BRAND.instagramHandle}
          </a>
          <span>{BRAND.location}</span>
        </div>
      </div>

      <div className="px-3 pb-10 pt-6 sm:px-5">
        <StoryWordmark className="block w-full" />
      </div>
      <p className="absolute inset-x-0 bottom-0 bg-[#6F3540] px-5 py-2.5 text-right text-[13px] sm:px-8">Designed by Anay</p>
    </footer>
  );
}
