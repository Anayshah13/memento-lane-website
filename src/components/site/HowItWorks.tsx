const STEPS = [
  {
    title: "Design it live",
    body: "Type a name, pick a font and layout, and watch the 3D model update instantly. What you see is exactly what we print.",
    accent: "bg-pink-400",
  },
  {
    title: "We print it",
    body: "Each emblem is printed to order in matte PLA+ — one connected, durable piece, up to 12 cm wide.",
    accent: "bg-chartreuse-400",
  },
  {
    title: "Shipped in days",
    body: "Your keepsake is checked, packed, and on its way within 3–5 business days.",
    accent: "bg-green-600",
  },
];

export function HowItWorks() {
  return (
    <section className="border-y border-ink-700/60 bg-ink-900">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">How it works</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="space-y-3">
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${step.accent} font-display text-lg font-semibold text-ink-950`}
              >
                {i + 1}
              </span>
              <h3 className="font-display text-xl font-semibold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-cream/70">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
