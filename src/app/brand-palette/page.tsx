import type { Metadata } from "next";
import { CopySwatch } from "../../components/site/CopySwatch";
import { CORE_COLOURS, PAIRINGS, SUPPORTING_COLOURS, contrast } from "../../lib/palette";

export const metadata: Metadata = {
  title: "Brand Palette — Memento Lane",
  description: "The Memento Lane colours, their hex codes and how to pair them.",
  robots: { index: false },
};

/** Desktop drip lengths, so the core colours run down the page like the footer icing. */
const DRIP_HEIGHTS = ["31rem", "25rem", "34rem", "27rem", "32rem", "24rem"];

export default function BrandPalettePage() {
  return (
    <div className="overflow-hidden pb-20">
      <section aria-label="Core colours">
        <ul className="lg:flex lg:h-[34rem] lg:items-start">
          {CORE_COLOURS.map((swatch, i) => (
            <li key={swatch.hex} className="lg:flex-1">
              <CopySwatch
                swatch={swatch}
                style={{ "--drip": DRIP_HEIGHTS[i] } as React.CSSProperties}
                className={`flex w-full items-center justify-between gap-4 px-5 py-6 text-left -outline-offset-8 sm:px-8 lg:h-[var(--drip)] lg:flex-col lg:justify-end lg:gap-3 lg:rounded-b-full lg:px-4 lg:pb-20 lg:pt-24 lg:text-center ${
                  i === 0 ? "pt-24" : ""
                }`}
              />
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <header className="pt-12 lg:pt-14">
          <h1 className="section-title">Our Colours</h1>
          <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-graphite-soft">
            Six core colours carry the brand, and the shades below support them. Press any colour to copy its hex code.
          </p>
        </header>

        {SUPPORTING_COLOURS.map((group) => (
          <section key={group.title} className="mt-14 grid gap-5 lg:grid-cols-[260px_1fr] lg:gap-10">
            <div>
              <h2 className="font-display text-[1.8rem] font-semibold leading-tight">{group.title}</h2>
              <p className="mt-2 max-w-[40ch] text-[16px] leading-relaxed text-graphite-muted">{group.note}</p>
            </div>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {group.swatches.map((swatch) => (
                <li key={swatch.hex}>
                  <CopySwatch
                    swatch={swatch}
                    className="btn-press flex h-full min-h-44 w-full flex-col justify-between gap-6 rounded-3xl p-4 text-left ring-1 ring-inset ring-graphite/10"
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mt-20">
          <h2 className="font-display text-[1.8rem] font-semibold leading-tight">Pairs that read well</h2>
          <p className="mt-2 max-w-[56ch] text-[16px] leading-relaxed text-graphite-muted">
            Text needs a contrast of at least 4.5 to be comfortable at small sizes.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PAIRINGS.map((pair) => (
              <li
                key={pair.sample}
                className="flex min-h-48 flex-col justify-between gap-6 rounded-3xl p-6"
                style={{ backgroundColor: pair.groundHex, color: pair.textHex }}
              >
                <p className="font-display text-[2rem] font-semibold leading-tight">{pair.sample}</p>
                <p className="flex items-end justify-between gap-4 text-[15px]">
                  <span>{pair.text} on {pair.ground}</span>
                  <span className="font-semibold tabular-nums">{(Math.floor(contrast(pair.textHex, pair.groundHex) * 10) / 10).toFixed(1)}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
