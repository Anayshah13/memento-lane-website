/** Homepage sections and the clean address each one answers to. `id` is the element id on the page. */
export const SECTIONS = {
  "what-we-make": { id: "collections", label: "What We Make" },
  "gift-ideas": { id: "ideas", label: "Gift Ideas" },
  contact: { id: "contact", label: "Contact" },
} as const;

export type SectionSlug = keyof typeof SECTIONS;

/** Pages of their own. They are not on the homepage. */
export const INFO_PAGES = {
  faqs: {
    label: "FAQs",
    title: "FAQs: Prices, Sizes and Delivery Times",
    description: "How early to order, how big our 3D printed cake toppers are, what a custom gift costs, and whether we take bulk orders.",
  },
  "how-it-works": {
    label: "How It Works",
    title: "How Ordering a Custom 3D Printed Gift Works",
    description: "Tell us your idea, see the design, and we print it and finish it by hand. Four steps from your first message to a gift that's ready to hand over.",
  },
  "who-we-are": {
    label: "Who We Are",
    title: "Who We Are: A Family Business in Mumbai",
    description: "We're a small family business in Mumbai making 3D printed gifts. Call or WhatsApp and you'll talk to Mom, who looks after every order herself.",
  },
} as const;

export type InfoSlug = keyof typeof INFO_PAGES;

export const INFO_SLUGS = Object.keys(INFO_PAGES) as InfoSlug[];

export function isSectionSlug(value: string): value is SectionSlug {
  return Object.hasOwn(SECTIONS, value);
}
