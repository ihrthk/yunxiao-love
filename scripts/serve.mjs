// ============================================
// 本地预览：node scripts/serve.mjs → http://localhost:8787/
// 把 dist/ 当成一个网站根目录发出来，路径和线上完全一样
// ============================================
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist');
const PORT = Number(process.env.PORT) || 8787;
const TYPES = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/manifest+json', '.webmanifest': 'application/manifest+json' };

if (!existsSync(join(ROOT, 'index.html'))) {
  console.error('还没构建，先跑 npm run build');
  process.exit(1);
}

createServer(async (req, res) => {
  // 只允许访问 dist 里面的文件
  let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(ROOT, p);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (file.endsWith('/')) file += 'index.html';
  if (!file.startsWith(ROOT) || !existsSync(file) || statSync(file).isDirectory()) file = join(ROOT, '404.html');
  const body = await readFile(file);
  res.writeHead(file.endsWith('404.html') ? 404 : 200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(body);
}).listen(PORT, () => console.log(`预览：http://localhost:${PORT}/  （Ctrl+C 停止）`));
