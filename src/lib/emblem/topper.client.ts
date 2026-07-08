import { parseMlMesh, type RawMesh } from "./topper";

const cache = new Map<string, Promise<RawMesh>>();

/** Fetches and parses a topper mesh from /public/toppers (lazy, cached). */
export function loadTopperClient(file: string): Promise<RawMesh> {
  let mesh = cache.get(file);
  if (!mesh) {
    mesh = fetch(`/toppers/${file}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load topper ${file}`);
        return res.arrayBuffer();
      })
      .then(parseMlMesh);
    cache.set(file, mesh);
  }
  return mesh;
}
