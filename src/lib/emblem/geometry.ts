import type { Font } from "opentype.js";
import * as THREE from "three";
import { resolveInlayMm, SIZES, type EmblemParams, type FontId } from "./params";
import { textToShapes } from "./text-shapes";

export interface EmblemFonts {
  /** Initials font — classic block capitals in overlap; selected font in stacked. */
  display: Font;
  /** Script font — always used for the name in the overlap layout. */
  script: Font;
}

/** Picks fonts for initials vs name from the loaded set. */
export function resolveEmblemFonts(
  params: EmblemParams,
  fonts: Record<FontId, Font>,
): EmblemFonts {
  return {
    display: params.layout === "overlap" ? fonts.classic : fonts[params.font],
    script: fonts.script,
  };
}

export interface EmblemBuild {
  /** Solid bodies (initials, nameplate bar). */
  solids: THREE.BufferGeometry[];
  /** Engraving cutters (tolerance-shrunk name) — boolean-subtracted from the solids. */
  engrave: THREE.BufferGeometry[];
  /** Inlaid name inserts (mw_plate_2) — separate shell for dual-color print / preview. */
  inlay: THREE.BufferGeometry[];
  widthMm: number;
  heightMm: number;
  depthMm: number;
}

const BASE_SIZE = 100;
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

/** Uniform XY shrink around the bounding-box center (OpenSCAD offset approximation). */
function scalePartsXY(parts: THREE.BufferGeometry[], factor: number) {
  const box = groupBox(parts);
  const c = box.getCenter(new THREE.Vector3());
  for (const g of parts) {
    const pos = g.getAttribute("position");
    for (let i = 0; i < pos.count; i++) {
      pos.setX(i, c.x + (pos.getX(i) - c.x) * factor);
      pos.setY(i, c.y + (pos.getY(i) - c.y) * factor);
    }
    pos.needsUpdate = true;
    g.computeBoundingBox();
  }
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

/**
 * OpenSCAD-equivalent name volumes:
 * - `nombre_normal`  → inlay  (Name_Height_mm)
 * - `nombre_negativo` → engrave (Hole_Depth_mm + Extra_Cut_mm, tolerance-shrunk)
 */
function buildNameVolumes(
  shapes: THREE.Shape[],
  bodyDepth: number,
  holeDepth: number,
  nameHeight: number,
  nameY: number,
  extraCut: number,
): { inlay: THREE.BufferGeometry[]; engrave: THREE.BufferGeometry[] } {
  const floorZ = bodyDepth - holeDepth;

  const inlay = extrudeShapes(shapes, nameHeight);
  centerGroupAt(inlay, 0, nameY);
  for (const g of inlay) g.translate(0, 0, floorZ);

  const engrave = extrudeShapes(shapes, holeDepth + extraCut);
  centerGroupAt(engrave, 0, nameY);
  for (const g of engrave) g.translate(0, 0, floorZ);

  return { inlay, engrave };
}

export function buildEmblem(params: EmblemParams, fonts: EmblemFonts): EmblemBuild {
  const solids: THREE.BufferGeometry[] = [];
  const engrave: THREE.BufferGeometry[] = [];
  const inlay: THREE.BufferGeometry[] = [];
  const inlayMm = resolveInlayMm(params.size, params);

  const initials = textToShapes(fonts.display, params.initials, BASE_SIZE);
  const iHeight = initials.height;
  const iDepth = 0.32 * iHeight;

  if (params.layout === "overlap") {
    const name = fitText(fonts.script, params.name, 0.38 * BASE_SIZE, initials.width * 0.92, 1);

    const iParts = extrudeShapes(initials.shapes, iDepth);
    centerGroupAt(iParts, 0, 0);
    solids.push(...iParts);
  } else {
    const name = fitText(
      fonts.display,
      params.name,
      0.3 * BASE_SIZE,
      Math.max(initials.width * 1.0, 40),
      12,
    );
    const barWidth = Math.max(initials.width * 1.05, name.width * 1.3);
    const barHeight = Math.max(name.height * 1.5, 0.14 * iHeight);

    const bar = new THREE.ExtrudeGeometry(roundedBarShape(barWidth, barHeight), {
      depth: iDepth,
      bevelEnabled: false,
      curveSegments: CURVE_SEGMENTS,
    });
    const overlap = 0.04 * iHeight;
    const iParts = extrudeShapes(initials.shapes, iDepth);
    const iBox = groupBox(iParts);
    const iSize = iBox.getSize(new THREE.Vector3());
    centerGroupAt(iParts, 0, barHeight / 2 - overlap + iSize.y / 2);
    solids.push(bar, ...iParts);
  }

  // Scale to target physical width (mm).
  const box = groupBox(solids);
  const size = box.getSize(new THREE.Vector3());
  const scale = SIZES[params.size].widthMm / size.x;
  const zScale = Math.max(scale, MIN_DEPTH_MM / iDepth);
  const center = box.getCenter(new THREE.Vector3());
  for (const g of solids) {
    g.translate(-center.x, -center.y, -box.min.z);
    g.scale(scale, scale, zScale);
  }

  const bodyDepthMm = groupBox(solids).getSize(new THREE.Vector3()).z;
  const holeDepthMm = Math.min(inlayMm.holeDepthMm, bodyDepthMm * 0.85);
  const nameHeightMm = Math.min(inlayMm.nameHeightMm, bodyDepthMm);

  // Convert mm targets back to pre-scaled workspace units for name extrusion.
  const holeDepthWs = holeDepthMm / zScale;
  const nameHeightWs = nameHeightMm / zScale;
  const namePosWs = inlayMm.namePositionMm / scale;
  const extraCutWs = inlayMm.extraCutMm / zScale;
  const bodyDepthWs = iDepth;

  const nameFont = params.layout === "overlap" ? fonts.script : fonts.display;
  const nameFit = fitText(
    nameFont,
    params.name,
    params.layout === "overlap" ? 0.38 * BASE_SIZE : 0.3 * BASE_SIZE,
    params.layout === "overlap" ? initials.width * 0.92 : Math.max(initials.width, 40),
    params.layout === "overlap" ? 1 : 12,
  );
  const nameY = params.layout === "overlap" ? namePosWs : 0;

  const { inlay: nInlay, engrave: nEngrave } = buildNameVolumes(
    nameFit.shapes,
    bodyDepthWs,
    holeDepthWs,
    nameHeightWs,
    nameY,
    extraCutWs,
  );

  for (const g of [...nInlay, ...nEngrave]) {
    g.translate(-center.x, -center.y, -box.min.z);
    g.scale(scale, scale, zScale);
  }

  // nombre_negativo: shrink cutter by Tolerance_mm (OpenSCAD offset).
  const inlayWidthMm = groupBox(nInlay).getSize(new THREE.Vector3()).x;
  const tolFactor = Math.max(0.85, 1 - (2 * inlayMm.toleranceMm) / Math.max(inlayWidthMm, 1));
  scalePartsXY(nEngrave, tolFactor);

  inlay.push(...nInlay);
  engrave.push(...nEngrave);

  const finalSize = groupBox(solids).getSize(new THREE.Vector3());
  return { solids, engrave, inlay, widthMm: finalSize.x, heightMm: finalSize.y, depthMm: finalSize.z };
}
