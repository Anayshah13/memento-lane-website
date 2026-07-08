/**
 * Offline: converts a raw animal OBJ into a compact, decimated .mlmesh binary
 * the web app ships and prints. Reorients Z-up → three.js Y-up, drops the model
 * onto y=0 (feet on the letter), centers X/Z, decimates, and writes positions +
 * indices. Run: pnpm exec tsx scripts/convert-topper.ts <in.obj> <out.mlmesh> [targetTris]
 */
import { readFileSync, writeFileSync } from "node:fs";
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { SimplifyModifier } from "three/addons/modifiers/SimplifyModifier.js";

const [, , inPath, outPath, targetTrisRaw] = process.argv;
if (!inPath || !outPath) {
  console.error("usage: convert-topper.ts <in.obj> <out.mlmesh> [targetTris=14000]");
  process.exit(1);
}
const targetTris = Number(targetTrisRaw ?? 14000);

// Parse OBJ vertices + faces (quads/polygons → triangle fan). Positions only.
const verts: number[] = [];
const flat: number[] = [];
for (const line of readFileSync(inPath, "utf8").split("\n")) {
  if (line.startsWith("v ")) {
    const [, x, y, z] = line.trim().split(/\s+/);
    verts.push(+x, +y, +z);
  } else if (line.startsWith("f ")) {
    const idx = line
      .trim()
      .slice(2)
      .split(/\s+/)
      .map((tok) => parseInt(tok.split("/")[0], 10) - 1);
    for (let i = 1; i < idx.length - 1; i++) {
      for (const v of [idx[0], idx[i], idx[i + 1]]) flat.push(verts[v * 3], verts[v * 3 + 1], verts[v * 3 + 2]);
    }
  }
}

let geom = new THREE.BufferGeometry();
geom.setAttribute("position", new THREE.Float32BufferAttribute(flat, 3));
geom = mergeVertices(geom);
const startTris = geom.getIndex()!.count / 3;
console.log(`parsed: ${geom.getAttribute("position").count} verts, ${startTris} tris`);

// Reorient Z-up → Y-up as a cyclic (proper) rotation: newX=oldY, newY=oldZ, newZ=oldX.
const pos = geom.getAttribute("position") as THREE.BufferAttribute;
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
  pos.setXYZ(i, y, z, x);
}
pos.needsUpdate = true;

// Decimate toward the target triangle budget.
if (startTris > targetTris) {
  const removeVerts = Math.min(
    geom.getAttribute("position").count - 4,
    Math.floor((geom.getAttribute("position").count * (startTris - targetTris)) / startTris),
  );
  geom = new SimplifyModifier().modify(geom, removeVerts);
  geom = mergeVertices(geom.toNonIndexed());
  console.log(`decimated: ${geom.getIndex()!.count / 3} tris`);
}

// Drop feet to y=0, center X/Z.
geom.computeBoundingBox();
const b = geom.boundingBox!;
geom.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);

const outPos = geom.getAttribute("position").array as Float32Array;
const outIdx = new Uint32Array(geom.getIndex()!.array);
const vc = outPos.length / 3;
const tc = outIdx.length / 3;

const buf = new ArrayBuffer(12 + outPos.byteLength + outIdx.byteLength);
const dv = new DataView(buf);
new TextEncoder().encodeInto("MLM1", new Uint8Array(buf, 0, 4));
dv.setUint32(4, vc, true);
dv.setUint32(8, tc, true);
new Float32Array(buf, 12, outPos.length).set(outPos);
new Uint32Array(buf, 12 + outPos.byteLength, outIdx.length).set(outIdx);
writeFileSync(outPath, Buffer.from(buf));
console.log(`wrote ${outPath}: ${vc} verts, ${tc} tris, ${(buf.byteLength / 1024).toFixed(0)} KB`);
