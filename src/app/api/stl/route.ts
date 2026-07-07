import type { NextRequest } from "next/server";
import { exportEmblem } from "../../../lib/emblem/export.server";
import { emblemParamsSchema } from "../../../lib/emblem/params";
import { verifyParams } from "../../../lib/emblem/token";

export async function GET(request: NextRequest): Promise<Response> {
  const q = request.nextUrl.searchParams;
  const parsed = emblemParamsSchema.safeParse({
    initials: q.get("initials"),
    name: q.get("name"),
    font: q.get("font"),
    layout: q.get("layout"),
    size: q.get("size"),
    color: q.get("color") ?? undefined,
    nameColor: q.get("nameColor") ?? undefined,
    namePositionMm: q.get("namePositionMm") ?? undefined,
    holeDepthMm: q.get("holeDepthMm") ?? undefined,
    nameHeightMm: q.get("nameHeightMm") ?? undefined,
    toleranceMm: q.get("toleranceMm") ?? undefined,
    extraCutMm: q.get("extraCutMm") ?? undefined,
    topper: q.get("topper") ?? undefined,
  });
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues.map((i) => i.message).join("; ") },
      { status: 400 },
    );
  }

  const secret = process.env.STL_LINK_SECRET;
  if (!secret) return Response.json({ error: "Server not configured" }, { status: 500 });
  if (!verifyParams(parsed.data, q.get("token") ?? "", secret)) {
    return Response.json({ error: "Invalid or missing token" }, { status: 403 });
  }

  const format = q.get("format") === "obj" ? "obj" : "stl";
  try {
    const bytes = await exportEmblem(parsed.data, format);
    const filename = `memento-${parsed.data.initials}-${parsed.data.name.replace(/[^A-Za-z0-9-]/g, "_")}.${format}`;
    return new Response(Buffer.from(bytes), {
      headers: {
        "Content-Type": format === "stl" ? "application/sla" : "text/plain",
        "Content-Disposition": `attachment; filename=${filename}`,
      },
    });
  } catch {
    return Response.json({ error: "Failed to generate model" }, { status: 500 });
  }
}
