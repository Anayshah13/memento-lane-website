# Memento Lane — Custom 3D Name Emblem Store

**Date:** 2026-07-07
**Status:** Approved

## Overview

A conversion-optimized e-commerce site for Memento Lane. Customers configure a
personalized 3D name emblem (large initial + name, like a 3D wordmark), preview
it live in 3D, and buy a physical 3D-printed piece. Shopify is the entire
backend; the frontend is Next.js on Vercel. Customers never download the 3D
file — the merchant generates the STL/OBJ on demand from a link attached to
each order.

## Product

- One Shopify product: **Custom Name Emblem**, 3 variants: Small / Medium / Large.
- Customization parameters: `initials` (1–2 letters), `name`, `font`
  (3 curated styles: bold serif / script / minimal sans), `layout`
  (overlap: name across the initial, like the reference render; or stacked:
  initials on top, name below), `size` (S/M/L).
- Parameters ride on the order as line-item properties, plus an `_STL` property
  containing a tokenized on-demand generation link (Approach 1 — stateless).

## Architecture

- **Next.js 16 App Router** (existing scaffold), Tailwind 4, pnpm, deployed on Vercel.
- **Shopify dev store** `u02cy1-nc.myshopify.com`:
  - **Storefront API** — cart creation with line-item properties → redirect to
    Shopify hosted checkout.
  - **Admin API** (`shpat_` token) — one-time setup script that creates the
    product + variants. No runtime dependency.
- **No database.** Order line-item properties are the source of truth; the STL
  is regenerable forever from them.

### Environment variables (`.env.local`, never committed)

- `SHOPIFY_STORE_DOMAIN` — u02cy1-nc.myshopify.com
- `SHOPIFY_ADMIN_TOKEN` — shpat\_… (setup script only)
- `SHOPIFY_STOREFRONT_TOKEN` — public Storefront API token
- `NEXT_PUBLIC_SHOPIFY_PRODUCT_HANDLE` — product handle (set after setup script)
- `STL_LINK_SECRET` — HMAC secret for tokenizing STL links

## 3D engine — `src/lib/emblem/`

One shared TypeScript module used by both the browser preview and the server
STL export:

- Fonts parsed with **opentype.js** from vendored TTF/OTF files (3 curated
  fonts), glyphs → three.js `Shape`s → `ExtrudeGeometry`.
- Parametric rules: name auto-scales and letter-spaces to stay balanced against
  the initials; minimum stroke thickness enforced; name and initial overlap
  enough to fuse into a single printable solid; S/M/L map to real millimeter
  dimensions.
- **Browser preview:** plain overlapped meshes (fast, no CSG).
- **Server export:** boolean union via **manifold-3d** WASM → one watertight
  solid → binary STL (or OBJ with `?format=obj`).

## Pages

### `/` — Landing

Dark theme (`#2C2C2C` family per logo), palette accents (pink `#ED7FB8`
primary CTA, chartreuse `#BBE331` highlight, plum/green as supporting tones).
Sections: hero with rotating 3D demo emblem; demo wall of 3–4 pre-configured
emblems rendered live with the real engine; how-it-works (Configure → We print
→ We ship); small FAQ accordion (~5 items); footer. Every CTA → `/configure`.

### `/configure` — Configurator

Split layout (canvas above controls on mobile). Controls: initials, name, font,
layout, size (with dimensions + live price). Instant 3D preview on every
change; drag to orbit. State mirrored in the URL (refresh-safe, shareable).
"Add to cart" → `/api/cart` → creates Storefront cart with line-item
properties → redirect to hosted checkout.

### `/api/stl` — Merchant STL endpoint

`GET /api/stl?initials=N&name=Nicole&font=script&layout=overlap&size=m&token=…`
Regenerates the exact geometry in Node, manifold union, streams binary STL
(`?format=obj` for OBJ). `token` is an HMAC of the params with
`STL_LINK_SECRET`; invalid token → 403.

### `/api/cart` — Cart creation

POST with validated params → Storefront API `cartCreate` with attributes +
the tokenized `_STL` link → returns `checkoutUrl`.

## Conversion optimization

- Single-purpose pages; configurator ≤1 click from anywhere; sticky CTA.
- Live price next to the buy button; trust signals (shipping, material, made-to-order) adjacent to CTA.
- Fast LCP: 3D canvases load progressively behind poster/skeleton; fonts and
  WASM lazy-loaded.
- Run the `critique` skill on finished pages and apply findings.

## Error handling & guardrails

- Shared zod validation client + server: initials 1–2 letters A–Z, name
  1–20 chars from supported glyph set.
- WebGL unavailable → static fallback image, form still submits.
- Cart API failure → retry once, then human-readable error; state kept in URL.

## Testing

- Unit: emblem geometry (produces valid mesh, scales with size, long-name
  auto-fit), STL endpoint (valid binary STL for edge cases, 403 on bad token).
- Manual E2E: configure → checkout on dev store → verify line-item properties
  and STL link on the order.

## Out of scope (v1)

Customer accounts, multiple products, customer STL downloads, custom checkout,
reviews/CMS, order webhooks.
