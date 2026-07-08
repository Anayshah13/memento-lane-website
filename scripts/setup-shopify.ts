/**
 * One-time setup: creates/updates the Custom Name Emblem product on the store
 * and publishes it to every sales channel so the Storefront API can see it.
 *
 * Requires SHOPIFY_STORE_DOMAIN + SHOPIFY_ADMIN_TOKEN (shpat_…) in .env.local.
 * Admin API scopes: read_products, write_products, read_publications, write_publications.
 *
 * Run: pnpm exec tsx scripts/setup-shopify.ts
 */
process.loadEnvFile(".env.local");

const DOMAIN = process.env.SHOPIFY_STORE_DOMAIN;
const TOKEN = process.env.SHOPIFY_ADMIN_TOKEN;
const HANDLE = process.env.SHOPIFY_PRODUCT_HANDLE ?? "custom-name-emblem";
const TOPPER_HANDLE = process.env.SHOPIFY_TOPPER_HANDLE ?? "emblem-topper";
const API_VERSION = "2026-07";

const PRICES = { Small: "24.99", Medium: "34.99", Large: "49.99" };
const TOPPER_PRICES = { Dog: "12.00" };

if (!DOMAIN || !TOKEN) {
  console.error("Missing SHOPIFY_STORE_DOMAIN or SHOPIFY_ADMIN_TOKEN in .env.local");
  process.exit(1);
}

async function adminFetch<T>(query: string, variables: object): Promise<T> {
  const res = await fetch(`https://${DOMAIN}/admin/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": TOKEN! },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Admin API HTTP ${res.status}: ${await res.text()}`);
  const json = (await res.json()) as { data?: T; errors?: Array<{ message: string }> };
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "));
  return json.data!;
}

interface ProductSetInput {
  title: string;
  handle: string;
  status: string;
  vendor: string;
  descriptionHtml: string;
  productOptions: Array<{ name: string; position: number; values: Array<{ name: string }> }>;
  variants: Array<{ optionValues: Array<{ optionName: string; name: string }>; price: string }>;
}

async function upsertAndPublish(handle: string, input: ProductSetInput) {
  const existing = await adminFetch<{ productByIdentifier: { id: string } | null }>(
    `query Find($handle: String!) { productByIdentifier(identifier: { handle: $handle }) { id } }`,
    { handle },
  );
  const existingId = existing.productByIdentifier?.id;
  console.log(existingId ? `Updating ${handle} (${existingId})` : `Creating ${handle}…`);

  const setResult = await adminFetch<{
    productSet: {
      product: { id: string; handle: string; variants: { nodes: Array<{ id: string; title: string; price: string }> } } | null;
      userErrors: Array<{ field: string[] | null; message: string }>;
    };
  }>(
    `mutation Upsert($input: ProductSetInput!) {
      productSet(synchronous: true, input: $input) {
        product { id handle variants(first: 5) { nodes { id title price } } }
        userErrors { field message }
      }
    }`,
    { input: { ...(existingId ? { id: existingId } : {}), ...input } },
  );
  if (setResult.productSet.userErrors.length || !setResult.productSet.product) {
    throw new Error(`productSet failed: ${JSON.stringify(setResult.productSet.userErrors)}`);
  }
  const product = setResult.productSet.product;
  console.log(`  ready: ${product.id}`);
  for (const v of product.variants.nodes) console.log(`    ${v.title}: ${v.id} @ ${v.price}`);

  const pubs = await adminFetch<{ publications: { nodes: Array<{ id: string; catalog: { title: string } | null }> } }>(
    `query ListPublications { publications(first: 20) { nodes { id catalog { title } } } }`,
    {},
  );
  const publish = await adminFetch<{
    publishablePublish: { userErrors: Array<{ field: string[] | null; message: string }> };
  }>(
    `mutation Publish($id: ID!, $input: [PublicationInput!]!) {
      publishablePublish(id: $id, input: $input) { userErrors { field message } }
    }`,
    { id: product.id, input: pubs.publications.nodes.map((p) => ({ publicationId: p.id })) },
  );
  if (publish.publishablePublish.userErrors.length) {
    console.warn("  publish warnings:", publish.publishablePublish.userErrors);
  }
  console.log(`  published to ${pubs.publications.nodes.length} channel(s)`);
}

async function main() {
  await upsertAndPublish(HANDLE, {
    title: "Custom Name Emblem",
    handle: HANDLE,
    status: "ACTIVE",
    vendor: "Memento Lane",
    descriptionHtml:
      "<p>A personalized 3D-printed emblem of your initial and name — designed live in our configurator, printed to order in matte PLA+, and shipped to your door.</p>",
    productOptions: [
      { name: "Size", position: 1, values: [{ name: "Small" }, { name: "Medium" }, { name: "Large" }] },
    ],
    variants: Object.entries(PRICES).map(([sizeName, price]) => ({
      optionValues: [{ optionName: "Size", name: sizeName }],
      price,
    })),
  });

  await upsertAndPublish(TOPPER_HANDLE, {
    title: "Emblem Animal Topper",
    handle: TOPPER_HANDLE,
    status: "ACTIVE",
    vendor: "Memento Lane",
    descriptionHtml:
      "<p>A little 3D-printed animal that perches on top of your name emblem — added to your keepsake as a gift extra.</p>",
    productOptions: [
      { name: "Animal", position: 1, values: Object.keys(TOPPER_PRICES).map((name) => ({ name })) },
    ],
    variants: Object.entries(TOPPER_PRICES).map(([animal, price]) => ({
      optionValues: [{ optionName: "Animal", name: animal }],
      price,
    })),
  });

  console.log("\nDone. Ensure SHOPIFY_STOREFRONT_TOKEN is set for the same app.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
