import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseMlMesh, type RawMesh } from "./topper";

const cache = new Map<string, Promise<RawMesh>>();

/** Reads and parses a topper mesh from public/toppers on the server (cached). */
export function loadTopperServer(file: string): Promise<RawMesh> {
  let mesh = cache.get(file);
  if (!mesh) {
    mesh = readFile(path.join(process.cwd(), "public/toppers", file)).then((buf) =>
      parseMlMesh(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)),
    );
    cache.set(file, mesh);
  }
  return mesh;
}
