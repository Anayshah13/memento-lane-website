import type { Font } from "opentype.js";
import * as THREE from "three";
import { SIZES, type EmblemParams } from "./params";
import { textToShapes } from "./text-shapes";

export interface EmblemFonts {
  /** Font selected by the user (initials always; name in stacked layout). */
  display: Font;
  /** Script font — always used for the name in the overlap layout. */
  script: Font;
}

export interface EmblemBuild {
  parts: THREE.BufferGeometry[];
  widthMm: number;
  heightMm: number;
  depthMm: number;
}

const BASE_SIZE = 100; // workspace font size for initials
const MIN_DEPTH_MM = 3;
const CURVE_SEGMENTS = 8;

function extrudeShapes(shapes: THREE.Shape[], depth: number): THREE.BufferGeometry[] {
  return shapes.map(
    (shape) =>
      new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: CURVE_SEGMENTS }),
  );
}

function groupBox(parts: THREE.BufferGeometry[]): THREE.Box3 {
  const box = new THREE.Box3();
  for (const g of parts) {
    g.computeBoundingBox();
    box.union(g.boundingBox!);
  }
  return box;
}

/** Translates a group so its xy-center sits at (cx, cy); z untouched. */
function centerGroupAt(parts: THREE.BufferGeometry[], cx: number, cy: number) {
  const box = groupBox(parts);
  const c = box.getCenter(new THREE.Vector3());
  for (const g of parts) g.translate(cx - c.x, cy - c.y, 0);
}

function roundedBarShape(width: number, height: number): THREE.Shape {
  const r = height / 2;
  const s = new THREE.Shape();
  const x0 = -width / 2;
  const y0 = -height / 2;
  s.moveTo(x0 + r, y0);
  s.lineTo(x0 + width - r, y0);
  s.absarc(x0 + width - r, 0, r, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(x0 + r, y0 + height);
  s.absarc(x0 + r, 0, r, Math.PI / 2, (3 * Math.PI) / 2, false);
  return s;
}

/** Shrinks text until it fits maxWidth; returns geometry-ready shapes. */
function fitText(font: Font, text: string, startSize: number, maxWidth: number, minSize: number) {
  let size = startSize;
  let measured = textToShapes(font, text, size);
  while (measured.width > maxWidth && size > minSize) {
    size *= 0.95;
    measured = textToShapes(font, text, size);
  }
  return measured;
}

export function buildEmblem(params: EmblemParams, fonts: EmblemFonts): EmblemBuild {
  const parts: THREE.BufferGeometry[] = [];

  const initials = textToShapes(fonts.display, params.initials, BASE_SIZE);
  const iHeight = initials.height;
  const iDepth = 0.32 * iHeight;

  if (params.layout === "overlap") {
    // Big initial(s), script name laid across the midline, protruding forward.
    const name = fitText(fonts.script, params.name, 0.42 * BASE_SIZE, initials.width * 1.15, 14);
    const prot = 0.06 * iHeight;

    const iParts = extrudeShapes(initials.shapes, iDepth);
    centerGroupAt(iParts, 0, 0);
    const nParts = extrudeShapes(name.shapes, iDepth + prot);
    centerGroupAt(nParts, 0, -0.05 * iHeight);
    parts.push(...iParts, ...nParts);
  } else {
    // Initials standing on a rounded nameplate bar with the name embossed on it.
    const name = fitText(
      fonts.display,
      params.name,
      0.3 * BASE_SIZE,
      Math.max(initials.width * 1.0, 40),
      12,
    );
    const barWidth = Math.max(initials.width * 1.05, name.width * 1.25);
    const barHeight = Math.max(name.height * 1.45, 0.16 * iHeight);
    const prot = 0.05 * iHeight;

    const bar = new THREE.ExtrudeGeometry(roundedBarShape(barWidth, barHeight), {
      depth: iDepth,
      bevelEnabled: false,
      curveSegments: CURVE_SEGMENTS,
    });
    // Bar centered at origin; initials above, overlapping the bar's top edge.
    const overlap = 0.04 * iHeight;
    const iParts = extrudeShapes(initials.shapes, iDepth);
    const iBox = groupBox(iParts);
    const iSize = iBox.getSize(new THREE.Vector3());
    centerGroupAt(iParts, 0, barHeight / 2 - overlap + iSize.y / 2);
    const nParts = extrudeShapes(name.shapes, iDepth + prot);
    centerGroupAt(nParts, 0, 0);
    parts.push(bar, ...iParts, ...nParts);
  }

  // Scale actual bounds to the target physical width, enforcing print-safe depth.
  const box = groupBox(parts);
  const size = box.getSize(new THREE.Vector3());
  const scale = SIZES[params.size].widthMm / size.x;
  const zScale = Math.max(scale, MIN_DEPTH_MM / iDepth);
  const center = box.getCenter(new THREE.Vector3());
  for (const g of parts) {
    g.translate(-center.x, -center.y, -box.min.z);
    g.scale(scale, scale, zScale);
  }

  const finalSize = groupBox(parts).getSize(new THREE.Vector3());
  return { parts, widthMm: finalSize.x, heightMm: finalSize.y, depthMm: finalSize.z };
}
