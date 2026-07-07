"use client";

import { Pacifico, Playfair_Display, Poppins } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import {
  canonicalQuery,
  COLORS,
  FONTS,
  LAYOUTS,
  SIZES,
  TOPPERS,
  type ColorId,
  type EmblemParams,
  type FontId,
  type LayoutId,
  type SizeId,
  type TopperId,
} from "../../lib/emblem/params";
import type { ProductInfo } from "../../lib/shopify/storefront";
import { EmblemViewer } from "../emblem/EmblemViewer";

const playfair = Playfair_Display({ subsets: ["latin"], weight: "700" });
const pacifico = Pacifico({ subsets: ["latin"], weight: "400" });
const poppins = Poppins({ subsets: ["latin"], weight: "600" });
const FONT_PREVIEW: Record<FontId, string> = {
  classic: playfair.className,
  script: pacifico.className,
  modern: poppins.className,
};

function formatPrice(amount: string, currency: string): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(Number(amount));
}

export function Configurator({
  initial,
  variants,
}: {
  initial: EmblemParams;
  variants: ProductInfo["variants"];
}) {
  const [params, setParams] = useState<EmblemParams>(initial);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");

  // Keep the URL shareable/refresh-safe without spamming history.
  const urlTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    clearTimeout(urlTimer.current);
    urlTimer.current = setTimeout(
      () => window.history.replaceState(null, "", `/configure?${canonicalQuery(params)}`),
      300,
    );
    return () => clearTimeout(urlTimer.current);
  }, [params]);

  const variant = variants.find((v) => v.size === params.size);
  const topperPrice = TOPPERS[params.topper ?? "none"].priceUsd;
  const currency = variant?.currency ?? "USD";
  const price = variant
    ? formatPrice(String(Number(variant.price) + topperPrice), currency)
    : "";
  const ready = params.initials.length > 0 && params.name.length > 0;

  const set = <K extends keyof EmblemParams>(key: K, value: EmblemParams[K]) => {
    setStatus("idle");
    setParams((p) => ({ ...p, [key]: value }));
  };

  async function addToCart() {
    setStatus("submitting");
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ params }),
        });
        if (res.ok) {
          const { checkoutUrl } = (await res.json()) as { checkoutUrl: string };
          window.location.assign(checkoutUrl);
          return;
        }
      } catch {
        // network hiccup — retry once
      }
    }
    setStatus("error");
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:gap-8 lg:py-12">
      {/* Sticky on mobile too, so the live preview stays visible while typing. */}
      <div className="sticky top-16 z-20 h-[34vh] min-h-56 self-start rounded-2xl border border-ink-700/60 bg-ink-900 shadow-lg shadow-ink-950/60 min-w-0 lg:top-20 lg:h-[70vh]">
        <EmblemViewer
          params={ready ? params : { ...params, initials: params.initials || "A", name: params.name || "Avery" }}
          className="!h-full !w-full"
        />
        <p className="pointer-events-none relative -mt-8 pb-3 text-center text-xs text-cream/40">
          Drag to rotate
        </p>
      </div>

      <div className="min-w-0 space-y-7 pb-28 lg:pb-0">
        <div>
          <h1 className="font-display text-3xl font-semibold">Design your emblem</h1>
          <p className="mt-1 text-sm text-cream/60">Everything updates live in the preview.</p>
        </div>

        <div className="grid grid-cols-[1fr_2fr] gap-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-cream/80">Initials</span>
            <input
              value={params.initials}
              onChange={(e) =>
                set("initials", e.target.value.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase())
              }
              placeholder="N"
              className="w-full rounded-xl border border-ink-700 bg-ink-900 px-4 py-3 text-lg outline-none transition focus:border-pink-400"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-cream/80">Name</span>
            <input
              value={params.name}
              onChange={(e) =>
                set("name", e.target.value.replace(/[^A-Za-z0-9 .\-']/g, "").slice(0, 20))
              }
              placeholder="Nicole"
              className="w-full rounded-xl border border-ink-700 bg-ink-900 px-4 py-3 text-lg outline-none transition focus:border-pink-400"
            />
          </label>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-cream/80">Font style</legend>
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(FONTS) as FontId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => set("font", id)}
                aria-pressed={params.font === id}
                className={`rounded-xl border px-3 py-3 text-center transition ${
                  params.font === id
                    ? "border-pink-400 bg-pink-400/10"
                    : "border-ink-700 bg-ink-900 hover:border-ink-700/30"
                }`}
              >
                <span className={`block text-2xl leading-tight ${FONT_PREVIEW[id]}`}>Aa</span>
                <span className="mt-1 block text-xs text-cream/60">{FONTS[id].label}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-cream/80">Layout</legend>
          <div className="grid grid-cols-2 gap-3">
            {(Object.keys(LAYOUTS) as LayoutId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => set("layout", id)}
                aria-pressed={params.layout === id}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
                  params.layout === id
                    ? "border-pink-400 bg-pink-400/10"
                    : "border-ink-700 bg-ink-900 hover:border-ink-700/30"
                }`}
              >
                <span aria-hidden="true" className="font-display text-2xl text-cream/80">
                  {id === "overlap" ? "Ⓝ" : "N̲"}
                </span>
                <span className="text-sm">{LAYOUTS[id].label}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-cream/80">Body color</legend>
          <div className="flex flex-wrap gap-3">
            {(Object.keys(COLORS) as ColorId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => set("color", id)}
                aria-pressed={params.color === id}
                aria-label={COLORS[id].label}
                title={COLORS[id].label}
                className={`h-10 w-10 rounded-full border-2 transition ${
                  params.color === id
                    ? "scale-110 border-cream"
                    : "border-ink-700 hover:border-cream/50"
                }`}
                style={{ backgroundColor: COLORS[id].hex }}
              />
            ))}
          </div>
          <p className="mt-2 text-xs text-cream/50">{COLORS[params.color].label}</p>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-cream/80">Name color</legend>
          <div className="flex flex-wrap gap-3">
            {(Object.keys(COLORS) as ColorId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => set("nameColor", id)}
                aria-pressed={params.nameColor === id}
                aria-label={COLORS[id].label}
                title={COLORS[id].label}
                className={`h-10 w-10 rounded-full border-2 transition ${
                  params.nameColor === id
                    ? "scale-110 border-cream"
                    : "border-ink-700 hover:border-cream/50"
                }`}
                style={{ backgroundColor: COLORS[id].hex }}
              />
            ))}
          </div>
          <p className="mt-2 text-xs text-cream/50">{COLORS[params.nameColor].label}</p>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-cream/80">Size</legend>
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(SIZES) as SizeId[]).map((id) => {
              const v = variants.find((x) => x.size === id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => set("size", id)}
                  aria-pressed={params.size === id}
                  className={`rounded-xl border px-3 py-3 text-center transition ${
                    params.size === id
                      ? "border-pink-400 bg-pink-400/10"
                      : "border-ink-700 bg-ink-900 hover:border-ink-700/30"
                  }`}
                >
                  <span className="block font-semibold">{SIZES[id].label}</span>
                  <span className="block text-xs text-cream/60">~{SIZES[id].widthMm} mm</span>
                  {v && (
                    <span className="mt-1 block text-sm text-pink-400">
                      {formatPrice(v.price, v.currency)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-cream/80">
            Add a friend on top <span className="text-cream/40">(optional)</span>
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {(Object.keys(TOPPERS) as TopperId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => set("topper", id)}
                aria-pressed={(params.topper ?? "none") === id}
                className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left transition ${
                  (params.topper ?? "none") === id
                    ? "border-pink-400 bg-pink-400/10"
                    : "border-ink-700 bg-ink-900 hover:border-ink-700/30"
                }`}
              >
                <span className="text-sm">{TOPPERS[id].label}</span>
                {TOPPERS[id].priceUsd > 0 && (
                  <span className="text-xs text-pink-400">+${TOPPERS[id].priceUsd}</span>
                )}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="space-y-3 rounded-2xl border border-ink-700/60 bg-ink-900 p-5">
          <p className="text-sm text-cream/60">
            ✓ Made to order&ensp;✓ Ships in 3–5 business days&ensp;✓ Matte PLA+
          </p>
          <button
            type="button"
            onClick={addToCart}
            disabled={!ready || status === "submitting"}
            className="w-full rounded-full bg-pink-400 py-4 text-lg font-semibold text-ink-950 transition hover:bg-pink-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {status === "submitting" ? "Preparing checkout…" : `Buy now${price ? ` — ${price}` : ""}`}
          </button>
          {!ready && (
            <p className="text-center text-xs text-cream/50">
              Enter initials and a name to continue.
            </p>
          )}
          {status === "error" && (
            <p className="text-center text-sm text-pink-300" role="alert">
              Couldn&apos;t start checkout — your design is saved right here. Please try again.
            </p>
          )}
          <p className="text-center text-xs text-cream/40">
            🔒 You&apos;ll review your design at secure Shopify checkout.
          </p>
        </div>
      </div>

      {/* Mobile: keep price + buy reachable without scrolling back down. */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-700/60 bg-ink-950/90 p-3 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={addToCart}
          disabled={!ready || status === "submitting"}
          className="w-full rounded-full bg-pink-400 py-3 font-semibold text-ink-950 disabled:opacity-40"
        >
          {status === "submitting" ? "Preparing checkout…" : `Buy now${price ? ` — ${price}` : ""}`}
        </button>
      </div>
    </div>
  );
}
