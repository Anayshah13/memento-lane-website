export const BRAND = {
  name: "Memento Lane",
  tagline: "Your Memories. Our Creation.",
  subline: "3D Customised Gifts",
  /** Area only. Never add a street address here, it is a private home. */
  location: "Kandivali West, Mumbai",
  email: "hello@mementolane.in",
  website: "https://www.mementolane.in",
  websiteLabel: "www.mementolane.in",
  instagramHandle: "@mementolane.in",
  instagramUrl: "https://www.instagram.com/mementolane.in/",
  phones: [
    {
      display: "+91 98194 14934",
      tel: "+919819414934",
      whatsapp: "919819414934",
      label: "Primary · Call & WhatsApp",
    },
    {
      display: "+91 98202 20929",
      tel: "+919820220929",
      whatsapp: "919820220929",
      label: "Studio Line · Call & WhatsApp",
    },
  ],
  palette: [
    { name: "Graphite", hex: "#2C2C2C" },
    { name: "Dusty Rose", hex: "#C97E87" },
    { name: "Cotton Rose", hex: "#DAADAC" },
    { name: "Powder Petal", hex: "#EADCD1" },
    { name: "Parchment", hex: "#F2F0EA" },
    { name: "Muted Teal", hex: "#81B9A6" },
  ],
} as const;

export function buildWhatsAppUrl(message?: string, phoneNumber: string = BRAND.phones[0].whatsapp) {
  const base = `https://wa.me/${phoneNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES = [
  "Cake Toppers",
  "Name Emblems",
  "Keychains",
  "Custom 3D Prints",
  "Trays",
  "Memorabilia",
  "Ornaments",
  "Zodiac Medallions",
] as const;

export type ProductId =
  | "cake-topper"
  | "name-emblem"
  | "keychain"
  | "custom-print"
  | "tray"
  | "memorabilia"
  | "ornament"
  | "medallion";

export interface Product {
  id: ProductId;
  title: string;
  /** Starts the order form off when someone picks this product. */
  idea: string;
  blob: { shape: number; color: string };
}

export const PRODUCTS: Product[] = [
  { id: "cake-topper", title: "Cake Toppers", idea: "I'd like a cake topper for ", blob: { shape: 1, color: "#F3CDD2" } },
  { id: "name-emblem", title: "Name Emblems", idea: "I'd like a name emblem that says ", blob: { shape: 3, color: "#F6D9C9" } },
  { id: "keychain", title: "Keychains", idea: "I'd like keychains for ", blob: { shape: 5, color: "#C6E3DA" } },
  { id: "custom-print", title: "Custom 3D Prints", idea: "I'd like a custom 3D print of ", blob: { shape: 0, color: "#F6D9C9" } },
  { id: "tray", title: "Trays", idea: "I'd like a tray for ", blob: { shape: 7, color: "#C6E3DA" } },
  { id: "memorabilia", title: "Memorabilia", idea: "I'd like a keepsake to remember ", blob: { shape: 4, color: "#F3CDD2" } },
  { id: "ornament", title: "Ornaments", idea: "I'd like an ornament with the name ", blob: { shape: 2, color: "#C6E3DA" } },
  { id: "medallion", title: "Zodiac Medallions", idea: "I'd like a zodiac medallion for ", blob: { shape: 6, color: "#F6D9C9" } },
];

/** Personalisable pieces shown as generated concept pictures, not photos of finished orders. */
export const GIFT_IDEAS = [
  { src: "cake-topper", title: "Cake Toppers", change: "Your name, age and theme", idea: "I'd like a cake topper for " },
  { src: "couple", title: "Mini Figurines", change: "Your faces, outfits and names", idea: "I'd like a mini figurine of " },
  { src: "pet-keychain", title: "Pet Keychains", change: "Your pet's face and name", idea: "I'd like a pet keychain of " },
  { src: "planter", title: "Custom Planters", change: "Your name, face and pot size", idea: "I'd like a custom planter with the name " },
  { src: "pen-stand", title: "Pen Stands", change: "Your name, colour and icon", idea: "I'd like a pen stand with the name " },
  { src: "date", title: "Date Keepsakes", change: "Your date, colours and size", idea: "I'd like a keepsake with the date " },
  { src: "name-light", title: "Name Lights", change: "Your name, colour and size", idea: "I'd like a name light that says " },
  { src: "phone-stand", title: "Phone Stands", change: "Your name, colour and size", idea: "I'd like a phone stand that says " },
] as const;

export const PROCESS_STEPS = [
  { title: "Tell Us Your Idea", description: "A name, a date, a photo or a rough sketch. Anything works." },
  { title: "See The Design", description: "We send you a preview, and you tweak it until it feels right." },
  { title: "We Print It", description: "Made to order in layers of colour, then finished by hand." },
  { title: "It Reaches You", description: "Packed on our gift card, ready to hand over." },
] as const;

export const FAQS = [
  {
    question: "How early should I order?",
    answer:
      "Most pieces take 3 to 5 days from design approval to dispatch. If your date is close, WhatsApp us and we'll check the print queue.",
  },
  {
    question: "Can you make something from my own idea?",
    answer:
      "Yes. Send a photo, a sketch, a pet, a hobby or an invite and we'll turn it into a layered 3D design. There are no fixed templates.",
  },
  {
    question: "How big are the cake toppers?",
    answer:
      "Around 15 cm wide and 18.8 cm tall, including the sticks. Each one comes on an A4 gift card so it arrives flat and safe.",
  },
  {
    question: "Do you take bulk orders?",
    answer: "Yes. Keychains, ornaments, medallions and trays all work well as return gifts, one at a time or in a batch.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on size, colours and detail. Share your idea and we'll send a clear quote before you commit to anything.",
  },
] as const;
