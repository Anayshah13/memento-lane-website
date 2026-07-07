import { NextRequest } from "next/server";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../../app/api/cart/route";

const productResponse = {
  data: {
    product: {
      id: "gid://shopify/Product/1",
      title: "Custom Name Emblem",
      variants: {
        nodes: [
          { id: "gid://shopify/ProductVariant/11", title: "Small", price: { amount: "24.99", currencyCode: "USD" }, selectedOptions: [{ name: "Size", value: "Small" }] },
          { id: "gid://shopify/ProductVariant/12", title: "Medium", price: { amount: "34.99", currencyCode: "USD" }, selectedOptions: [{ name: "Size", value: "Medium" }] },
          { id: "gid://shopify/ProductVariant/13", title: "Large", price: { amount: "49.99", currencyCode: "USD" }, selectedOptions: [{ name: "Size", value: "Large" }] },
        ],
      },
    },
  },
};

const fetchMock = vi.fn();

function cartRequest(body: unknown) {
  return new NextRequest("http://localhost/api/cart", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

const validParams = { initials: "N", name: "Nicole", font: "script", layout: "overlap", size: "m", color: "pink", nameColor: "ink" };

beforeAll(() => {
  process.env.SHOPIFY_STORE_DOMAIN = "test.myshopify.com";
  process.env.SHOPIFY_STOREFRONT_TOKEN = "sf-token";
  process.env.SHOPIFY_PRODUCT_HANDLE = "custom-name-emblem";
  process.env.STL_LINK_SECRET = "cart-test-secret";
  vi.stubGlobal("fetch", fetchMock);
});

beforeEach(() => fetchMock.mockReset());

describe("POST /api/cart", () => {
  it("400 on invalid params", async () => {
    const res = await POST(cartRequest({ params: { ...validParams, initials: "ABC" } }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("creates a cart with customization attributes and returns checkoutUrl", async () => {
    fetchMock
      .mockResolvedValueOnce(Response.json(productResponse))
      .mockResolvedValueOnce(
        Response.json({
          data: {
            cartCreate: {
              cart: { id: "gid://shopify/Cart/1", checkoutUrl: "https://test.myshopify.com/cart/c/abc" },
              userErrors: [],
            },
          },
        }),
      );

    const res = await POST(cartRequest({ params: validParams }));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.checkoutUrl).toContain("/cart/c/abc");

    const cartCall = JSON.parse(fetchMock.mock.calls[1][1].body as string);
    const line = cartCall.variables.input.lines[0];
    expect(line.merchandiseId).toBe("gid://shopify/ProductVariant/12");
    const attrs = Object.fromEntries(line.attributes.map((a: { key: string; value: string }) => [a.key, a.value]));
    expect(attrs.Initials).toBe("N");
    expect(attrs.Name).toBe("Nicole");
    expect(attrs.Color).toBe("Candy Pink");
    expect(attrs["Name color"]).toBe("Ink Black");
    expect(attrs._STL).toContain("/api/stl?");
    expect(attrs._STL).toContain("color=pink");
    expect(attrs._STL).toContain("nameColor=ink");
    expect(attrs._STL).toContain("token=");
  });

  it("502 when Shopify returns userErrors", async () => {
    // Product is cached from the previous test; only cartCreate is fetched.
    fetchMock.mockResolvedValueOnce(
      Response.json({
        data: { cartCreate: { cart: null, userErrors: [{ field: "lines", message: "nope" }] } },
      }),
    );
    const res = await POST(cartRequest({ params: validParams }));
    expect(res.status).toBe(502);
    const json = await res.json();
    expect(json.error).toBeTruthy();
  });
});
