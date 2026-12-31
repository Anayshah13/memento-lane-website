import { Collections } from "./Collections";
import { ContactSection } from "./ContactSection";
import { CraftMarquee } from "./CraftMarquee";
import { FAQ } from "./FAQ";
import { GiftIdeas } from "./GiftIdeas";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { JsonLd } from "./JsonLd";
import { PrintedOrders } from "./PrintedOrders";
import { SiteMotion } from "./SiteMotion";
import { WhoWeAre } from "./WhoWeAre";
import { HOME_JSON_LD } from "../../lib/seo";

export function HomePage() {
  return (
    <>
      <Hero />
      <CraftMarquee />
      <Collections />
      <PrintedOrders />
      <GiftIdeas />
      <FAQ />
      <HowItWorks />
      <WhoWeAre />
      <ContactSection />
      <SiteMotion />
      <JsonLd data={HOME_JSON_LD} />
    </>
  );
}
