"use client";

import { useEffect, useState } from "react";
import { loadFontClient } from "../../lib/emblem/fonts.client";
import { buildEmblem, type EmblemBuild } from "../../lib/emblem/geometry";
import type { EmblemParams } from "../../lib/emblem/params";

export function useEmblemGeometry(params: EmblemParams): {
  build: EmblemBuild | null;
  loading: boolean;
} {
  const [build, setBuild] = useState<EmblemBuild | null>(null);

  const { initials, name, font, layout, size } = params;
  useEffect(() => {
    let cancelled = false;
    let parts: EmblemBuild["parts"] | undefined;
    Promise.all([loadFontClient(font), loadFontClient("script")]).then(([display, script]) => {
      if (cancelled) return;
      const next = buildEmblem({ initials, name, font, layout, size }, { display, script });
      parts = next.parts;
      setBuild(next);
    });
    return () => {
      cancelled = true;
      for (const g of parts ?? []) g.dispose();
    };
  }, [initials, name, font, layout, size]);

  return { build, loading: build === null };
}
