import type { EmblemParams, SizeId } from "../emblem/params";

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

export async function createEmblemCart(params: EmblemParams, stlLink: string): Promise<string> {
  const product = await getEmblemProduct();
  const variant = product.variants.find((v) => v.size === params.size);
  if (!variant) throw new Error(`No variant for size "${params.size}"`);

  const data = await storefrontFetch<CartCreateData>(CART_CREATE, {
    input: {
      lines: [
        {
          merchandiseId: variant.id,
          quantity: 1,
          attributes: [
            { key: "Initials", value: params.initials },
            { key: "Name", value: params.name },
            { key: "Font", value: params.font },
            { key: "Layout", value: params.layout },
            { key: "_STL", value: stlLink },
          ],
        },
      ],
    },
  });
  const { cart, userErrors } = data.cartCreate;
  if (userErrors.length || !cart) {
    throw new Error(userErrors.map((e) => e.message).join("; ") || "Cart creation failed");
  }
  return cart.checkoutUrl;
}
