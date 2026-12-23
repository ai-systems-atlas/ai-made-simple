// Opens the finished site at an address, only for this computer.
// With a double click on index.html, a Mac can block the style and the drawings: the browser needs permission for the Documents folder.
//   npm start   ->   http://127.0.0.1:4173/        PORT=5000 npm start, to use another port
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), '_site');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.xml': 'application/xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };

// The file for an address, or nothing if it doesn't exist or is outside _site.
function find(url) {
  try {
    const root = fs.realpathSync(out);
    let file = path.join(root, decodeURIComponent(url.split(/[?#]/)[0]));
    if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    file = fs.realpathSync(file);
    return file.startsWith(root + path.sep) && fs.statSync(file).isFile() ? file : undefined;
  } catch { return undefined; }
}

const server = http.createServer((request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) return response.writeHead(405).end();
  const file = find(request.url);
  if (!file) return response.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
  response.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
  if (request.method === 'HEAD') return response.end();
  fs.createReadStream(file).on('error', () => response.destroy()).pipe(response);
});

if (!fs.existsSync(path.join(out, 'index.html'))) {
  console.error('_site is not built yet: npm run build');
  process.exit(1);
}
server.on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? 'That port is busy. The site may be open already. To use another one: PORT=5000 npm start' : e.message);
  process.exit(1);
});
server.listen(Number(process.env.PORT ?? 4173), '127.0.0.1', () => console.log(`Open http://127.0.0.1:${server.address().port}/   To stop: Ctrl+C`));
