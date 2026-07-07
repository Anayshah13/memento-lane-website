import { describe, expect, it } from "vitest";
import { canonicalQuery, emblemParamsSchema } from "./params";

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

  it("rejects unknown font/layout/size", () => {
    expect(() => emblemParamsSchema.parse({ ...valid, font: "comic" })).toThrow();
    expect(() => emblemParamsSchema.parse({ ...valid, layout: "spiral" })).toThrow();
    expect(() => emblemParamsSchema.parse({ ...valid, size: "xl" })).toThrow();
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
      "initials=N&name=Nicole&font=script&layout=overlap&size=m",
    );
  });
});
