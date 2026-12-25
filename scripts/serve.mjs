// Tiny static server for the exported site (next start does not serve `output: export`).
// Usage: node scripts/serve.mjs [port]   (serves ./out, 404.html with status 404)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'out');
const port = Number(process.argv[2] || 3101);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2', '.map': 'application/json' };

const resolve = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  const p = path.join(root, clean);
  if (!p.startsWith(root)) return null;
  // Next 16 segment-prefetch files: /x/__next.a.b.txt is stored as /x/__next.a/b.txt (hosts rewrite it).
  const base = path.basename(p);
  const alt = /^__next\..+\.txt$/.test(base) ? path.join(path.dirname(p), base.slice(0, -4).replace(/\./g, (m, i) => (i === 0 ? '.' : '/')).replace('__next/', '__next.') + '.txt') : p;
  for (const c of [p, alt, path.join(p, 'index.html'), p + '.html']) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
};

http.createServer((req, res) => {
  const file = resolve(req.url);
  if (file) {
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    return fs.createReadStream(file).pipe(res);
  }
  const nf = path.join(root, '404.html');
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.existsSync(nf) ? fs.createReadStream(nf).pipe(res) : res.end('Not found');
}).listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
