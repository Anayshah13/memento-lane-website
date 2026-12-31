import type { MetadataRoute } from "next";
import { BRAND } from "../lib/brand";
import { LANDING_SLUGS } from "../lib/landing";
import { INFO_SLUGS } from "../lib/sections";

/** Section addresses such as /contact are left out, since they are the homepage under another name. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...LANDING_SLUGS, ...INFO_SLUGS].map((path) => ({ url: `${BRAND.website}/${path}` }));
}
