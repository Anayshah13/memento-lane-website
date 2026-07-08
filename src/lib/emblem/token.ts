import { createHmac, timingSafeEqual } from "node:crypto";
import { canonicalQuery, type EmblemParams } from "./params";

export function signParams(p: EmblemParams, secret: string): string {
  return createHmac("sha256", secret).update(canonicalQuery(p)).digest("hex");
}

export function verifyParams(p: EmblemParams, token: string, secret: string): boolean {
  const expected = Buffer.from(signParams(p, secret), "hex");
  let given: Buffer;
  try {
    given = Buffer.from(token, "hex");
  } catch {
    return false;
  }
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export function stlUrl(p: EmblemParams, secret: string, origin: string): string {
  return `${origin}/api/stl?${canonicalQuery(p)}&token=${signParams(p, secret)}`;
}
