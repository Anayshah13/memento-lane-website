import Link from "next/link";
import { DemoWall } from "../components/site/DemoWall";
import { FAQ } from "../components/site/FAQ";
import { Hero } from "../components/site/Hero";
import { HowItWorks } from "../components/site/HowItWorks";

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Custom Name Emblem",
  brand: { "@type": "Brand", name: "Memento Lane" },
  description:
    "A personalized 3D-printed emblem of your initial and name, designed live in 3D and printed to order.",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: "24.99",
    highPrice: "49.99",
    offerCount: "3",
    availability: "https://schema.org/InStock",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <DemoWall />
      <HowItWorks />
      <FAQ />
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-plum-500/40 via-ink-800 to-ink-800 p-10 text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Ready to see their name in 3D?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-cream/70">
            It takes about a minute to design — and it&apos;s the kind of gift nobody else can
            give.
          </p>
          <Link
            href="/configure"
            className="mt-6 inline-block rounded-full bg-pink-400 px-8 py-3.5 font-semibold text-ink-950 transition hover:bg-pink-300"
          >
            Start designing
          </Link>
        </div>
      </section>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-700/60 bg-ink-950/90 p-3 backdrop-blur md:hidden">
        <Link
          href="/configure"
          className="block rounded-full bg-pink-400 py-3 text-center font-semibold text-ink-950"
        >
          Design yours — from $24.99
        </Link>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </>
  );
}
