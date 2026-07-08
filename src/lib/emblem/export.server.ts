import Module, { type ManifoldToplevel } from "manifold-3d/manifold.js";
import { engraveEmblem, geometryToSoup, inlaySoups, type TriSoup } from "./engrave";
import { loadFontServer } from "./fonts.server";
import { buildEmblem, resolveEmblemFonts } from "./geometry";
import { TOPPERS, type EmblemParams, type FontId } from "./params";
import { buildTopperGeometry } from "./topper";
import { loadTopperServer } from "./topper.server";

let wasmPromise: Promise<ManifoldToplevel> | undefined;

function manifoldModule(): Promise<ManifoldToplevel> {
  if (!wasmPromise) {
    wasmPromise = Module().then((wasm) => {
      wasm.setup();
      return wasm;
    });
  }
  return wasmPromise;
}

export interface EmblemExportParts {
  /** Engraved initials / nameplate (body filament). */
  body: Uint8Array;
  /** Name insert that fits the cavity (name filament). */
  inlay: Uint8Array;
}

async function loadAllFonts() {
  const ids: FontId[] = ["classic", "script", "modern"];
  const loaded = await Promise.all(ids.map((id) => loadFontServer(id)));
  return Object.fromEntries(ids.map((id, i) => [id, loaded[i]!])) as Record<FontId, Awaited<ReturnType<typeof loadFontServer>>>;
}

async function buildEmblemSoups(params: EmblemParams) {
  const wasm = await manifoldModule();
  const fonts = await loadAllFonts();
  const build = buildEmblem(params, resolveEmblemFonts(params, fonts));
  const { soup, fallbacks } = engraveEmblem(wasm, build);

  // Topper is a separate shell resting on top — slicers fuse the overlap.
  const topperFile = TOPPERS[params.topper ?? "none"].file;
  const topperSoups: TriSoup[] = [];
  if (topperFile) {
    const mesh = await loadTopperServer(topperFile);
    topperSoups.push(
      geometryToSoup(
        buildTopperGeometry(mesh, {
          widthMm: build.widthMm,
          heightMm: build.heightMm,
          depthMm: build.depthMm,
        }),
      ),
    );
  }
  return {
    bodySoups: [soup, ...fallbacks, ...topperSoups],
    inlaySoups: inlaySoups(build),
  };
}

export async function exportEmblemParts(
  params: EmblemParams,
  format: "stl" | "obj",
): Promise<EmblemExportParts> {
  const { bodySoups, inlaySoups: inlays } = await buildEmblemSoups(params);
  const write = format === "stl" ? writeBinaryStl : writeObj;
  return { body: write(bodySoups), inlay: write(inlays) };
}

export async function exportEmblem(
  params: EmblemParams,
  format: "stl" | "obj",
): Promise<Uint8Array> {
  const { bodySoups, inlaySoups: inlays } = await buildEmblemSoups(params);
  const soups = [...bodySoups, ...inlays];
  return format === "stl" ? writeBinaryStl(soups) : writeObj(soups);
}

function writeBinaryStl(soups: TriSoup[]): Uint8Array {
  const triCount = soups.reduce((n, s) => n + s.tris.length / 3, 0);
  const buffer = new ArrayBuffer(84 + triCount * 50);
  const view = new DataView(buffer);
  new TextEncoder().encodeInto("MementoLane emblem", new Uint8Array(buffer, 0, 80));
  view.setUint32(80, triCount, true);

  let offset = 84;
  for (const { verts, stride, tris } of soups) {
    for (let t = 0; t < tris.length; t += 3) {
      const p = [tris[t], tris[t + 1], tris[t + 2]].map((i) => [
        verts[i * stride],
        verts[i * stride + 1],
        verts[i * stride + 2],
      ]);
      const ux = p[1][0] - p[0][0], uy = p[1][1] - p[0][1], uz = p[1][2] - p[0][2];
      const vx = p[2][0] - p[0][0], vy = p[2][1] - p[0][1], vz = p[2][2] - p[0][2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; ny /= len; nz /= len;
      for (const c of [nx, ny, nz, ...p[0], ...p[1], ...p[2]]) {
        view.setFloat32(offset, c, true);
        offset += 4;
      }
      view.setUint16(offset, 0, true);
      offset += 2;
    }
  }
  return new Uint8Array(buffer);
}

function writeObj(soups: TriSoup[]): Uint8Array {
  const lines: string[] = ["# MementoLane emblem"];
  let base = 1;
  for (const { verts, stride, tris } of soups) {
    const vertCount = verts.length / stride;
    for (let i = 0; i < vertCount; i++) {
      lines.push(
        `v ${verts[i * stride]} ${verts[i * stride + 1]} ${verts[i * stride + 2]}`,
      );
    }
    for (let t = 0; t < tris.length; t += 3) {
      lines.push(`f ${base + tris[t]} ${base + tris[t + 1]} ${base + tris[t + 2]}`);
    }
    base += vertCount;
  }
  return new TextEncoder().encode(lines.join("\n") + "\n");
}
