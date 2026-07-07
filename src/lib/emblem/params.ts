import { z } from "zod";

export type FontId = "classic" | "script" | "modern";
export type LayoutId = "overlap" | "stacked";
export type SizeId = "s" | "m" | "l";

export interface EmblemParams {
  initials: string;
  name: string;
  font: FontId;
  layout: LayoutId;
  size: SizeId;
}

export const SIZES: Record<SizeId, { label: string; widthMm: number }> = {
  s: { label: "Small", widthMm: 60 },
  m: { label: "Medium", widthMm: 90 },
  l: { label: "Large", widthMm: 120 },
};

export const FONTS: Record<FontId, { label: string; file: string }> = {
  classic: { label: "Classic Serif", file: "classic.ttf" },
  script: { label: "Signature Script", file: "script.ttf" },
  modern: { label: "Modern Sans", file: "modern.ttf" },
};

export const LAYOUTS: Record<LayoutId, { label: string }> = {
  overlap: { label: "Name across initial" },
  stacked: { label: "Initials over name" },
};

export const emblemParamsSchema: z.ZodType<EmblemParams> = z.object({
  initials: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{1,2}$/, "Initials must be 1–2 letters")
    .transform((s) => s.toUpperCase()),
  name: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9 .\-']{1,20}$/, "Name must be 1–20 simple characters"),
  font: z.enum(["classic", "script", "modern"]),
  layout: z.enum(["overlap", "stacked"]),
  size: z.enum(["s", "m", "l"]),
});

export function canonicalQuery(p: EmblemParams): string {
  const q = new URLSearchParams();
  q.set("initials", p.initials);
  q.set("name", p.name);
  q.set("font", p.font);
  q.set("layout", p.layout);
  q.set("size", p.size);
  return q.toString();
}
