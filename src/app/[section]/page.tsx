import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "../../components/site/HomePage";
import { ScrollToSection } from "../../components/site/ScrollToSection";
import { BRAND } from "../../lib/brand";
import { isSectionSlug, SECTIONS } from "../../lib/sections";

/** The same homepage, opened at one section, so search engines are pointed at the main address. */
export const metadata: Metadata = { alternates: { canonical: BRAND.website } };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }));
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!isSectionSlug(section)) notFound();
  return (
    <>
      <HomePage />
      <ScrollToSection id={SECTIONS[section].id} />
    </>
  );
}
