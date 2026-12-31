import { TOPPERS } from "./brand";

export interface LandingPhoto {
  src: string;
  alt: string;
  caption: string;
  /** Cutouts have a transparent background, so they sit whole on a tinted tile. */
  cutout?: boolean;
}

export interface LandingContent {
  /** Short name for links and breadcrumbs. */
  label: string;
  /** Browser and search title. The layout adds "| Memento Lane". */
  title: string;
  description: string;
  heading: string;
  intro: string;
  /** Starts the order form off. */
  idea: string;
  photos: LandingPhoto[];
  sections: { heading: string; body: string }[];
  questions: { question: string; answer: string }[];
}

/**
 * One page per product people search for. Add a page only when there are photos of pieces
 * we have really printed, and say only what we can stand behind.
 */
export const LANDING_PAGES = {
  "cake-toppers": {
    label: "Cake Toppers",
    title: "Customised Cake Toppers with Name, 3D Printed",
    description: "Custom 3D printed cake toppers with your name, age, photo or theme, for birthdays and anniversaries. Made to order in Mumbai. See the design before we print.",
    heading: "Customised Cake Toppers",
    intro: "A 3D printed topper with their name, their age and the thing everyone knows them for. We design each one from scratch, and you see it before we print it.",
    idea: "I'd like a cake topper for ",
    photos: TOPPERS.slice(0, 4).map((t) => ({ src: `/orders/${t.src}.webp`, alt: t.alt, caption: t.detail })),
    sections: [
      { heading: "What you can put on it", body: "A name and age, a portrait drawn from a photo, a hobby, an inside joke, or a line in Hindi or English. Hema's topper is her portrait in a crown. Rupal's has a ballerina and a line about dancing through life." },
      { heading: "Size and finish", body: "Toppers are around 15 cm wide and 18.8 cm tall, including the sticks. They're printed in layers of colour and finished by hand, so the design stands out from the cake. Tell us your cake size and we'll check the fit." },
      { heading: "Kept long after the cake", body: "Each topper comes on an A4 gift card, so it arrives flat and safe. When the cake is gone, the topper is still there to keep." },
    ],
    questions: [
      { question: "How early should I order a cake topper?", answer: "Most take 3 to 5 days from design approval to dispatch. If the party is close, WhatsApp us and we'll check the print queue." },
      { question: "Can you make a topper from a photo?", answer: "Yes. Send us a clear photo and we'll turn it into a layered design for you to approve." },
      { question: "How much does a custom cake topper cost?", answer: "It depends on size, colours and detail. Share your idea and we'll send a clear quote before you commit to anything." },
    ],
  },
  keychains: {
    label: "Name Keychains",
    title: "Customised Name Keychains, 3D Printed",
    description: "Custom 3D printed name keychains in your colours, for one person or a whole class. Made to order in Mumbai. Send a name on WhatsApp for a quote.",
    heading: "Customised Name Keychains",
    intro: "Any name, in raised letters you can feel, in the colours you choose. Order one for a friend or a batch for everyone.",
    idea: "I'd like keychains for ",
    photos: [
      { src: "/cutouts/keychain-ishaan.webp", alt: "Orange 3D printed name keychain with raised white letters reading Ishaan", caption: "A name keychain we printed", cutout: true },
      { src: "/ideas/pet-keychain.webp", alt: "Concept picture of a pet keychain with the pet's face and name", caption: "Pet keychain, concept picture" },
    ],
    sections: [
      { heading: "Choose the name and colours", body: "Pick the name, the base colour and the letter colour. The outline follows the letters, so every name makes its own shape." },
      { heading: "More than a name", body: "We can also work from a pet, a hobby, a logo or a sketch. Send whatever you have and we'll turn it into a design." },
      { heading: "One, or enough for everyone", body: "Keychains work well as return gifts, with a different name on each one. Send us the list of names and we'll quote for the batch." },
    ],
    questions: [
      { question: "Is there a minimum order?", answer: "No. We make keychains one at a time or in a batch." },
      { question: "Can every keychain have a different name?", answer: "Yes. Each piece is made to order, so every name can be different." },
      { question: "How long do they take?", answer: "Most pieces take 3 to 5 days from design approval to dispatch. For a big batch, WhatsApp us your date first and we'll check the print queue." },
    ],
  },
  "luggage-tags": {
    label: "Luggage Tags",
    title: "Customised Luggage Tags with Name, 3D Printed",
    description: "Personalised 3D printed luggage tags with your name, number and city, in any design. Made to order in Mumbai, singly or as a set for the family.",
    heading: "Customised Luggage Tags",
    intro: "Your name, number and city, printed into the tag itself. Easy to spot on the belt, and easy to return if a bag goes missing.",
    idea: "I'd like luggage tags for ",
    photos: [
      { src: "/orders/tags-window.webp", alt: "Four mint 3D printed luggage tags with a blue aeroplane window, a name, a phone number and a city", caption: "Window seat tags, a set of four" },
      { src: "/orders/tags-plane.webp", alt: "Four cream 3D printed luggage tags with an orange aeroplane, a name, a phone number and a city", caption: "Aeroplane tags, a set of four" },
    ],
    sections: [
      { heading: "What goes on the tag", body: "Most people choose a name, a phone number and a city. You decide what to show, and we'll fit it to the tag." },
      { heading: "Any design you like", body: "The aeroplane and window seat tags are two we've made. Yours can have a different picture, different colours or a design for each traveller." },
      { heading: "Good for families and groups", body: "Order one tag or a matching set for the whole trip. They also make a useful gift for someone moving abroad." },
    ],
    questions: [
      { question: "Can I order a single luggage tag?", answer: "Yes. We make one at a time, or a set." },
      { question: "Can each tag have a different name?", answer: "Yes. Every tag is made to order, so names, numbers and colours can all change." },
      { question: "How long do they take?", answer: "Most pieces take 3 to 5 days from design approval to dispatch. Tell us your travel date and we'll check the print queue." },
    ],
  },
  "return-gifts": {
    label: "Return Gifts",
    title: "Customised Return Gifts with Names, 3D Printed",
    description: "Personalised 3D printed return gifts for birthdays and family functions: name keychains, ornaments, medallions and trays. Made to order in Mumbai.",
    heading: "Customised Return Gifts",
    intro: "Return gifts with each guest's own name on them. Small, useful, and made for your party.",
    idea: "I'd like return gifts for ",
    photos: [
      { src: "/cutouts/keychain-ishaan.webp", alt: "Orange 3D printed name keychain reading Ishaan", caption: "Name keychains", cutout: true },
      { src: "/cutouts/sweater-anay.webp", alt: "Red 3D printed Christmas sweater ornament with the name Anay", caption: "Name ornaments", cutout: true },
      { src: "/cutouts/sagittarius.webp", alt: "Purple 3D printed Sagittarius medallion", caption: "Zodiac medallions", cutout: true },
      { src: "/cutouts/taurus.webp", alt: "Slate 3D printed Taurus medallion with a yellow bull", caption: "A sign for each guest", cutout: true },
    ],
    sections: [
      { heading: "Pieces that work well", body: "Keychains, ornaments, zodiac medallions and trays all suit a batch. Put a name on each one, or match them all to the party theme." },
      { heading: "How to order a batch", body: "WhatsApp us the number of guests, your date and the list of names. We'll suggest a piece, send a design and quote for the full set." },
      { heading: "Give us some time", body: "Every piece is printed to order, so a large batch takes longer than a single gift. Message us as soon as you have a date." },
    ],
    questions: [
      { question: "Can every return gift have a different name?", answer: "Yes. Each piece is printed to order, so every guest can have their own name." },
      { question: "Is there a minimum quantity?", answer: "No. We make pieces one at a time or in a batch." },
      { question: "How much do they cost?", answer: "It depends on the piece, the size and how many you need. Send us the details and we'll quote before you commit to anything." },
    ],
  },
} satisfies Record<string, LandingContent>;

export type LandingSlug = keyof typeof LANDING_PAGES;

export const LANDING_SLUGS = Object.keys(LANDING_PAGES) as LandingSlug[];
