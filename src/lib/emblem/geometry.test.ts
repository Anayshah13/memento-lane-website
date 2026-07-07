import * as THREE from "three";
import { beforeAll, describe, expect, it } from "vitest";
import { loadFontServer } from "./fonts.server";
import { buildEmblem, resolveEmblemFonts } from "./geometry";
import type { EmblemParams } from "./params";
import { textToShapes } from "./text-shapes";

let classic: Awaited<ReturnType<typeof loadFontServer>>;
let script: Awaited<ReturnType<typeof loadFontServer>>;
let modern: Awaited<ReturnType<typeof loadFontServer>>;

beforeAll(async () => {
  [classic, script, modern] = await Promise.all([
    loadFontServer("classic"),
    loadFontServer("script"),
    loadFontServer("modern"),
  ]);
});

const allFonts = () => ({ classic, script, modern });

const base: EmblemParams = {
  initials: "N",
  name: "Nicole",
  font: "script",
  layout: "overlap",
  size: "m",
  color: "cream",
  nameColor: "ink",
};

function mergedBounds(parts: THREE.BufferGeometry[]): THREE.Box3 {
  const box = new THREE.Box3();
  for (const g of parts) {
    g.computeBoundingBox();
    box.union(g.boundingBox!);
  }
  return box;
}

describe("textToShapes", () => {
  it("produces holes for letters with counters", () => {
    const { shapes } = textToShapes(classic, "O", 72);
    expect(shapes.some((s) => s.holes.length > 0)).toBe(true);
  });

  it("measures width > 0", () => {
    const { width } = textToShapes(classic, "Nicole", 72);
    expect(width).toBeGreaterThan(0);
  });
});

describe("buildEmblem", () => {
  it("uses classic block capitals for overlap initials when font is script", () => {
    const fonts = resolveEmblemFonts(base, allFonts());
    expect(fonts.display).toBe(classic);
    expect(fonts.script).toBe(script);
  });

  it("uses the selected font for stacked initials", () => {
    const stacked = { ...base, layout: "stacked" as const, font: "modern" as const };
    const fonts = resolveEmblemFonts(stacked, allFonts());
    expect(fonts.display).toBe(modern);
  });

  it("returns solids and name engravers for overlap layout", () => {
    const build = buildEmblem(base, resolveEmblemFonts(base, allFonts()));
    expect(build.solids.length).toBeGreaterThanOrEqual(1);
    expect(build.engrave.length).toBeGreaterThanOrEqual(1);
  });

  it("hits the target width for medium size", () => {
    const build = buildEmblem(base, resolveEmblemFonts(base, allFonts()));
    const size = mergedBounds(build.solids).getSize(new THREE.Vector3());
    expect(size.x).toBeGreaterThan(88);
    expect(size.x).toBeLessThan(92);
  });

  it("scales sizes s < l", () => {
    const s = buildEmblem({ ...base, size: "s" }, resolveEmblemFonts(base, allFonts()));
    const l = buildEmblem({ ...base, size: "l" }, resolveEmblemFonts(base, allFonts()));
    const sw = mergedBounds(s.solids).getSize(new THREE.Vector3()).x;
    const lw = mergedBounds(l.solids).getSize(new THREE.Vector3()).x;
    expect(lw).toBeGreaterThan(sw * 1.5);
  });

  it("keeps the engraved name inside the initials (overlap)", () => {
    const build = buildEmblem(
      { ...base, name: "Alexandrina-Josefine" },
      resolveEmblemFonts(base, allFonts()),
    );
    const body = mergedBounds(build.solids);
    const cut = mergedBounds(build.engrave);
    expect(cut.min.x).toBeGreaterThanOrEqual(body.min.x - 1);
    expect(cut.max.x).toBeLessThanOrEqual(body.max.x + 1);
  });

  it("sinks the engraver into the front face, protruding past it", () => {
    const build = buildEmblem(base, resolveEmblemFonts(base, allFonts()));
    const body = mergedBounds(build.solids);
    const cut = mergedBounds(build.engrave);
    expect(cut.min.z).toBeGreaterThan(body.min.z); // doesn't cut through the back
    expect(cut.max.z).toBeGreaterThan(body.max.z); // pokes out the front for a clean boolean
  });

  it("builds stacked layout with a connecting bar and engraved name", () => {
    const build = buildEmblem(
      { ...base, layout: "stacked", font: "modern" },
      resolveEmblemFonts({ ...base, layout: "stacked", font: "modern" }, allFonts()),
    );
    expect(build.solids.length).toBeGreaterThanOrEqual(2);
    expect(build.engrave.length).toBeGreaterThanOrEqual(1);
    expect(build.inlay.length).toBeGreaterThanOrEqual(1);
    expect(build.depthMm).toBeGreaterThanOrEqual(3);
  });

  it("keeps the inlay inside the body footprint", () => {
    const build = buildEmblem(base, resolveEmblemFonts(base, allFonts()));
    const body = mergedBounds(build.solids);
    const inlay = mergedBounds(build.inlay);
    expect(inlay.min.x).toBeGreaterThanOrEqual(body.min.x - 1);
    expect(inlay.max.x).toBeLessThanOrEqual(body.max.x + 1);
    expect(inlay.min.z).toBeGreaterThan(body.min.z);
  });

  it("shrinks the cutter vs the inlay by tolerance", () => {
    const build = buildEmblem(base, resolveEmblemFonts(base, allFonts()));
    const inlay = mergedBounds(build.inlay).getSize(new THREE.Vector3());
    const cut = mergedBounds(build.engrave).getSize(new THREE.Vector3());
    expect(cut.x).toBeLessThan(inlay.x);
    expect(cut.y).toBeLessThan(inlay.y);
  });

  it("uses OpenSCAD-scaled hole depth for medium size", () => {
    const build = buildEmblem(base, resolveEmblemFonts(base, allFonts()));
    const body = mergedBounds(build.solids);
    const cut = mergedBounds(build.engrave);
    const holeDepth = body.max.z - cut.min.z;
    expect(holeDepth).toBeCloseTo(7.5 * (90 / 200), 1);
  });
});
