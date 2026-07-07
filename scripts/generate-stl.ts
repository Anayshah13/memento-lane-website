/**
 * Generate dual-color emblem STLs: engraved base + name inlay.
 *
 * Usage:
 *   pnpm exec tsx scripts/generate-stl.ts <letter> <name> [--font script] [--layout overlap] [--size m]
 *
 * Example:
 *   pnpm exec tsx scripts/generate-stl.ts N Nicole
 *
 * Writes to outputs/memento-{letter}-{name}-base.stl and ...-inlay.stl
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { exportEmblemParts } from "../src/lib/emblem/export.server";
import { emblemParamsSchema, type EmblemParams } from "../src/lib/emblem/params";

function usage(): never {
  console.error(`Usage: pnpm exec tsx scripts/generate-stl.ts <letter> <name> [options]

Options:
  --font classic|script|modern   (default: script)
  --layout overlap|stacked       (default: overlap)
  --size s|m|l                   (default: m)

Example:
  pnpm exec tsx scripts/generate-stl.ts N Nicole`);
  process.exit(1);
}

function parseArgs(argv: string[]): EmblemParams {
  const positional: string[] = [];
  const flags = new Map<string, string>();

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const value = argv[++i];
      if (!value || value.startsWith("--")) usage();
      flags.set(key, value);
    } else {
      positional.push(arg);
    }
  }

  if (positional.length < 2) usage();

  const parsed = emblemParamsSchema.safeParse({
    initials: positional[0],
    name: positional[1],
    font: flags.get("font") ?? "script",
    layout: flags.get("layout") ?? "overlap",
    size: flags.get("size") ?? "m",
    color: "cream",
    nameColor: "ink",
  });

  if (!parsed.success) {
    console.error(parsed.error.issues.map((i) => i.message).join("\n"));
    process.exit(1);
  }

  return parsed.data;
}

function slug(s: string): string {
  return s.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

async function main() {
  const params = parseArgs(process.argv.slice(2));
  const outDir = join(process.cwd(), "outputs");
  mkdirSync(outDir, { recursive: true });

  const prefix = `memento-${params.initials}-${slug(params.name)}`;
  const basePath = join(outDir, `${prefix}-base.stl`);
  const inlayPath = join(outDir, `${prefix}-inlay.stl`);

  console.log(`Generating ${params.initials} / ${params.name} (${params.layout}, ${params.size})…`);
  const { body, inlay } = await exportEmblemParts(params, "stl");

  writeFileSync(basePath, body);
  writeFileSync(inlayPath, inlay);

  console.log(`Wrote ${basePath} (${body.byteLength} bytes)`);
  console.log(`Wrote ${inlayPath} (${inlay.byteLength} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
