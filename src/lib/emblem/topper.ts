import * as THREE from "three";

export interface RawMesh {
  positions: Float32Array;
  indices: Uint32Array;
}

/** Parses the compact .mlmesh binary (magic "MLM1", vertCount, triCount, positions, indices). */
export function parseMlMesh(buffer: ArrayBuffer): RawMesh {
  const dv = new DataView(buffer);
  const magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (magic !== "MLM1") throw new Error("Not an mlmesh file");
  const vertCount = dv.getUint32(4, true);
  const triCount = dv.getUint32(8, true);
  return {
    positions: new Float32Array(buffer, 12, vertCount * 3),
    indices: new Uint32Array(buffer.slice(12 + vertCount * 3 * 4, 12 + vertCount * 3 * 4 + triCount * 3 * 4)),
  };
}

export interface EmblemDims {
  widthMm: number;
  heightMm: number;
  depthMm: number;
}

const TOPPER_HEIGHT_RATIO = 0.5; // topper height vs emblem height
const TOPPER_MAX_WIDTH_RATIO = 0.7; // never wider than this fraction of the emblem
const SINK_MM = 3; // how far the feet sink into the letter top so it fuses

/**
 * Builds the topper geometry in the emblem's mm frame: standing on top-center of
 * the letters (X centered, Z centered on the body, feet sunk into the top edge).
 * The source mesh already has feet on y=0 and is X/Z-centered (see convert-topper).
 */
export function buildTopperGeometry(mesh: RawMesh, dims: EmblemDims): THREE.BufferGeometry {
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(mesh.positions.slice(), 3));
  geom.setIndex(new THREE.BufferAttribute(mesh.indices.slice(), 1));
  geom.computeBoundingBox();
  const size = geom.boundingBox!.getSize(new THREE.Vector3());

  let scale = (dims.heightMm * TOPPER_HEIGHT_RATIO) / size.y;
  const maxWidth = dims.widthMm * TOPPER_MAX_WIDTH_RATIO;
  if (size.x * scale > maxWidth) scale = maxWidth / size.x;
  geom.scale(scale, scale, scale);

  // Emblem frame: X∈[-w/2,w/2], Y∈[-h/2,h/2], Z∈[0,depth]. Rest feet on the top edge.
  geom.translate(0, dims.heightMm / 2 - SINK_MM, dims.depthMm / 2);
  geom.computeVertexNormals();
  return geom;
}
