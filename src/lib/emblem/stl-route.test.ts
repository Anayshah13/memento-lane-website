import { NextRequest } from "next/server";
import { beforeAll, describe, expect, it } from "vitest";
import { GET } from "../../app/api/stl/route";
import type { EmblemParams } from "./params";
import { stlUrl } from "./token";

const params: EmblemParams = {
  initials: "N",
  name: "Nicole",
  font: "script",
  layout: "overlap",
  size: "m",
  color: "cream",
  nameColor: "ink",
};
const SECRET = "route-test-secret";

beforeAll(() => {
  process.env.STL_LINK_SECRET = SECRET;
});

describe("GET /api/stl", () => {
  it("returns a valid STL for a signed url", async () => {
    const res = await GET(new NextRequest(stlUrl(params, SECRET, "http://localhost")));
    expect(res.status).toBe(200);
    expect(res.headers.get("content-disposition")).toContain("memento-N-Nicole.stl");
    const bytes = new Uint8Array(await res.arrayBuffer());
    const n = new DataView(bytes.buffer).getUint32(80, true);
    expect(bytes.byteLength).toBe(84 + n * 50);
  });

  it("returns OBJ when format=obj", async () => {
    const res = await GET(
      new NextRequest(stlUrl(params, SECRET, "http://localhost") + "&format=obj"),
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("content-disposition")).toContain(".obj");
    expect(await res.text()).toMatch(/\nf \d+ \d+ \d+/);
  });

  it("403 without token", async () => {
    const res = await GET(
      new NextRequest("http://localhost/api/stl?initials=N&name=Nicole&font=script&layout=overlap&size=m"),
    );
    expect(res.status).toBe(403);
  });

  it("403 on tampered params", async () => {
    const url = stlUrl(params, SECRET, "http://localhost").replace("Nicole", "Nikole");
    const res = await GET(new NextRequest(url));
    expect(res.status).toBe(403);
  });

  it("400 on invalid size", async () => {
    const url = stlUrl(params, SECRET, "http://localhost").replace("size=m", "size=xl");
    const res = await GET(new NextRequest(url));
    expect(res.status).toBe(400);
  });
});
