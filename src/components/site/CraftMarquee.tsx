import { CATEGORIES } from "../../lib/brand";

const PATTERNS = ["tape-stripe", "tape-dot", "tape-gingham", "tape-wave", "tape-grid", "tape-candy"];
const TILT = [-1.6, 1.2, -0.7, 1.8, -1.3, 0.9];

/** A run of torn paper-tape strips, one per product. */
export function CraftMarquee() {
  const run = [...CATEGORIES, ...CATEGORIES];
  // Patterns restart with each set of categories so the loop has no visible jump
  const pick = <T,>(list: T[], i: number) => list[(i % CATEGORIES.length) % list.length];
  return (
    <div className="marquee-shell relative overflow-hidden bg-linen py-5" aria-hidden="true">
      <div className="marquee-track">
        {[...run, ...run].map((label, i) => (
          <span
            key={i}
            className="tape-shadow -mr-2 shrink-0"
            style={{ transform: `rotate(${pick(TILT, i)}deg)`, zIndex: i % 2 }}
          >
            <span className={`tape ${pick(PATTERNS, i)}`}>
              <span className="tape-label">{label}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
