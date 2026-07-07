import type { Manifold, ManifoldToplevel } from "manifold-3d";
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import type { EmblemBuild } from "./geometry";

export interface TriSoup {
  verts: Float32Array;
  stride: number;
  tris: Uint32Array;
}

export function geometryToSoup(geom: THREE.BufferGeometry): TriSoup {
  const indexed = mergeVertices(geom);
  return {
    verts: new Float32Array(indexed.getAttribute("position").array),
    stride: 3,
    tris: new Uint32Array(indexed.getIndex()!.array),
  };
}

function toManifold(wasm: ManifoldToplevel, soup: TriSoup): Manifold {
  const mesh = new wasm.Mesh({ numProp: 3, vertProperties: soup.verts, triVerts: soup.tris });
  mesh.merge();
  return new wasm.Manifold(mesh);
}

export interface EngraveResult {
  /** The engraved, unioned body. */
  soup: TriSoup;
  /** Parts that couldn't be made manifold — kept as raw extra shells. */
  fallbacks: TriSoup[];
}

/**
 * Unions the solids and subtracts the name cutters — the single source of
 * truth for the final printed shape, shared by browser preview and STL export.
 */
export function engraveEmblem(wasm: ManifoldToplevel, build: EmblemBuild): EngraveResult {
  const fallbacks: TriSoup[] = [];
  const solids: Manifold[] = [];
  for (const part of build.solids) {
    const soup = geometryToSoup(part);
    try {
      solids.push(toManifold(wasm, soup));
    } catch {
      fallbacks.push(soup); // slicers still union overlapping shells
    }
  }
  const cutters: Manifold[] = [];
  for (const part of build.engrave) {
    const soup = geometryToSoup(part);
    try {
      cutters.push(toManifold(wasm, soup));
    } catch {
      fallbacks.push(soup); // engraving failed: render/print the name raised instead
    }
  }
  if (solids.length === 0) throw new Error("No solid parts could be built");

  const body = solids.length > 1 ? wasm.Manifold.union(solids) : solids[0];
  let result = body;
  if (cutters.length > 0) {
    const cutter = cutters.length > 1 ? wasm.Manifold.union(cutters) : cutters[0];
    result = wasm.Manifold.difference(body, cutter);
    cutter.delete();
  }
  const mesh = result.getMesh();
  const soup: TriSoup = {
    verts: new Float32Array(mesh.vertProperties),
    stride: mesh.numProp,
    tris: new Uint32Array(mesh.triVerts),
  };
  for (const m of new Set([...solids, ...cutters, body, result])) m.delete();
  return { soup, fallbacks };
}

/** Triangle soups for the inlaid name — exported as a separate shell for dual-color printing. */
export function inlaySoups(build: EmblemBuild): TriSoup[] {
  return build.inlay.map(geometryToSoup);
}

/** Converts a soup back to a flat-shaded three.js geometry for the preview. */
export function soupToGeometry(soup: TriSoup): THREE.BufferGeometry {
  let geom = new THREE.BufferGeometry();
  if (soup.stride === 3) {
    geom.setAttribute("position", new THREE.BufferAttribute(soup.verts, 3));
  } else {
    const count = soup.verts.length / soup.stride;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions.set(soup.verts.subarray(i * soup.stride, i * soup.stride + 3), i * 3);
    }
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  }
  geom.setIndex(new THREE.BufferAttribute(soup.tris, 1));
  const flat = geom.toNonIndexed();
  geom.dispose();
  geom = flat;
  geom.computeVertexNormals();
  return geom;
}
