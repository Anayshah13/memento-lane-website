export interface Swatch {
  name: string;
  hex: string;
  use: string;
}

/** Hex values mirror the @theme colours in globals.css. Change both together. */
export const CORE_COLOURS: Swatch[] = [
  { name: "Dusty Rose", hex: "#C97E87", use: "Our signature pink" },
  { name: "Cotton Rose", hex: "#DAADAC", use: "Soft accents" },
  { name: "Powder Petal", hex: "#EADCD1", use: "Warm shapes" },
  { name: "Parchment", hex: "#F7F1EC", use: "Quiet surfaces" },
  { name: "Muted Teal", hex: "#81B9A6", use: "The cool contrast" },
  { name: "Graphite", hex: "#2C2C2C", use: "Words and outlines" },
];

export const SUPPORTING_COLOURS: { title: string; note: string; swatches: Swatch[] }[] = [
  {
    title: "Deep shades",
    note: "For buttons, links and small details that need to stand out.",
    swatches: [
      { name: "Deep Rose", hex: "#A65C66", use: "Main buttons" },
      { name: "Deep Teal", hex: "#2E6056", use: "Focus rings, lettering" },
      { name: "Terracotta", hex: "#B85D43", use: "String, small accents" },
      { name: "Soft Graphite", hex: "#5E5552", use: "Secondary text" },
    ],
  },
  {
    title: "Backgrounds",
    note: "Large, calm areas that let the gifts do the talking.",
    swatches: [
      { name: "Linen", hex: "#FFFAF8", use: "Cards and header" },
      { name: "Blush", hex: "#F9EEEC", use: "Page background" },
      { name: "Powder", hex: "#F5E6E4", use: "Icing layer" },
      { name: "Deep Blush", hex: "#F4DFDC", use: "Quiet buttons" },
    ],
  },
  {
    title: "Product tints",
    note: "The soft shapes that sit behind each product.",
    swatches: [
      { name: "Pink Tint", hex: "#F3CDD2", use: "Cake toppers, memorabilia" },
      { name: "Peach Tint", hex: "#F6D9C9", use: "Emblems, prints, medallions" },
      { name: "Mint Tint", hex: "#C6E3DA", use: "Keychains, trays, ornaments" },
    ],
  },
];

export const PAIRINGS = [
  { text: "Linen", textHex: "#FFFAF8", ground: "Deep Rose", groundHex: "#A65C66", sample: "Happy birthday" },
  { text: "Graphite", textHex: "#2C2C2C", ground: "Cotton Rose", groundHex: "#DAADAC", sample: "Just for you" },
  { text: "Linen", textHex: "#FFFAF8", ground: "Deep Teal", groundHex: "#2E6056", sample: "Made to order" },
  { text: "Graphite", textHex: "#2C2C2C", ground: "Muted Teal", groundHex: "#81B9A6", sample: "With love" },
  { text: "Deep Teal", textHex: "#2E6056", ground: "Powder Petal", groundHex: "#EADCD1", sample: "Ready to gift" },
  { text: "Parchment", textHex: "#F7F1EC", ground: "Graphite", groundHex: "#2C2C2C", sample: "Your memories" },
];

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio, from 1 to 21. */
export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Whichever of graphite or linen reads better on this colour. */
export function readableOn(hex: string) {
  return contrast(hex, "#2C2C2C") >= contrast(hex, "#FFFAF8") ? "#2C2C2C" : "#FFFAF8";
}
