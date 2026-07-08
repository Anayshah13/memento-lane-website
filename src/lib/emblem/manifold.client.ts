import type { ManifoldToplevel } from "manifold-3d";

type ManifoldModule = (
  opts?: { locateFile?: (path: string) => string },
) => Promise<ManifoldToplevel>;

let wasmPromise: Promise<ManifoldToplevel> | undefined;

/** Loads the manifold WASM in the browser (served from /public, not bundled). */
export function loadManifoldClient(): Promise<ManifoldToplevel> {
  if (!wasmPromise) {
    wasmPromise = (async () => {
      // Indirection keeps the bundler from resolving the public runtime file.
      const specifier = "/manifold.js";
      const { default: Module } = (await import(/* webpackIgnore: true */ specifier)) as {
        default: ManifoldModule;
      };
      const wasm = await Module({ locateFile: () => "/manifold.wasm" });
      wasm.setup();
      return wasm;
    })();
  }
  return wasmPromise;
}
