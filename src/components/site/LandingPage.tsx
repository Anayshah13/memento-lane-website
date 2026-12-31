import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildWhatsAppUrl } from "../../lib/brand";
import { LANDING_PAGES, LANDING_SLUGS, type LandingContent, type LandingSlug } from "../../lib/landing";
import { breadcrumbJsonLd, shareMetadata } from "../../lib/seo";
import { JsonLd } from "./JsonLd";
import { OrderButton } from "./OrderPanel";

export function landingMetadata(slug: LandingSlug): Metadata {
  const { title, description } = LANDING_PAGES[slug];
  return { title, description, alternates: { canonical: `/${slug}` }, ...shareMetadata(title, description, `/${slug}`) };
}

const TILES = ["bg-[#F3CDD2]", "bg-[#C6E3DA]", "bg-[#F6D9C9]", "bg-powder-petal"];

/** A page for one product, for people who arrive from search. */
export function LandingPage({ slug }: { slug: LandingSlug }) {
  const page: LandingContent = LANDING_PAGES[slug];
  const others = LANDING_SLUGS.filter((s) => s !== slug);
  const many = page.photos.length > 2;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page.label, `/${slug}`)} />

      <section className="bg-blush-bg px-5 pb-14 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-[1160px]">
          <nav aria-label="Breadcrumb" className="text-[14px] text-graphite-soft">
            <ol className="flex gap-2">
              <li>
                <Link href="/" className="underline underline-offset-4">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{page.label}</li>
            </ol>
          </nav>
          <h1 className="section-title mt-5 text-balance">{page.heading}</h1>
          <p className="mt-5 max-w-[56ch] text-[18px] leading-relaxed text-graphite-soft">{page.intro}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <OrderButton
              idea={page.idea}
              className="btn-press inline-flex h-13 items-center rounded-full bg-dusty-rose-dark px-7 text-[16px] font-semibold text-white hover:bg-[#8f4c56]"
            >
              Start an order
            </OrderButton>
            <a
              href={buildWhatsAppUrl(`Hi Memento Lane! ${page.idea}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex h-13 items-center rounded-full border-2 border-dusty-rose-dark bg-linen px-7 text-[16px] font-semibold text-graphite hover:bg-white"
            >
              WhatsApp us
            </a>
          </div>

          <ul className={`mt-12 grid grid-cols-2 gap-4 sm:gap-6 ${many ? "lg:grid-cols-4" : "max-w-[760px]"}`}>
            {page.photos.map((photo, i) => (
              <li key={photo.src}>
                <figure>
                  <div className={`relative aspect-4/5 overflow-hidden rounded-3xl ${TILES[i % TILES.length]}`}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      preload={i === 0}
                      sizes={many ? "(max-width: 1023px) 46vw, 272px" : "(max-width: 800px) 46vw, 368px"}
                      className={photo.cutout ? "object-contain p-[12%]" : "object-cover"}
                    />
                  </div>
                  <figcaption className="mt-2.5 text-center text-[15px] text-graphite-soft">{photo.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-linen px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-[1160px] gap-10 md:grid-cols-3">
          {page.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-[1.5rem] font-semibold leading-tight">{s.heading}</h2>
              <p className="mt-3 text-[16.5px] leading-relaxed text-graphite-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#DCEDE7] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-[1160px]">
          <h2 className="font-display text-[2.1rem] font-semibold leading-tight tracking-[-0.02em]">Good To Know</h2>
          <dl className="mt-7 grid gap-4 md:grid-cols-3">
            {page.questions.map((q) => (
              <div key={q.question} className="rounded-3xl bg-linen p-6">
                <dt className="font-display text-[1.2rem] font-semibold leading-snug">{q.question}</dt>
                <dd className="mt-2.5 text-[15.5px] leading-relaxed text-graphite-soft">{q.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <nav aria-label="More gifts" className="bg-powder-soft px-5 py-14 text-center sm:px-8">
        <h2 className="font-display text-[1.7rem] font-semibold leading-tight">More We Make</h2>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {others.map((s) => (
            <li key={s}>
              <Link href={`/${s}`} className="btn-press inline-flex h-12 items-center rounded-full bg-linen px-6 text-[16px] font-semibold hover:bg-white">
                {LANDING_PAGES[s].label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
