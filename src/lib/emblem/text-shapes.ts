import type { Font } from "opentype.js";
import * as THREE from "three";

/** Converts text to three.js shapes (y flipped up, baseline at y=0). */
export function textToShapes(
  font: Font,
  text: string,
  sizeUnits: number,
): { shapes: THREE.Shape[]; width: number; height: number } {
  const path = font.getPath(text, 0, 0, sizeUnits, { kerning: true });
  const shapePath = new THREE.ShapePath();
  for (const cmd of path.commands) {
    switch (cmd.type) {
      case "M":
        shapePath.moveTo(cmd.x, -cmd.y);
        break;
      case "L":
        shapePath.lineTo(cmd.x, -cmd.y);
        break;
      case "Q":
        shapePath.quadraticCurveTo(cmd.x1, -cmd.y1, cmd.x, -cmd.y);
        break;
      case "C":
        shapePath.bezierCurveTo(cmd.x1, -cmd.y1, cmd.x2, -cmd.y2, cmd.x, -cmd.y);
        break;
      case "Z":
        shapePath.currentPath?.closePath();
        break;
    }
  }
  const box = path.getBoundingBox();
  return {
    shapes: shapePath.toShapes(true),
    width: box.x2 - box.x1,
    height: box.y2 - box.y1,
  };
}
