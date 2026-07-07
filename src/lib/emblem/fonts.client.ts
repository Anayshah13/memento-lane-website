import { parse, type Font } from "opentype.js";
import { FONTS, type FontId } from "./params";

const cache = new Map<FontId, Promise<Font>>();

export function loadFontClient(id: FontId): Promise<Font> {
  let font = cache.get(id);
  if (!font) {
    font = fetch(`/fonts/${FONTS[id].file}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load font ${id}`);
        return res.arrayBuffer();
      })
      .then((buf) => parse(buf));
    cache.set(id, font);
  }
  return font;
}
