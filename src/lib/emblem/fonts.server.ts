import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse, type Font } from "opentype.js";
import { FONTS, type FontId } from "./params";

const cache = new Map<FontId, Promise<Font>>();

export function loadFontServer(id: FontId): Promise<Font> {
  let font = cache.get(id);
  if (!font) {
    font = readFile(path.join(process.cwd(), "src/lib/emblem/fonts", FONTS[id].file)).then(
      (buf) => parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)),
    );
    cache.set(id, font);
  }
  return font;
}
