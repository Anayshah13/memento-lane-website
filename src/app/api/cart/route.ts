import type { NextRequest } from "next/server";
import { emblemParamsSchema } from "../../../lib/emblem/params";
import { stlUrl } from "../../../lib/emblem/token";
import { createEmblemCart } from "../../../lib/shopify/storefront";

export async function POST(request: NextRequest): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = emblemParamsSchema.safeParse((body as { params?: unknown })?.params);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues.map((i) => i.message).join("; ") },
      { status: 400 },
    );
  }

  const secret = process.env.STL_LINK_SECRET;
  if (!secret) return Response.json({ error: "Server not configured" }, { status: 500 });

  try {
    const link = stlUrl(parsed.data, secret, request.nextUrl.origin);
    const checkoutUrl = await createEmblemCart(parsed.data, link);
    return Response.json({ checkoutUrl });
  } catch {
    return Response.json(
      { error: "Couldn't start checkout. Please try again in a moment." },
      { status: 502 },
    );
  }
}
