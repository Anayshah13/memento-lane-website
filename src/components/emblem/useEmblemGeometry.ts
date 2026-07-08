"use client";

import { useEffect, useRef, useState } from "react";
import type * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { engraveEmblem, soupToGeometry } from "../../lib/emblem/engrave";
import { loadFontClient } from "../../lib/emblem/fonts.client";
import { buildEmblem, resolveEmblemFonts } from "../../lib/emblem/geometry";
import { loadManifoldClient } from "../../lib/emblem/manifold.client";
import { TOPPERS, type EmblemParams } from "../../lib/emblem/params";
import { buildTopperGeometry } from "../../lib/emblem/topper";
import { loadTopperClient } from "../../lib/emblem/topper.client";

export interface EmblemPreview {
  body: THREE.BufferGeometry;
  inlay: THREE.BufferGeometry | null;
  topper: THREE.BufferGeometry | null;
  widthMm: number;
  heightMm: number;
  depthMm: number;
}

const REBUILD_DEBOUNCE_MS = 120;

function mergeInlay(parts: THREE.BufferGeometry[]): THREE.BufferGeometry | null {
  if (parts.length === 0) return null;
  if (parts.length === 1) return parts[0].clone();
  const merged = mergeGeometries(parts, false);
  if (!merged) return parts[0].clone();
  merged.computeVertexNormals();
  return merged;
}

export function useEmblemGeometry(params: EmblemParams): {
  preview: EmblemPreview | null;
  loading: boolean;
} {
  const [preview, setPreview] = useState<EmblemPreview | null>(null);
  const live = useRef<THREE.BufferGeometry[]>([]);

  // Colors only affect materials, not geometry.
  const { initials, name, font, layout, size } = params;
  const topper = params.topper ?? "none";
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      const [classic, script, modern] = await Promise.all([
        loadFontClient("classic"),
        loadFontClient("script"),
        loadFontClient("modern"),
      ]);
      if (cancelled) return;
      const shape = { initials, name, font, layout, size, color: "cream", nameColor: "ink" } as const;
      const build = buildEmblem(shape, resolveEmblemFonts(shape, { classic, script, modern }));
      const inlay = mergeInlay(build.inlay);
      let body: THREE.BufferGeometry;
      try {
        const wasm = await loadManifoldClient();
        const { soup } = engraveEmblem(wasm, build);
        body = soupToGeometry(soup);
      } catch {
        // No WASM/CSG: union solids for the body shell; inlay still shows recessed name.
        body = mergeInlay(build.solids) ?? build.solids[0].clone();
      }

      const dims = { widthMm: build.widthMm, heightMm: build.heightMm, depthMm: build.depthMm };
      const topperFile = TOPPERS[topper].file;
      let topperGeom: THREE.BufferGeometry | null = null;
      if (topperFile) {
        try {
          topperGeom = buildTopperGeometry(await loadTopperClient(topperFile), dims);
        } catch {
          topperGeom = null; // topper is optional — never block the preview
        }
      }
      for (const g of [...build.solids, ...build.engrave, ...build.inlay]) g.dispose();

      if (cancelled) {
        body.dispose();
        inlay?.dispose();
        topperGeom?.dispose();
        return;
      }
      for (const g of live.current) g.dispose();
      live.current = [body, inlay, topperGeom].filter(Boolean) as THREE.BufferGeometry[];
      setPreview({ body, inlay, topper: topperGeom, ...dims });
    }, REBUILD_DEBOUNCE_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [initials, name, font, layout, size, topper]);

  useEffect(
    () => () => {
      for (const g of live.current) g.dispose();
      live.current = [];
    },
    [],
  );

  return { preview, loading: preview === null };
}
