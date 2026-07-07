# Memento Lane Store Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Conversion-optimized Next.js storefront where customers configure a 3D name emblem (initial + name), preview it live, and check out via Shopify; merchants regenerate the print STL/OBJ from a tokenized link on each order.

**Architecture:** Shared parametric geometry module (`src/lib/emblem/`) used by both the browser preview (react-three-fiber) and a Node route handler that boolean-unions the mesh with manifold-3d and streams binary STL. Shopify Storefront API creates carts with line-item properties; hosted checkout does the rest. Admin API is used once, by a setup script.

**Tech Stack:** Next.js 16.2.10 (App Router, Turbopack), React 19, Tailwind 4, three 0.185, @react-three/fiber 9, @react-three/drei 10, opentype.js 2, manifold-3d 3, zod 4, vitest 4, pnpm.

## Global Constraints

- Next 16: `params`/`searchParams` are **Promises** (`await` them); route handlers use `request.nextUrl.searchParams`; GET route handlers are dynamic by default; Turbopack is the default bundler; no `next lint` (run `pnpm exec eslint`).
- Tailwind 4: theme tokens via `@theme` in `src/app/globals.css`, no `tailwind.config`.
- `next.config.ts` must set `serverExternalPackages: ['manifold-3d']`.
- Secrets live in `.env.local` (symlink → `/Users/ishaan812/conductor/repos/memento-lane-website/.env.local`), never committed. Vars: `SHOPIFY_STORE_DOMAIN=u02cy1-nc.myshopify.com`, `SHOPIFY_ADMIN_TOKEN`, `SHOPIFY_STOREFRONT_TOKEN`, `SHOPIFY_PRODUCT_HANDLE=custom-name-emblem`, `STL_LINK_SECRET`.
- Brand palette: ink `#191919`/`#2C2C2C`, pink `#ED7FB8` (primary CTA), chartreuse `#BBE331` (accent), plum `#703F93`, green `#10865C`. Dark theme like the logo. Display font Fraunces, body DM Sans (next/font/google).
- Emblem fonts (vendored TTF, all OFL-licensed): `classic` = Playfair Display Bold (serif, like reference), `script` = Pacifico, `modern` = Poppins SemiBold.
- Params vocabulary everywhere: `initials` (1–2 A–Z), `name` (1–20 chars), `font` (`classic|script|modern`), `layout` (`overlap|stacked`), `size` (`s|m|l`).
- Commit after every task. Tests: `pnpm exec vitest run`.

---

### Task 1: Dependencies, tooling, fonts

**Files:**
- Modify: `package.json`, `next.config.ts`
- Create: `vitest.config.ts`, `src/lib/emblem/fonts/*.ttf` (3 files), `.env.local` (via symlink target)

**Steps:**

- [ ] Install: `pnpm add three @react-three/fiber @react-three/drei opentype.js manifold-3d zod && pnpm add -D @types/three vitest tsx`
- [ ] `next.config.ts`: add `serverExternalPackages: ['manifold-3d']`.
- [ ] `vitest.config.ts`:

```ts
import { defineConfig } from 'vitest/config'
export default defineConfig({ test: { environment: 'node', include: ['src/**/*.test.ts'] } })
```

- [ ] Download fonts from the google/fonts GitHub repo into `src/lib/emblem/fonts/`:
  - `https://github.com/google/fonts/raw/main/ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf` → `classic.ttf` (variable; opentype.js reads default instance — if bold weight is needed, use static `https://github.com/googlefonts/Playfair/raw/master/fonts/... ` fallback: grab static Bold from fontsource npm: `pnpm dlx` not needed — use `https://cdn.jsdelivr.net/fontsource/fonts/playfair-display@latest/latin-700-normal.ttf`)
  - `https://cdn.jsdelivr.net/fontsource/fonts/pacifico@latest/latin-400-normal.ttf` → `script.ttf`
  - `https://cdn.jsdelivr.net/fontsource/fonts/poppins@latest/latin-600-normal.ttf` → `modern.ttf`
  - Also copy all three to `public/fonts/` (client fetches them there).
- [ ] Write env vars to the `.env.local` symlink target (create file; admin/storefront tokens left blank for user, `STL_LINK_SECRET` = random hex via `openssl rand -hex 32`).
- [ ] Verify: `pnpm build` succeeds; commit.

### Task 2: Params schema + STL link tokens

**Files:**
- Create: `src/lib/emblem/params.ts`, `src/lib/emblem/token.ts`
- Test: `src/lib/emblem/params.test.ts`, `src/lib/emblem/token.test.ts`

**Interfaces (produced):**

```ts
// params.ts
export type FontId = 'classic' | 'script' | 'modern'
export type LayoutId = 'overlap' | 'stacked'
export type SizeId = 's' | 'm' | 'l'
export interface EmblemParams { initials: string; name: string; font: FontId; layout: LayoutId; size: SizeId }
export const emblemParamsSchema: z.ZodType<EmblemParams> // trims, uppercases initials, validates charset /^[A-Za-z]{1,2}$/ and name /^[A-Za-z0-9 .\-']{1,20}$/
export const SIZES: Record<SizeId, { label: string; widthMm: number }> // s:60, m:90, l:120
export const FONTS: Record<FontId, { label: string; file: string }>   // file = 'classic.ttf' etc.
export const LAYOUTS: Record<LayoutId, { label: string }>
export function canonicalQuery(p: EmblemParams): string // stable key order: initials,name,font,layout,size — URLSearchParams string
// token.ts (server-only, node:crypto)
export function signParams(p: EmblemParams, secret: string): string          // hex HMAC-SHA256 of canonicalQuery
export function verifyParams(p: EmblemParams, token: string, secret: string): boolean // timingSafeEqual
export function stlUrl(p: EmblemParams, secret: string, origin: string): string // `${origin}/api/stl?${canonicalQuery}&token=…`
```

**Steps:**

- [ ] Write failing tests: schema accepts `{initials:'n', name:'Nicole', font:'script', layout:'overlap', size:'m'}` and uppercases initials → `'N'`; rejects 3-letter initials, 21-char names, emoji; `canonicalQuery` is stable regardless of input key order; `signParams` round-trips through `verifyParams`; tampered name fails verification.
- [ ] Run `pnpm exec vitest run` → FAIL (modules missing).
- [ ] Implement both modules; run tests → PASS; commit.

### Task 3: Font loading + parametric geometry

**Files:**
- Create: `src/lib/emblem/fonts.server.ts`, `src/lib/emblem/text-shapes.ts`, `src/lib/emblem/geometry.ts`
- Test: `src/lib/emblem/geometry.test.ts`

**Interfaces (produced):**

```ts
// fonts.server.ts — reads TTF from src/lib/emblem/fonts via fs, caches opentype.Font by FontId
export async function loadFontServer(id: FontId): Promise<opentype.Font>
// text-shapes.ts — pure, shared client/server
export function textToShapes(font: opentype.Font, text: string, sizeUnits: number): { shapes: THREE.Shape[]; width: number; height: number }
// geometry.ts — pure, shared client/server
export interface EmblemFonts { display: opentype.Font; script: opentype.Font } // display = initials font (selected), script = name font (always script.ttf for overlap; selected font for stacked name)
export interface EmblemBuild { parts: THREE.BufferGeometry[]; widthMm: number; heightMm: number; depthMm: number }
export function buildEmblem(params: EmblemParams, fonts: EmblemFonts): EmblemBuild
```

**Geometry rules (implement exactly):**
- Work in millimeters. Target overall width = `SIZES[size].widthMm`; build at unit scale then uniformly scale to target.
- `textToShapes`: `font.getPath(text, 0, 0, sizeUnits, { kerning: true })`, convert commands to a `THREE.ShapePath` **flipping y** (`-cmd.y`), then `shapePath.toShapes(true)`; if resulting extrusion looks inverted in tests (counters not holes), flip the boolean. Width/height from `font.getPath(...).getBoundingBox()`.
- **Overlap layout** (reference render): initials extruded with depth `0.55×capHeight×0.35` (deep block), bevel 2 segments thin; name in script font at ~`0.42×` initials cap height, auto-shrunk further until name width ≤ `1.15×` initials width; name centered on initials midline (y ≈ 45% of initials height), extruded deeper: name front face protrudes `+2.5mm` past initials front. Both start at z=0 (shared back plane) so they always intersect.
- **Stacked layout**: initials centered above a rounded bar (`RoundedRect` shape: width = max(initials, name)×1.1, height 6% of total height, corner radius = half bar height); initials overlap bar top by 1.5mm; name (selected font) raised on the bar's front face, protruding +2mm, auto-shrunk to fit bar width ×0.92. Everything back-aligned at z=0.
- Enforce min extrusion depth 3mm after final scaling (if S size makes depth <3mm, clamp depth to 3mm).
- Return separate `parts` (one per extruded shape) — union happens server-side only.

**Steps:**

- [ ] Failing tests: `buildEmblem` returns ≥2 parts for `N/Nicole/script/overlap/m`; bounding width ≈ 90mm ±2; `l` is wider than `s`; a 20-char name still fits within `1.2×` initials width (overlap) — compute via merged bounding box; letter with counter ("O") produces geometry with holes (its shape has `holes.length > 0`).
- [ ] Run → FAIL. Implement `fonts.server.ts` (fs + `opentype.parse(buffer.buffer)`), `text-shapes.ts`, `geometry.ts`. Run → PASS; commit.

### Task 4: Manifold union + STL/OBJ export (server)

**Files:**
- Create: `src/lib/emblem/export.server.ts`
- Test: `src/lib/emblem/export.server.test.ts`

**Interfaces (produced):**

```ts
export async function exportEmblem(params: EmblemParams, format: 'stl' | 'obj'): Promise<Uint8Array>
```

**Implementation notes:**
- Lazy-init manifold: `const wasm = await Module(); wasm.setup()` once (module-level promise cache).
- Per part: `BufferGeometryUtils.mergeVertices(geom)` → build `new wasm.Mesh({ numProp: 3, vertProperties, triVerts })`, call `mesh.merge()`, `new wasm.Manifold(mesh)`. Wrap each in try/catch; on failure push the raw (non-CSG) geometry to a fallback list and log.
- `wasm.Manifold.union(manifolds)` → `getMesh()` → write **binary STL** (80-byte header `MementoLane`, uint32 count, 50 bytes/tri, normals computed from cross product) or **OBJ** (v/f lines). Append fallback parts as extra shells.
- STL must be one file regardless of fallbacks.

**Steps:**

- [ ] Failing tests: STL for `N/Nicole/script/overlap/m` parses (bytes 80..84 = triangle count `n`, byteLength = 84 + n×50, n > 1000); OBJ output starts with `v ` lines and has `f ` lines; STL for stacked layout also valid; two runs with same params produce identical bytes (determinism).
- [ ] Run → FAIL. Implement. Run → PASS; commit.

### Task 5: `/api/stl` route handler

**Files:**
- Create: `src/app/api/stl/route.ts`
- Test: `src/lib/emblem/stl-route.test.ts` (imports GET directly)

**Interfaces (consumes):** `emblemParamsSchema`, `verifyParams`, `exportEmblem`.

```ts
export async function GET(request: NextRequest): Promise<Response>
// 200: body = STL bytes, headers Content-Type application/sla (or text/plain for obj), Content-Disposition attachment; filename=memento-{initials}-{name}.{ext}
// 400 on invalid params (zod message), 403 on bad/missing token, 500 with generic message otherwise
```

**Steps:**

- [ ] Failing tests (set `process.env.STL_LINK_SECRET` in test): valid signed URL → 200 + valid STL magic; `format=obj` → OBJ; missing token → 403; tampered name → 403; bad size value → 400.
- [ ] Run → FAIL. Implement (parse `request.nextUrl.searchParams`, zod-validate, verify token, `exportEmblem`, `new Response(bytes, { headers })`). Run → PASS; commit.

### Task 6: Shopify — storefront lib, `/api/cart`, setup script

**Files:**
- Create: `src/lib/shopify/storefront.ts`, `src/app/api/cart/route.ts`, `scripts/setup-shopify.ts`
- Test: `src/lib/shopify/cart-route.test.ts` (mock `global.fetch`)

**Interfaces (produced):**

```ts
// storefront.ts (server-only)
export async function storefrontFetch<T>(query: string, variables: object): Promise<T> // POST https://${SHOPIFY_STORE_DOMAIN}/api/2025-07/graphql.json, header X-Shopify-Storefront-Access-Token; throws on GraphQL errors
export interface ProductInfo { variants: Array<{ id: string; size: SizeId; price: string; currency: string }> }
export async function getEmblemProduct(): Promise<ProductInfo> // product(handle:) query, maps variant selectedOptions Size Small/Medium/Large → s/m/l; cached in module var for 5 min
export async function createEmblemCart(params: EmblemParams, stlLink: string): Promise<string> // cartCreate with one line { merchandiseId, quantity: 1, attributes: [Initials, Name, Font, Layout, {key:'_STL', value: stlLink}] } → returns checkoutUrl; throws on userErrors
```

- `POST /api/cart` body `{ params }` → zod validate → `stlUrl(params, secret, request.nextUrl.origin)` → `createEmblemCart` → `{ checkoutUrl }`; 400 invalid, 502 on Shopify failure with human-readable `error`.
- `scripts/setup-shopify.ts` (run: `pnpm exec tsx scripts/setup-shopify.ts`): Admin GraphQL `2025-07` at `https://${domain}/admin/api/2025-07/graphql.json` with `X-Shopify-Access-Token`. Use `productSet` to create/update handle `custom-name-emblem`, status ACTIVE, Size option Small/Medium/Large, prices 24.99/34.99/49.99, descriptionHtml describing the product; then query `publications(first:10)` and `publishablePublish` the product to every publication so the Storefront token can see it. Print resulting variant IDs. **Validate mutations with the shopify-admin skill during implementation.**

**Steps:**

- [ ] Failing tests: `/api/cart` happy path returns mocked `checkoutUrl` and the fetch body includes `_STL` attribute and correct variant id for size `m`; invalid params → 400; Shopify userErrors → 502.
- [ ] Run → FAIL. Implement all three files. Run → PASS; commit.

### Task 7: Theme, layout, header/footer

**Files:**
- Modify: `src/app/globals.css`, `src/app/layout.tsx`
- Create: `src/components/site/Header.tsx`, `src/components/site/Footer.tsx`, `public/logo.png` (from attachment `.context/attachments/rEzJeR/…jpeg`, converted), `src/app/icon.png`

**Steps:**

- [ ] `globals.css` `@theme`: `--color-ink-950:#141414; --color-ink-900:#191919; --color-ink-800:#2C2C2C; --color-pink-400:#ED7FB8; --color-chartreuse-400:#BBE331; --color-plum-500:#703F93; --color-green-600:#10865C;` plus `--font-display`/`--font-body` wired to next/font variables. Dark body default (`bg-ink-950 text-neutral-100`).
- [ ] `layout.tsx`: Fraunces (display, weights 500–700) + DM Sans (body) via `next/font/google` with CSS variables; `metadata` export: title `Memento Lane — Your Name in 3D`, description, openGraph. Header + Footer wrap children.
- [ ] Header: logo image left (link `/`), single CTA button right ("Design yours" → `/configure`, pink bg, ink text, rounded-full). Footer: logo, tagline, links (Configure, FAQ anchor), palette-dot accent strip, © line.
- [ ] Convert logo jpeg → transparent-friendly PNG via `sips`/ImageMagick (black bg is fine on dark theme — crop tightly).
- [ ] Verify visually with `pnpm dev` + browser screenshot; commit.

### Task 8: Shared 3D preview components

**Files:**
- Create: `src/components/emblem/useEmblemGeometry.ts`, `src/components/emblem/EmblemCanvas.tsx`, `src/lib/emblem/fonts.client.ts`

**Interfaces (produced):**

```ts
// fonts.client.ts — fetch('/fonts/{id}.ttf') → opentype.parse, cached per id
export async function loadFontClient(id: FontId): Promise<opentype.Font>
// useEmblemGeometry.ts ('use client') — loads fonts, memoizes buildEmblem(params); returns { parts, dims, loading }
// EmblemCanvas.tsx ('use client') — R3F <Canvas> with the emblem meshes (white matte material, MeshStandardMaterial roughness .35), soft 3-point lighting + drei <Environment preset="studio">, <OrbitControls enableZoom={false} autoRotate={autoRotate}>, subtle float. Props: { params: EmblemParams; autoRotate?: boolean; interactive?: boolean; className?: string }
// Poster/skeleton while fonts load; renders nothing SSR (dynamic import ssr:false by consumers)
```

**Steps:**

- [ ] Implement all three; verify in isolation by temporarily rendering on `/` with `pnpm dev` + browser screenshot (drag orbits, typing updates within ~1 frame for name changes).
- [ ] WebGL-less fallback: `EmblemCanvas` catches context failure → renders static poster div. Commit.

### Task 9: Landing page `/`

**Files:**
- Modify: `src/app/page.tsx`
- Create: `src/components/site/Hero.tsx`, `src/components/site/DemoWall.tsx`, `src/components/site/HowItWorks.tsx`, `src/components/site/FAQ.tsx`

**Content (write real copy, this is final):**
- Hero: eyebrow "3D-printed keepsakes", H1 "Their name. In 3D.", subcopy about a custom initial-and-name emblem printed and shipped to you, CTA "Design yours — from $24.99" (pink, large) + secondary "See examples" (anchor to demo wall). Right side: `EmblemCanvas` (`N/Nicole/script/overlap`, autoRotate, non-interactive), dynamic-imported `ssr:false`, poster skeleton.
- DemoWall: 4 live demo emblems (`A/Amara/classic/overlap`, `J/Jonah/script/overlap`, `M/Mia/modern/stacked`, `R/Ravi/script/stacked`) in cards on ink-800; each card has a "Customize this style" link → `/configure?initials=…&name=…&font=…&layout=…` (prefills).
- HowItWorks: 3 steps — "Design it live" / "We print it" (PLA+, matte finish) / "Shipped in days" — with palette-colored step markers (pink/chartreuse/green).
- FAQ (accordion, native `<details>`): material & durability; sizes with mm dimensions from `SIZES`; production + shipping time; "Can I preview before buying?" ; "Special characters/long names?". Section id `faq`.
- Sticky mobile CTA bar (visible < md): price + "Design yours".
- SEO: keep metadata from layout; add JSON-LD Product script with offers (3 prices).

**Steps:**

- [ ] Build all sections; check `pnpm dev` in browser at 390px and 1440px widths; Lighthouse-style sanity (3D lazy, no layout shift from canvas — fixed aspect container). Commit.

### Task 10: Configurator page `/configure`

**Files:**
- Create: `src/app/configure/page.tsx` (server: `getEmblemProduct()` for live prices, passes to client; `searchParams` await for prefill), `src/components/configure/Configurator.tsx` ('use client')

**Behavior (final):**
- Two-pane: canvas (interactive orbit, no autorotate) sticky top on mobile / left 60% on desktop; controls right.
- Controls: Initials text input (maxLength 2, auto-uppercase), Name input (maxLength 20), Font as 3 visual radio cards (label set in its own font via next/font subset load of same three Google fonts), Layout as 2 radio cards with tiny diagrams, Size as 3 cards showing label + `widthMm` + live price from props.
- State in URL via `router.replace` (shallow, debounced 300ms) → refresh/share safe; invalid chars blocked on input with inline hint.
- Buy box: live price, trust row (✓ Made to order · ✓ Ships in 3–5 days · ✓ Matte PLA+), big pink "Add to cart — $XX.XX" button. On click: POST `/api/cart`; button shows spinner "Preparing checkout…"; on success `window.location.assign(checkoutUrl)`; on failure retry once then show error toast under button, state preserved.
- Empty name/initials → button disabled with hint.

**Steps:**

- [ ] Implement; test in browser: type name → instant update; share URL reload keeps state; add-to-cart with tokens configured hits Shopify (needs `SHOPIFY_STOREFRONT_TOKEN`; until then verify 502 path renders friendly error). Commit.

### Task 11: Critique pass, polish, verification

**Steps:**

- [ ] Run the **critique skill** on `/` and `/configure` (screenshots at mobile + desktop); apply P0/P1 findings (conversion focus).
- [ ] `pnpm exec eslint .` clean; `pnpm exec vitest run` green; `pnpm build` green.
- [ ] Run `scripts/setup-shopify.ts` once tokens are provided; full manual E2E: configure → checkout page loads with properties visible; open `_STL` link → STL downloads and opens in a viewer (verify visually via screenshot of an STL rendered through the API by re-importing in the app or checking binary size).
- [ ] Final commit; summarize deploy steps for Vercel (env vars, project settings).
