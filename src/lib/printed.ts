import { TOPPERS } from "./brand";

export type Piece = {
  src: string;
  title: string;
  alt: string;
  idea: string;
  group: "toppers" | "others";
  /** Background for cutouts. Full photos leave it empty. */
  tint?: string;
  /** Twice as wide in the full wall, and in its group on phones. */
  long?: true;
  /** Twice as wide in its group on phones only. */
  stretch?: true;
};

const topper = (name: (typeof TOPPERS)[number]["src"]): Piece => {
  const { title, alt, idea } = TOPPERS.find((t) => t.src === name)!;
  return { src: `/orders/${name}.webp`, title, alt, idea, group: "toppers" };
};

const PINK = "#F3CDD2";
const PEACH = "#F6D9C9";
const MINT = "#C6E3DA";

/**
 * Every real piece we have a picture of. The order matters: it packs the photo wall with no
 * holes, so check both phone and desktop after adding or moving one.
 * Phone numbers and surnames on the luggage tags are retouched, keep it that way.
 */
export const PRINTED: Piece[] = [
  topper("topper-hema"),
  { src: "/orders/tags-window.webp", title: "Window Seat Tags", alt: "Four mint luggage tags with a blue aeroplane window", idea: "I'd like luggage tags for ", group: "others" },
  { src: "/cutouts/keychain-ishaan.webp", title: "Name Keychain", alt: "Orange name keychain reading Ishaan", idea: "I'd like keychains for ", group: "others", tint: MINT, long: true },
  topper("topper-ishaan"),
  topper("topper-rupal"),
  { src: "/cutouts/octopus.webp", title: "Jointed Octopus", alt: "Green jointed octopus toy", idea: "I'd like a jointed octopus in ", group: "others", tint: PEACH },
  { src: "/cutouts/sagittarius.webp", title: "Sagittarius", alt: "Purple Sagittarius medallion", idea: "I'd like a zodiac medallion for ", group: "others", tint: PINK },
  topper("topper-vikesh"),
  { src: "/cutouts/emblem-anay.webp", title: "Name Emblem", alt: "Letter A emblem with the name Anay across it", idea: "I'd like a name emblem that says ", group: "others", tint: PINK },
  { src: "/orders/bear-pennant.webp", title: "College Bear", alt: "Small orange knit-look bear with a red college pennant and crest", idea: "I'd like a college bear for ", group: "others" },
  topper("topper-ijia"),
  { src: "/cutouts/sweater-anay.webp", title: "Sweater Ornament", alt: "Red Christmas sweater ornament with the name Anay", idea: "I'd like an ornament with the name ", group: "others", tint: MINT },
  { src: "/orders/tags-plane.webp", title: "Aeroplane Tags", alt: "Four cream luggage tags with an orange aeroplane", idea: "I'd like luggage tags for ", group: "others" },
  { src: "/cutouts/taurus.webp", title: "Taurus", alt: "Slate Taurus medallion with a yellow bull", idea: "I'd like a zodiac medallion for ", group: "others", tint: PEACH },
  { src: "/cutouts/cube.webp", title: "Fidget Cube", alt: "Yellow folding fidget cube", idea: "I'd like a fidget cube in ", group: "others", tint: PINK, stretch: true },
];
