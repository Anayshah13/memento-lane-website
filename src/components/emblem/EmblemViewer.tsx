"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";

const EmblemCanvas = dynamic(
  () => import("./EmblemCanvas").then((m) => m.EmblemCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full animate-pulse rounded-2xl bg-ink-800/60" aria-hidden="true" />
    ),
  },
);

/** Client boundary so server pages can lazy-load the 3D canvas without SSR. */
export function EmblemViewer(props: ComponentProps<typeof EmblemCanvas>) {
  return <EmblemCanvas {...props} />;
}
