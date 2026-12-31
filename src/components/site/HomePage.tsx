import { Collections } from "./Collections";
import { ContactSection } from "./ContactSection";
import { CraftMarquee } from "./CraftMarquee";
import { GiftIdeas } from "./GiftIdeas";
import { Hero } from "./Hero";
import { JsonLd } from "./JsonLd";
import { PrintedOrders } from "./PrintedOrders";
import { SiteMotion } from "./SiteMotion";
import { HOME_JSON_LD } from "../../lib/seo";

export function HomePage() {
  return (
    <>
      <Hero />
      <CraftMarquee />
      <Collections />
      <PrintedOrders />
      <GiftIdeas />
      <ContactSection />
      <SiteMotion />
      <JsonLd data={HOME_JSON_LD} />
    </>
  );
}
