// Same-origin Web Worker (/kit/sgcity-worker.js) for zero-jank Singapore tile streaming &
// L3-L5 architectural reticulation. Fetches gzipped spatial tiles, decompresses natively via
// DecompressionStream("gzip"), builds 36-byte/vertex GPU-ready buffers + 4-species tree
// instance arrays off-thread, and transfers raw ArrayBuffers zero-copy back to the main thread.

import { buildTileBuffers, type SpatialTile } from "../sgcity/reticulate.ts";

interface TileReq {
  id: number;
  key: string;
  url: string;
  highDetail: boolean;
}

self.onmessage = async (ev: MessageEvent<TileReq>) => {
  const { id, key, url, highDetail } = ev.data;
  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    let data: SpatialTile;
    if (url.endsWith(".gz")) {
      const ds = new DecompressionStream("gzip");
      const text = await new Response(resp.body!.pipeThrough(ds)).text();
      data = JSON.parse(text) as SpatialTile;
    } else {
      data = (await resp.json()) as SpatialTile;
    }
    const built = buildTileBuffers(data, { highDetail });
    const transfers: Transferable[] = [
      built.greenBuf,
      built.roadBuf,
      built.bldgBuf,
      built.reticInstBuf,
      built.treeSpecies[0],
      built.treeSpecies[1],
      built.treeSpecies[2],
      built.treeSpecies[3],
    ];
    (self as unknown as { postMessage: (msg: unknown, transfer: Transferable[]) => void }).postMessage(
      { id, key, ok: true, built },
      transfers,
    );
  } catch (err) {
    (self as unknown as { postMessage: (msg: unknown) => void }).postMessage({
      id,
      key,
      ok: false,
      error: String(err),
    });
  }
};
