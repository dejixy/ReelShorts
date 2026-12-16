// Entry point for Cloudflare Workers. It wraps the OpenNext worker so that
// episode videos are served with byte ranges (206 Partial Content).
// Workers static assets ignore the Range header, and Safari/iOS refuse to
// play or seek an MP4 without it.
// @ts-ignore `.open-next/worker.js` is generated at build time
import { default as openNext } from "./.open-next/worker.js";

// @ts-ignore re-exported for OpenNext's optional Durable Objects
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/videos/") && (request.method === "GET" || request.method === "HEAD")) {
      return serveWithRanges(request, env);
    }
    return openNext.fetch(request, env, ctx);
  },
};

async function serveWithRanges(request, env) {
  let asset = await env.ASSETS.fetch(new Request(request.url, { method: "GET" }));
  let size = Number(asset.headers.get("content-length"));
  if (asset.ok && !size && request.headers.has("range")) {
    // The asset came back without a length (streamed), so buffer it to know its size.
    const bytes = await asset.arrayBuffer();
    size = bytes.byteLength;
    asset = new Response(bytes, asset);
  }
  const headers = new Headers(asset.headers);
  if (size) headers.set("content-length", String(size));
  headers.set("accept-ranges", "bytes");

  const range = parseRange(request.headers.get("range"), size);
  if (!asset.ok || !size || range === null) {
    if (request.method === "HEAD") asset.body?.cancel();
    return new Response(request.method === "HEAD" ? null : asset.body, { status: asset.status, headers });
  }
  if (range === "invalid") {
    asset.body?.cancel();
    headers.set("content-range", `bytes */${size}`);
    headers.delete("content-length");
    return new Response(null, { status: 416, headers });
  }

  const [start, end] = range;
  headers.set("content-range", `bytes ${start}-${end}/${size}`);
  headers.set("content-length", String(end - start + 1));
  if (request.method === "HEAD") {
    asset.body?.cancel();
    return new Response(null, { status: 206, headers });
  }
  return new Response(slice(asset.body, start, end), { status: 206, headers });
}

// Returns null (no/unsupported range), "invalid" (unsatisfiable) or [start, end].
function parseRange(header, size) {
  if (!header || !size) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let start, end;
  if (m[1] === "") {
    const suffix = Number(m[2]);
    if (suffix === 0) return "invalid";
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (start >= size || start > end) return "invalid";
  return [start, end];
}

// Streams only bytes [start, end] of the body, without copying chunks.
function slice(body, start, end) {
  let offset = 0;
  return body.pipeThrough(
    new TransformStream({
      transform(chunk, controller) {
        const chunkStart = offset;
        offset += chunk.byteLength;
        if (offset <= start || chunkStart > end) {
          if (chunkStart > end) controller.terminate();
          return;
        }
        controller.enqueue(chunk.subarray(Math.max(0, start - chunkStart), Math.min(chunk.byteLength, end - chunkStart + 1)));
        if (offset > end) controller.terminate();
      },
    }),
  );
}
