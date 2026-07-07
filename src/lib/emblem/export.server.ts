import Module, { type ManifoldToplevel } from "manifold-3d";
import type * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { loadFontServer } from "./fonts.server";
import { buildEmblem } from "./geometry";
import type { EmblemParams } from "./params";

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

interface TriSoup {
  verts: Float32Array;
  stride: number;
  tris: Uint32Array;
}

function geometryToSoup(geom: THREE.BufferGeometry): TriSoup {
  const indexed = mergeVertices(geom);
  return {
    verts: new Float32Array(indexed.getAttribute("position").array),
    stride: 3,
    tris: new Uint32Array(indexed.getIndex()!.array),
  };
}

export async function exportEmblem(
  params: EmblemParams,
  format: "stl" | "obj",
): Promise<Uint8Array> {
  const wasm = await manifoldModule();
  const [display, script] = await Promise.all([
    loadFontServer(params.font),
    loadFontServer("script"),
  ]);
  const { parts } = buildEmblem(params, { display, script });

  const manifolds: InstanceType<ManifoldToplevel["Manifold"]>[] = [];
  const fallbacks: TriSoup[] = [];
  for (const part of parts) {
    const soup = geometryToSoup(part);
    try {
      const mesh = new wasm.Mesh({ numProp: 3, vertProperties: soup.verts, triVerts: soup.tris });
      mesh.merge();
      manifolds.push(new wasm.Manifold(mesh));
    } catch {
      // Non-manifold part: ship it as its own shell — slicers union overlapping shells.
      fallbacks.push(soup);
    }
  }

  const soups: TriSoup[] = [];
  if (manifolds.length > 0) {
    const union = manifolds.length > 1 ? wasm.Manifold.union(manifolds) : manifolds[0];
    const mesh = union.getMesh();
    soups.push({
      verts: new Float32Array(mesh.vertProperties),
      stride: mesh.numProp,
      tris: new Uint32Array(mesh.triVerts),
    });
    union.delete();
  }
  if (manifolds.length > 1) for (const m of manifolds) m.delete();
  soups.push(...fallbacks);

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
