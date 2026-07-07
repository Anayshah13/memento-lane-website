import * as THREE from "three";
import { beforeAll, describe, expect, it } from "vitest";
import { loadFontServer } from "./fonts.server";
import { buildEmblem, type EmblemFonts } from "./geometry";
import type { EmblemParams } from "./params";
import { textToShapes } from "./text-shapes";

let fonts: EmblemFonts;
let classic: Awaited<ReturnType<typeof loadFontServer>>;

beforeAll(async () => {
  const [display, script] = await Promise.all([
    loadFontServer("script"),
    loadFontServer("script"),
  ]);
  classic = await loadFontServer("classic");
  fonts = { display, script };
});

const base: EmblemParams = {
  initials: "N",
  name: "Nicole",
  font: "script",
  layout: "overlap",
  size: "m",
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
  it("returns multiple parts for overlap layout", () => {
    const build = buildEmblem(base, { display: classic, script: fonts.script });
    expect(build.parts.length).toBeGreaterThanOrEqual(2);
  });

  it("hits the target width for medium size", () => {
    const build = buildEmblem(base, { display: classic, script: fonts.script });
    const size = mergedBounds(build.parts).getSize(new THREE.Vector3());
    expect(size.x).toBeGreaterThan(88);
    expect(size.x).toBeLessThan(92);
  });

  it("scales sizes s < l", () => {
    const s = buildEmblem({ ...base, size: "s" }, { display: classic, script: fonts.script });
    const l = buildEmblem({ ...base, size: "l" }, { display: classic, script: fonts.script });
    const sw = mergedBounds(s.parts).getSize(new THREE.Vector3()).x;
    const lw = mergedBounds(l.parts).getSize(new THREE.Vector3()).x;
    expect(lw).toBeGreaterThan(sw * 1.5);
  });

  it("keeps long names within bounds (overlap)", () => {
    const build = buildEmblem(
      { ...base, name: "Alexandrina-Josefine" },
      { display: classic, script: fonts.script },
    );
    const size = mergedBounds(build.parts).getSize(new THREE.Vector3());
    expect(size.x).toBeLessThan(92);
  });

  it("builds stacked layout with a connecting bar", () => {
    const build = buildEmblem(
      { ...base, layout: "stacked", font: "modern" },
      { display: classic, script: fonts.script },
    );
    expect(build.parts.length).toBeGreaterThanOrEqual(3);
    expect(build.depthMm).toBeGreaterThanOrEqual(3);
  });
});
