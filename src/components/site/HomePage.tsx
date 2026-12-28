import { Collections } from "./Collections";
import { ContactSection } from "./ContactSection";
import { CraftMarquee } from "./CraftMarquee";
import { FAQ } from "./FAQ";
import { GiftIdeas } from "./GiftIdeas";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { SiteMotion } from "./SiteMotion";
import { WhoWeAre } from "./WhoWeAre";
import { BRAND } from "../../lib/brand";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BRAND.name,
  description:
    "Bespoke 3D-printed cake toppers, personalized gifts, name emblems, keychains, trays, and keepsake memorabilia.",
  url: BRAND.website,
  email: BRAND.email,
  telephone: BRAND.phones[0].tel,
  address: {
    "@type": "PostalAddress",
    addressLocality: BRAND.location,
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: [BRAND.instagramUrl],
};

export function HomePage() {
  return (
    <>
      <Hero />
      <CraftMarquee />
      <Collections />
      <GiftIdeas />
      <FAQ />
      <HowItWorks />
      <WhoWeAre />
      <ContactSection />
      <SiteMotion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
    </>
  );
}
