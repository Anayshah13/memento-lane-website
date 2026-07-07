import { describe, expect, it } from "vitest";
import { exportEmblem } from "./export.server";
import type { EmblemParams } from "./params";

const base: EmblemParams = {
  initials: "N",
  name: "Nicole",
  font: "script",
  layout: "overlap",
  size: "m",
};

function stlTriangleCount(bytes: Uint8Array): number {
  return new DataView(bytes.buffer, bytes.byteOffset).getUint32(80, true);
}

describe("exportEmblem", () => {
  it("produces a valid binary STL for overlap layout", async () => {
    const bytes = await exportEmblem(base, "stl");
    const n = stlTriangleCount(bytes);
    expect(n).toBeGreaterThan(1000);
    expect(bytes.byteLength).toBe(84 + n * 50);
  });

  it("produces a valid binary STL for stacked layout", async () => {
    const bytes = await exportEmblem({ ...base, layout: "stacked", font: "modern" }, "stl");
    const n = stlTriangleCount(bytes);
    expect(n).toBeGreaterThan(1000);
    expect(bytes.byteLength).toBe(84 + n * 50);
  });

  it("produces OBJ text output", async () => {
    const bytes = await exportEmblem(base, "obj");
    const text = new TextDecoder().decode(bytes);
    expect(text.startsWith("v ") || text.startsWith("#")).toBe(true);
    expect(text).toMatch(/\nf \d+ \d+ \d+/);
  });

  it("is deterministic", async () => {
    const a = await exportEmblem(base, "stl");
    const b = await exportEmblem(base, "stl");
    expect(Buffer.from(a).equals(Buffer.from(b))).toBe(true);
  });
});
