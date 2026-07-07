import Link from "next/link";
import { EmblemViewer } from "../emblem/EmblemViewer";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-plum-500/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-chartreuse-400">
            3D-printed keepsakes
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-6xl">
            Their name.
            <br />
            In <span className="text-pink-400">3D</span>.
          </h1>
          <p className="max-w-md text-lg text-cream/70">
            A sculpted emblem of their initial and name — designed by you in seconds, printed by
            us, and shipped to your door. No two are alike.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/configure"
              className="rounded-full bg-pink-400 px-7 py-3.5 text-base font-semibold text-ink-950 transition hover:bg-pink-300"
            >
              Design yours — from $24.99
            </Link>
            <a href="#examples" className="text-sm font-medium text-cream/70 hover:text-cream">
              See examples ↓
            </a>
          </div>
          <p className="text-sm text-cream/50">
            ✓ Live 3D preview&ensp;✓ Made to order&ensp;✓ Ships in 3–5 days
          </p>
        </div>
        <div className="relative aspect-square w-full min-w-0 max-w-lg justify-self-center lg:aspect-[4/3]">
          <EmblemViewer
            params={{ initials: "N", name: "Nicole", font: "classic", layout: "overlap", size: "m", color: "cream", nameColor: "pink" }}
            autoRotate
            interactive={false}
            className="!h-full !w-full"
          />
        </div>
      </div>
    </section>
  );
}
