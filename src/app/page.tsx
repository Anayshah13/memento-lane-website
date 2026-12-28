import type { Metadata } from "next";
import { HomePage } from "../components/site/HomePage";
import { BRAND } from "../lib/brand";

export const metadata: Metadata = { alternates: { canonical: BRAND.website } };

export default function Page() {
  return <HomePage />;
}
