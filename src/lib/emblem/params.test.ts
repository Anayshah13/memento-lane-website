import { describe, expect, it } from "vitest";
import { canonicalQuery, emblemParamsSchema, resolveInlayMm } from "./params";

const valid = {
  initials: "n",
  name: "Nicole",
  font: "script",
  layout: "overlap",
  size: "m",
};

describe("emblemParamsSchema", () => {
  it("accepts valid params and uppercases initials", () => {
    const parsed = emblemParamsSchema.parse(valid);
    expect(parsed.initials).toBe("N");
    expect(parsed.name).toBe("Nicole");
  });

  it("rejects 3-letter initials", () => {
    expect(() => emblemParamsSchema.parse({ ...valid, initials: "ABC" })).toThrow();
  });

  it("rejects names over 20 chars", () => {
    expect(() => emblemParamsSchema.parse({ ...valid, name: "a".repeat(21) })).toThrow();
  });

  it("rejects emoji in names", () => {
    expect(() => emblemParamsSchema.parse({ ...valid, name: "Nico😀" })).toThrow();
  });

  it("rejects unknown font/layout/size/color", () => {
    expect(() => emblemParamsSchema.parse({ ...valid, font: "comic" })).toThrow();
    expect(() => emblemParamsSchema.parse({ ...valid, layout: "spiral" })).toThrow();
    expect(() => emblemParamsSchema.parse({ ...valid, size: "xl" })).toThrow();
    expect(() => emblemParamsSchema.parse({ ...valid, color: "neon" })).toThrow();
    expect(() => emblemParamsSchema.parse({ ...valid, nameColor: "neon" })).toThrow();
  });

  it("defaults color to cream, nameColor to ink, topper to none", () => {
    expect(emblemParamsSchema.parse(valid).color).toBe("cream");
    expect(emblemParamsSchema.parse(valid).nameColor).toBe("ink");
    expect(emblemParamsSchema.parse(valid).topper).toBe("none");
  });

  it("rejects unknown topper", () => {
    expect(() => emblemParamsSchema.parse({ ...valid, topper: "cat" })).toThrow();
  });

  it("scales OpenSCAD inlay defaults to emblem width", () => {
    const m = resolveInlayMm("m");
    expect(m.holeDepthMm).toBeCloseTo(7.5 * (90 / 200), 2);
    expect(m.nameHeightMm).toBeCloseTo(15 * (90 / 200), 2);
    expect(m.namePositionMm).toBeCloseTo(-10 * (90 / 200), 2);
    expect(m.toleranceMm).toBe(0.26);
    expect(m.extraCutMm).toBe(0.2);
  });
});

describe("canonicalQuery", () => {
  it("is stable regardless of input key order", () => {
    const a = emblemParamsSchema.parse(valid);
    const b = emblemParamsSchema.parse({
      size: "m",
      layout: "overlap",
      font: "script",
      name: "Nicole",
      initials: "n",
    });
    expect(canonicalQuery(a)).toBe(canonicalQuery(b));
    expect(canonicalQuery(a)).toBe(
      "initials=N&name=Nicole&font=script&layout=overlap&size=m&color=cream&nameColor=ink&topper=none",
    );
  });
});
