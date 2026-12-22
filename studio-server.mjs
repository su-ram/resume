// 편집용 로컬 서버. 실행: node studio-server.mjs  →  http://localhost:3000/studio
// npx serve와 같은 주소로 페이지를 보여 주고, 편집 화면의 저장을 이 폴더에 바로 쓴다. 이 컴퓨터에서만 열린다.
import { createServer } from 'node:http';
import { readFile, writeFile, stat } from 'node:fs/promises';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url)), PORT = Number(process.env.PORT) || 3000;
const WRITABLE = new Set(['career.html', 'assets/project.css']);
const LOCAL = new Set([`localhost:${PORT}`, `127.0.0.1:${PORT}`]);
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const send = (res, code, body, type = 'text/plain; charset=utf-8') => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body); };

async function save(req, res) {
  // 다른 사이트가 몰래 저장을 요청하지 못하게 이 주소에서 온 요청만 받는다
  if (req.headers.origin !== `http://${req.headers.host}` || !/^application\/json/.test(req.headers['content-type'] || '')) return send(res, 403, 'forbidden');
  const parts = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 5e6) return send(res, 413, 'too large'); parts.push(c); }
  let files;
  try { files = Object.entries(JSON.parse(Buffer.concat(parts).toString('utf8'))); } catch { return send(res, 400, 'bad json'); }
  if (!files.length || files.some(([p, t]) => !WRITABLE.has(p) || typeof t !== 'string' || !t.trim())) return send(res, 400, 'bad file');
  for (const [p, t] of files) await writeFile(join(ROOT, p), t);
  console.log(`${new Date().toLocaleTimeString('ko-KR')} 저장: ${files.map(([p]) => p).join(', ')}`);
  send(res, 200, 'saved');
}

createServer(async (req, res) => {
  try {
    if (!LOCAL.has(req.headers.host)) return send(res, 403, 'forbidden');
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path === '/__save') return req.method === 'POST' ? await save(req, res) : send(res, 405, 'POST only');
    let file = normalize(join(ROOT, path));
    if (file !== ROOT && file !== ROOT + sep && !file.startsWith(ROOT + sep) || path.split('/').some((x) => x.startsWith('.'))) return send(res, 404, '없는 페이지입니다');
    const info = await stat(file).catch(() => null);
    if (info?.isDirectory()) file = join(file, 'index.html'); else if (!info && !extname(file)) file += '.html';
    send(res, 200, await readFile(file), TYPE[extname(file).toLowerCase()] || 'application/octet-stream');
  } catch (e) { send(res, e.code === 'ENOENT' ? 404 : 500, e.code === 'ENOENT' ? '없는 페이지입니다' : '열지 못했습니다'); }
}).on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `${PORT}번 주소를 이미 다른 서버가 쓰고 있습니다. 켜 둔 npx serve를 Ctrl+C로 끈 뒤 다시 실행해 주세요.` : e.message); process.exit(1);
}).listen(PORT, '127.0.0.1', () => console.log(`편집 화면: http://localhost:${PORT}/studio\n경력기술서: http://localhost:${PORT}/career`));
