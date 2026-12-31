// Dev-only static server: directory index, 404.html for misses, correct MIME types.
// Usage: node scripts/serve.mjs [port]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = Number(process.argv[2] || process.env.PORT || 4321);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
  ".avif": "image/avif", ".ico": "image/x-icon", ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm",
  ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json",
};
// The same moves as vercel.json, so old links can be tested locally.
const MOVED = Object.fromEntries(JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8")).redirects.filter((r) => /^\/(lab|elements)/.test(r.source)).map((r) => [r.source.replace(/(\/index\.html|\/)$/, ""), r.destination]));
const BLOCK = /^\/(node_modules|scripts|qa|\.git)(\/|$)/;

async function resolve(urlPath) {
  let p = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  if (BLOCK.test(p)) return null;
  let file = join(ROOT, p);
  try {
    const s = await stat(file);
    if (s.isDirectory()) {
      if (!urlPath.endsWith("/")) return { redirect: urlPath + "/" };
      file = join(file, "index.html");
      await stat(file);
    }
    return { file };
  } catch { return null; }
}

export function serve(port = PORT) {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    const to = MOVED[url.pathname.replace(/(\/index\.html|\/)$/, "")];
    if (to) { res.writeHead(308, { Location: to + url.search }); return res.end(); }
    if (url.pathname.endsWith('/index.html')) {
      res.writeHead(308, { Location: url.pathname.slice(0, -10) + url.search }); return res.end();
    }
    const r = await resolve(url.pathname);
    if (r?.redirect) { res.writeHead(301, { Location: r.redirect + url.search }); return res.end(); }
    const file = r?.file || join(ROOT, "404.html");
    let body = await readFile(file);
    const type = TYPES[extname(file)] || "application/octet-stream";
    const headers = { "Content-Type": type, "Cache-Control": "no-cache" };
    // Compress text like Vercel does, so local Lighthouse runs are realistic.
    if (/text|javascript|json|xml|svg|manifest/.test(type) && /gzip/.test(req.headers["accept-encoding"] || "")) {
      body = gzipSync(body); headers["Content-Encoding"] = "gzip"; headers.Vary = "Accept-Encoding";
    }
    res.writeHead(r ? 200 : 404, headers);
    res.end(body);
  });
  return new Promise((ok) => server.listen(port, () => ok(server)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await serve();
  console.log(`ARC Labs → http://localhost:${PORT}`);
}
