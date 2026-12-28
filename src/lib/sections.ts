/** Homepage sections and the clean address each one answers to. `id` is the element id on the page. */
export const SECTIONS = {
  "what-we-make": { id: "collections", label: "What We Make" },
  "gift-ideas": { id: "ideas", label: "Gift Ideas" },
  faqs: { id: "faq", label: "FAQs" },
  "how-it-works": { id: "process", label: "How It Works" },
  "who-we-are": { id: "about", label: "Who We Are" },
  contact: { id: "contact", label: "Contact" },
} as const;

export type SectionSlug = keyof typeof SECTIONS;

export function isSectionSlug(value: string): value is SectionSlug {
  return Object.hasOwn(SECTIONS, value);
}
