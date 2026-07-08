import { COLORS, TOPPERS, type EmblemParams, type SizeId, type TopperId } from "../emblem/params";

const API_VERSION = "2026-07";

async function storefrontFetch<T>(query: string, variables: object): Promise<T> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_TOKEN;
  if (!domain || !token) throw new Error("Shopify storefront env vars missing");

  const res = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Storefront API HTTP ${res.status}`);
  const json = (await res.json()) as { data?: T; errors?: Array<{ message: string }> };
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "));
  if (!json.data) throw new Error("Storefront API returned no data");
  return json.data;
}

export interface ProductInfo {
  variants: Array<{ id: string; size: SizeId; price: string; currency: string }>;
}

const SIZE_BY_OPTION: Record<string, SizeId> = { Small: "s", Medium: "m", Large: "l" };

const PRODUCT_QUERY = /* GraphQL */ `
  query EmblemProduct($handle: String!) {
    product(handle: $handle) {
      id
      title
      variants(first: 10) {
        nodes {
          id
          title
          price { amount currencyCode }
          selectedOptions { name value }
        }
      }
    }
  }
`;

interface ProductQueryData {
  product: {
    variants: {
      nodes: Array<{
        id: string;
        price: { amount: string; currencyCode: string };
        selectedOptions: Array<{ name: string; value: string }>;
      }>;
    };
  } | null;
}

let productCache: { info: ProductInfo; at: number } | undefined;
const PRODUCT_TTL_MS = 5 * 60 * 1000;

export async function getEmblemProduct(): Promise<ProductInfo> {
  if (productCache && Date.now() - productCache.at < PRODUCT_TTL_MS) return productCache.info;

  const handle = process.env.SHOPIFY_PRODUCT_HANDLE ?? "custom-name-emblem";
  const data = await storefrontFetch<ProductQueryData>(PRODUCT_QUERY, { handle });
  if (!data.product) throw new Error(`Product "${handle}" not found on storefront`);

  const variants = data.product.variants.nodes.flatMap((v) => {
    const sizeOption = v.selectedOptions.find((o) => o.name === "Size")?.value;
    const size = sizeOption ? SIZE_BY_OPTION[sizeOption] : undefined;
    return size ? [{ id: v.id, size, price: v.price.amount, currency: v.price.currencyCode }] : [];
  });
  if (variants.length === 0) throw new Error("No sized variants found on emblem product");

  productCache = { info: { variants }, at: Date.now() };
  return productCache.info;
}

const TOPPER_BY_OPTION: Record<string, TopperId> = { Dog: "dog" };

export interface TopperVariantInfo {
  variants: Array<{ id: string; topper: TopperId; price: string; currency: string }>;
}

let topperCache: { info: TopperVariantInfo; at: number } | undefined;

/** Fetches the add-on topper product; returns null if it isn't set up yet. */
export async function getTopperProduct(): Promise<TopperVariantInfo | null> {
  if (topperCache && Date.now() - topperCache.at < PRODUCT_TTL_MS) return topperCache.info;
  const handle = process.env.SHOPIFY_TOPPER_HANDLE ?? "emblem-topper";
  try {
    const data = await storefrontFetch<ProductQueryData>(PRODUCT_QUERY, { handle });
    if (!data.product) return null;
    const variants = data.product.variants.nodes.flatMap((v) => {
      const opt = v.selectedOptions.find((o) => o.name === "Animal")?.value;
      const topper = opt ? TOPPER_BY_OPTION[opt] : undefined;
      return topper ? [{ id: v.id, topper, price: v.price.amount, currency: v.price.currencyCode }] : [];
    });
    if (variants.length === 0) return null;
    topperCache = { info: { variants }, at: Date.now() };
    return topperCache.info;
  } catch {
    return null; // topper is optional — never block emblem checkout
  }
}

const CART_CREATE = /* GraphQL */ `
  mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart { id checkoutUrl }
      userErrors { field message }
    }
  }
`;

interface CartCreateData {
  cartCreate: {
    cart: { id: string; checkoutUrl: string } | null;
    userErrors: Array<{ field: string[] | null; message: string }>;
  };
}

interface CartLine {
  merchandiseId: string;
  quantity: number;
  attributes: Array<{ key: string; value: string }>;
}

export async function createEmblemCart(params: EmblemParams, stlLink: string): Promise<string> {
  const product = await getEmblemProduct();
  const variant = product.variants.find((v) => v.size === params.size);
  if (!variant) throw new Error(`No variant for size "${params.size}"`);

  const topper = params.topper ?? "none";
  const lines: CartLine[] = [
    {
      merchandiseId: variant.id,
      quantity: 1,
      attributes: [
        { key: "Initials", value: params.initials },
        { key: "Name", value: params.name },
        { key: "Font", value: params.font },
        { key: "Layout", value: params.layout },
        { key: "Color", value: COLORS[params.color].label },
        { key: "Name color", value: COLORS[params.nameColor].label },
        { key: "Topper", value: TOPPERS[topper].label },
        { key: "_STL", value: stlLink },
      ],
    },
  ];

  // Add the animal topper as its own priced line item, when the add-on exists.
  if (topper !== "none") {
    const topperProduct = await getTopperProduct();
    const topperVariant = topperProduct?.variants.find((v) => v.topper === topper);
    if (topperVariant) {
      lines.push({
        merchandiseId: topperVariant.id,
        quantity: 1,
        attributes: [{ key: "For", value: `${params.initials} · ${params.name}` }],
      });
    }
  }

  const data = await storefrontFetch<CartCreateData>(CART_CREATE, { input: { lines } });
  const { cart, userErrors } = data.cartCreate;
  if (userErrors.length || !cart) {
    throw new Error(userErrors.map((e) => e.message).join("; ") || "Cart creation failed");
  }
  return cart.checkoutUrl;
}
