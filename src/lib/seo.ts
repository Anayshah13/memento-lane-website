import type { Metadata } from "next";
import { BRAND } from "./brand";

const SHARE_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "3D printed cake toppers, a name keychain and an ornament made by Memento Lane",
};

/** Next replaces `openGraph` as a whole on each page, so every page builds the full set here. */
export function shareMetadata(title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { title, description, url: path, type: "website", siteName: BRAND.name, locale: "en_IN", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

const BUSINESS_ID = `${BRAND.website}/#business`;

export const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BRAND.website}/#website`,
      name: BRAND.name,
      url: `${BRAND.website}/`,
      inLanguage: "en-IN",
      publisher: { "@id": BUSINESS_ID },
    },
    {
      // Area only, see BRAND.location. The studio is a private home.
      "@type": "LocalBusiness",
      "@id": BUSINESS_ID,
      name: BRAND.name,
      slogan: BRAND.tagline,
      description: "Family business in Mumbai making custom 3D printed cake toppers, name keychains, luggage tags, ornaments and keepsakes to order.",
      url: `${BRAND.website}/`,
      image: `${BRAND.website}/og.jpg`,
      email: BRAND.email,
      telephone: BRAND.phones[0].tel,
      address: { "@type": "PostalAddress", addressLocality: BRAND.location, addressRegion: "Maharashtra", addressCountry: "IN" },
      sameAs: [BRAND.instagramUrl],
    },
  ],
};

/** Breadcrumbs for a page one level below home. */
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BRAND.website}/` },
      { "@type": "ListItem", position: 2, name, item: `${BRAND.website}${path}` },
    ],
  };
}
