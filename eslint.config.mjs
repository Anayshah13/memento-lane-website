import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Agent tooling bundles, not app code:
    ".claude/**",
    ".agents/**",
    ".cursor/**",
    ".entire/**",
    ".context/**",
    // Vendored WASM glue + static assets:
    "public/**",
  ]),
]);

export default eslintConfig;
