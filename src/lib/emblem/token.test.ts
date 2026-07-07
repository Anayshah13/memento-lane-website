import { describe, expect, it } from "vitest";
import type { EmblemParams } from "./params";
import { signParams, stlUrl, verifyParams } from "./token";

const params: EmblemParams = {
  initials: "N",
  name: "Nicole",
  font: "script",
  layout: "overlap",
  size: "m",
  color: "cream",
  nameColor: "ink",
};
const secret = "test-secret";

describe("token", () => {
  it("round-trips sign -> verify", () => {
    const token = signParams(params, secret);
    expect(verifyParams(params, token, secret)).toBe(true);
  });

  it("fails verification when params are tampered", () => {
    const token = signParams(params, secret);
    expect(verifyParams({ ...params, name: "Nikole" }, token, secret)).toBe(false);
  });

  it("fails verification with garbage token", () => {
    expect(verifyParams(params, "deadbeef", secret)).toBe(false);
  });

  it("builds a signed stl url", () => {
    const url = stlUrl(params, secret, "https://mementolane.com");
    const u = new URL(url);
    expect(u.pathname).toBe("/api/stl");
    expect(u.searchParams.get("name")).toBe("Nicole");
    expect(u.searchParams.get("token")).toBe(signParams(params, secret));
  });
});
