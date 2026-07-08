import type { Metadata } from "next";
import { Configurator } from "../../components/configure/Configurator";
import { emblemParamsSchema, type EmblemParams } from "../../lib/emblem/params";
import { getEmblemProduct, type ProductInfo } from "../../lib/shopify/storefront";

export const metadata: Metadata = {
  title: "Design your emblem — Memento Lane",
  description: "Configure your 3D name emblem with a live preview, then check out securely.",
};

const FALLBACK_VARIANTS: ProductInfo["variants"] = [
  { id: "", size: "s", price: "24.99", currency: "USD" },
  { id: "", size: "m", price: "34.99", currency: "USD" },
  { id: "", size: "l", price: "49.99", currency: "USD" },
];

// Empty name/initials by default: the CTA stays disabled until the buyer types
// their own name, preventing accidental "Nicole" orders. Deep links still prefill.
const DEFAULTS: EmblemParams = {
  initials: "",
  name: "",
  font: "classic",
  layout: "overlap",
  size: "m",
  color: "cream",
  nameColor: "ink",
  topper: "none",
};

export default async function ConfigurePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const prefill = emblemParamsSchema.safeParse({
    initials: sp.initials,
    name: sp.name,
    font: sp.font ?? DEFAULTS.font,
    layout: sp.layout ?? DEFAULTS.layout,
    size: sp.size ?? DEFAULTS.size,
    color: sp.color ?? DEFAULTS.color,
    nameColor: sp.nameColor ?? DEFAULTS.nameColor,
    topper: sp.topper ?? DEFAULTS.topper,
  });

  let variants = FALLBACK_VARIANTS;
  try {
    variants = (await getEmblemProduct()).variants;
  } catch {
    // Store not configured yet — show fallback prices; checkout will surface the error.
  }

  return <Configurator initial={prefill.success ? prefill.data : DEFAULTS} variants={variants} />;
}
