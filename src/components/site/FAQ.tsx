import { SIZES } from "../../lib/emblem/params";

const ITEMS = [
  {
    q: "What is it made of?",
    a: "Matte PLA+ — a sturdy, plant-based bioplastic with a soft, premium finish in warm cream white. It's rigid, lightweight, and made to be handled, displayed, and loved.",
  },
  {
    q: "What sizes can I get?",
    a: `Three sizes: Small (~${SIZES.s.widthMm} mm wide), Medium (~${SIZES.m.widthMm} mm), and Large (~${SIZES.l.widthMm} mm). Height and depth scale to keep the design balanced.`,
  },
  {
    q: "How long until it arrives?",
    a: "Every piece is printed to order. Production takes 1–2 business days, and shipping typically takes another 2–3 — most orders arrive within a week.",
  },
  {
    q: "Can I preview it before buying?",
    a: "Yes — that's the whole point. The configurator shows a live, spinnable 3D model built from your exact name, font, and layout. What you approve is what we print.",
  },
  {
    q: "What about long names or special characters?",
    a: "Names up to 20 characters (letters, numbers, spaces, hyphens, apostrophes) work — the design automatically rebalances so longer names still look right. Accented characters aren't supported yet.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-16 sm:px-6">
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">Questions, answered</h2>
      <div className="mt-8 divide-y divide-ink-700/60 border-y border-ink-700/60">
        {ITEMS.map((item) => (
          <details key={item.q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-cream/90 hover:text-cream">
              {item.q}
              <span className="text-pink-400 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pt-3 text-sm leading-relaxed text-cream/70">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
