import { z } from "zod";

export type FontId = "classic" | "script" | "modern";
export type LayoutId = "overlap" | "stacked";
export type SizeId = "s" | "m" | "l";
export type ColorId = "cream" | "ink" | "pink" | "green" | "plum" | "chartreuse";
export type TopperId = "none" | "dog";

/** OpenSCAD / MakerLab reference defaults (200 mm letter width). */
export const INLAY_DEFAULTS = {
  referenceLetterWidthMm: 200,
  holeDepthMm: 7.5,
  nameHeightMm: 15,
  namePositionMm: -10,
  toleranceMm: 0.26,
  extraCutMm: 0.2,
} as const;

export interface InlayMm {
  holeDepthMm: number;
  nameHeightMm: number;
  namePositionMm: number;
  toleranceMm: number;
  extraCutMm: number;
}

/** Scales OpenSCAD defaults to the chosen emblem width; optional overrides win. */
export function resolveInlayMm(
  size: SizeId,
  overrides?: Partial<InlayMm>,
): InlayMm {
  const s = SIZES[size].widthMm / INLAY_DEFAULTS.referenceLetterWidthMm;
  return {
    holeDepthMm: overrides?.holeDepthMm ?? INLAY_DEFAULTS.holeDepthMm * s,
    nameHeightMm: overrides?.nameHeightMm ?? INLAY_DEFAULTS.nameHeightMm * s,
    namePositionMm: overrides?.namePositionMm ?? INLAY_DEFAULTS.namePositionMm * s,
    toleranceMm: overrides?.toleranceMm ?? INLAY_DEFAULTS.toleranceMm,
    extraCutMm: overrides?.extraCutMm ?? INLAY_DEFAULTS.extraCutMm,
  };
}

export interface EmblemParams {
  initials: string;
  name: string;
  font: FontId;
  layout: LayoutId;
  size: SizeId;
  /** Body / initials filament color. */
  color: ColorId;
  /** Inlaid name filament color (shown in the engraved cavity). */
  nameColor: ColorId;
  /** Vertical name offset inside the letter (mm). Scaled from OpenSCAD −10 @ 200 mm. */
  namePositionMm?: number;
  /** Cavity depth (mm). Scaled from OpenSCAD 7.5 @ 200 mm. */
  holeDepthMm?: number;
  /** Inlay extrusion height (mm). Scaled from OpenSCAD 15 @ 200 mm. */
  nameHeightMm?: number;
  /** Cutter inset for print clearance (mm). OpenSCAD default 0.26. */
  toleranceMm?: number;
  /** Extra cutter depth past the front face (mm). OpenSCAD default 0.2. */
  extraCutMm?: number;
  /** Optional printed animal perched on top of the initials (add-on). */
  topper?: TopperId;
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
  overlap: { label: "Name in the initial" },
  stacked: { label: "Initials over nameplate" },
};

/** Add-on animals perched on top of the initials. `file` is a .mlmesh in /public/toppers. */
export const TOPPERS: Record<TopperId, { label: string; file: string | null; priceUsd: number }> = {
  none: { label: "No topper", file: null, priceUsd: 0 },
  dog: { label: "Dog", file: "dog.mlmesh", priceUsd: 12 },
};

/** PLA+ filament colors; hex drives the 3D preview material. */
export const COLORS: Record<ColorId, { label: string; hex: string }> = {
  cream: { label: "Cream White", hex: "#f2f0ec" },
  ink: { label: "Ink Black", hex: "#333333" },
  pink: { label: "Candy Pink", hex: "#ed7fb8" },
  green: { label: "Forest Green", hex: "#10865c" },
  plum: { label: "Plum", hex: "#703f93" },
  chartreuse: { label: "Chartreuse", hex: "#bbe331" },
};

export const emblemParamsSchema = z.object({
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
  color: z.enum(["cream", "ink", "pink", "green", "plum", "chartreuse"]).default("cream"),
  nameColor: z.enum(["cream", "ink", "pink", "green", "plum", "chartreuse"]).default("ink"),
  namePositionMm: z.coerce.number().min(-50).max(50).optional(),
  holeDepthMm: z.coerce.number().min(0.5).max(40).optional(),
  nameHeightMm: z.coerce.number().min(0.5).max(40).optional(),
  toleranceMm: z.coerce.number().min(0).max(2).optional(),
  extraCutMm: z.coerce.number().min(0).max(2).optional(),
  topper: z.enum(["none", "dog"]).default("none"),
});

export function canonicalQuery(p: EmblemParams): string {
  const q = new URLSearchParams();
  q.set("initials", p.initials);
  q.set("name", p.name);
  q.set("font", p.font);
  q.set("layout", p.layout);
  q.set("size", p.size);
  q.set("color", p.color);
  q.set("nameColor", p.nameColor);
  q.set("topper", p.topper ?? "none");
  if (p.namePositionMm !== undefined) q.set("namePositionMm", String(p.namePositionMm));
  if (p.holeDepthMm !== undefined) q.set("holeDepthMm", String(p.holeDepthMm));
  if (p.nameHeightMm !== undefined) q.set("nameHeightMm", String(p.nameHeightMm));
  if (p.toleranceMm !== undefined) q.set("toleranceMm", String(p.toleranceMm));
  if (p.extraCutMm !== undefined) q.set("extraCutMm", String(p.extraCutMm));
  return q.toString();
}
