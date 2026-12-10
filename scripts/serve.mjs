import http from "node:http";
import path from "node:path";
import { createReadStream } from "node:fs";
import { createGzip } from "node:zlib";
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../dist/", import.meta.url));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
const port = Number(process.env.PORT || 4178);
http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      const relative = decodeURIComponent(url.pathname).replace(/^\/+/, "");
      let file = path.resolve(root, relative);
      if (path.relative(root, file).startsWith("..")) {
        res.writeHead(403).end();
        return;
      }
      const s = await stat(file);
      if (s.isDirectory()) {
        if (!url.pathname.endsWith("/")) {
          res
            .writeHead(308, { Location: url.pathname + "/" + url.search })
            .end();
          return;
        }
        file = path.join(file, "index.html");
      }
      await stat(file);
      const ext = path.extname(file);
      const gzip =
        [".html", ".css", ".js", ".svg", ".xml", ".txt"].includes(ext) &&
        /\bgzip\b/.test(req.headers["accept-encoding"] || "");
      res.writeHead(200, {
        "Content-Type": mime[ext] || "application/octet-stream",
        "Cache-Control": [".woff2", ".avif", ".webp", ".png"].includes(ext)
          ? "public, max-age=604800"
          : "no-cache",
        Vary: "Accept-Encoding",
        ...(gzip ? { "Content-Encoding": "gzip" } : {}),
      });
      const stream = createReadStream(file);
      (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
    } catch {
      res
        .writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
        .end("Página não encontrada.");
    }
  })
  .listen(port, "127.0.0.1", () =>
    console.log("Local: http://127.0.0.1:" + port),
  );
