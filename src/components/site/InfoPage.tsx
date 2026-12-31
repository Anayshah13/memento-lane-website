import type { Metadata } from "next";
import type { ReactNode } from "react";
import { INFO_PAGES, type InfoSlug } from "../../lib/sections";
import { breadcrumbJsonLd, shareMetadata } from "../../lib/seo";
import { JsonLd } from "./JsonLd";
import { SiteMotion } from "./SiteMotion";

export function infoMetadata(slug: InfoSlug): Metadata {
  const { title, description } = INFO_PAGES[slug];
  return { title, description, alternates: { canonical: `/${slug}` }, ...shareMetadata(title, description, `/${slug}`) };
}

/** One section as a whole page: it clears the fixed header and fills the screen. */
export function InfoPage({ slug, children }: { slug: InfoSlug; children: ReactNode }) {
  return (
    <div className="[&>section]:min-h-[88svh] [&>section]:pt-28 sm:[&>section]:pt-32">
      <JsonLd data={breadcrumbJsonLd(INFO_PAGES[slug].label, `/${slug}`)} />
      {children}
      <SiteMotion />
    </div>
  );
}
