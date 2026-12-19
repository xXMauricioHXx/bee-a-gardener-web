// PROTOTYPE - NOT FOR PRODUCTION
// Local test server for the game: serves prototypes/bee-a-gardener on http://localhost:8765 and takes one
// write, POST /__login-garden, which saves the garden built in ?edit=login to assets/login-garden.js.
// Only for this computer: it listens on 127.0.0.1 and is never deployed (firebase.json ignores tools/).
// Run it from anywhere:  node prototypes/bee-a-gardener/tools/dev-server.mjs   (PORT=xxxx to change the port)
import { createServer } from 'node:http';
import { readFile, writeFile, stat } from 'node:fs/promises';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT) || 8765;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml',
};
const MAX_BODY = 4 * 1024 * 1024;

async function saveLoginGarden(req, res) {
  let size = 0; const parts = [];
  for await (const chunk of req) { size += chunk.length; if (size > MAX_BODY) return send(res, 413, 'too big'); parts.push(chunk); }
  let body;
  try { body = JSON.parse(Buffer.concat(parts).toString('utf8')); } catch { return send(res, 400, 'not JSON'); }
  const ok = body && typeof body.save === 'object' && Array.isArray(body.save.plots) && body.cam && Number.isFinite(body.cam.z);
  if (!ok) return send(res, 400, 'expected { save: { plots: [...] }, cam: { x, y, z } }');
  const out = '// PROTOTYPE - NOT FOR PRODUCTION\n'
    + '// The garden behind the login screen: { save, cam }, built in ?edit=login on localhost and written here by\n'
    + `// tools/dev-server.mjs (${new Date().toISOString()}). Edit it in the game, not by hand.\n`
    + `window.LOGIN_GARDEN = ${JSON.stringify({ save: body.save, cam: body.cam })};\n`;
  await writeFile(join(root, 'assets', 'login-garden.js'), out, 'utf8');
  console.log(`assets/login-garden.js written (${out.length} bytes)`);
  send(res, 200, 'saved');
}

function send(res, code, text, type = 'text/plain; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(text);
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (req.method === 'POST' && url.pathname === '/__login-garden') return await saveLoginGarden(req, res);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'method not allowed');
    let path = normalize(join(root, decodeURIComponent(url.pathname)));
    if (path !== root && !path.startsWith(root + sep)) return send(res, 403, 'forbidden'); // nothing outside the game folder
    if ((await stat(path).catch(() => null))?.isDirectory()) path = join(path, 'index.html');
    const data = await readFile(path).catch(() => null);
    if (!data) return send(res, 404, 'not found');
    res.writeHead(200, { 'Content-Type': TYPES[extname(path).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch (e) { console.error(e); send(res, 500, 'error'); }
}).listen(port, '127.0.0.1', () => console.log(`Bee a Gardener on http://localhost:${port}  (edit the login garden: http://localhost:${port}/?edit=login)`));
