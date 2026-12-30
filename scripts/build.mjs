// ============================================
// 构建：node scripts/build.mjs
// 把 sites.mjs 和样式拼成 dist/index.html、dist/404.html，
// 并把 public/ 里的其余文件原样拷到 dist/
// 样式和脚本直接写在网页里，打开页面只需下载这一个文件
// ============================================
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, sites } from '../sites.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const read = (f) => readFileSync(join(ROOT, f), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ----------------------------------------
// 标志：一个爱心，放在黄色圆角方块里
// ----------------------------------------
const heart = `<path d="M50 79 C22 60 14 38 27 27 C37 19 47 24 50 33 C53 24 63 19 73 27 C86 38 78 60 50 79 Z" fill="#ff6b4a" stroke="#22252e" stroke-width="5" stroke-linejoin="round"/>`;
const logo = `<svg class="logo" viewBox="0 0 100 100" width="44" height="44" aria-hidden="true"><rect width="100" height="100" rx="26" fill="#ffc94d" stroke="#22252e" stroke-width="5"/>${heart}</svg>`;

// ----------------------------------------
// 卡片封面
// ----------------------------------------
const cover = (s) => {
  if (s.cover.type === 'inline') {
    // id 用来让样式找到这张会动的图；脚本跑起来之前线条是画好的，不会出现空白
    const svg = read(`public/${s.cover.src}`).replace('<svg ', `<svg id="draw" class="cover-svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" `);
    return svg;
  }
  return `<img class="cover-img" src="/${s.cover.src}" alt="${esc(s.cover.alt)}" width="640" height="400" decoding="async">`;
};

const card = (s) => `<a class="card" href="${s.url}" style="--c:${s.color};--soft:${s.soft}">
  <div class="cover">${cover(s)}<span class="kind">${esc(s.kind)}</span></div>
  <div class="body">
    <div class="names"><h2>${esc(s.name)}</h2><span class="en">${esc(s.nameEn)}</span></div>
    <p class="headline">${esc(s.headline)}</p>
    <p class="detail">${esc(s.detail)}</p>
    <ul class="tags">${s.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    <div class="row"><span class="ages">${esc(s.ages)}</span><span class="go">${esc(s.button)}<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
  </div>
</a>`;

// ----------------------------------------
// 样式
// ----------------------------------------
const css = read('src/style.css');

// ----------------------------------------
// 脚本：让一笔画的线条一笔一笔画出来
// ----------------------------------------
const js = read('src/app.js');

const head = (title, description) => `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="zh_CN">
<meta property="og:site_name" content="${esc(site.title)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site.url}">
<meta property="og:image" content="${site.url}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="theme-color" content="#ffc94d">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icons/icon-180.png">
<link rel="manifest" href="/site.webmanifest">
<style>${css}</style>
</head>`;

const index = `${head(`${site.title} · ${site.tagline}`, site.description)}
<body>
<header class="top"><a class="brand" href="/">${logo}<span>${esc(site.title)}</span></a><span class="pill">免费 · 不用注册</span></header>
<main>
  <section class="hero">
    <h1>今天想玩什么？</h1>
    <p>${esc(site.tagline)}，点一下就开玩。手机、平板、电脑都能用。</p>
  </section>
  <section class="grid">${sites.map(card).join('\n')}</section>
</main>
<footer class="foot"><span>${site.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span><a href="${site.github}" target="_blank" rel="noopener">在 GitHub 上看源码</a></footer>
<script>${js}</script>
</body>
</html>
`;

const notFound = `${head(`找不到这一页 · ${site.title}`, site.description)}
<body>
<header class="top"><a class="brand" href="/">${logo}<span>${esc(site.title)}</span></a></header>
<main class="lost">
  <h1>这一站还没有东西</h1>
  <p>网址可能打错了。回到乐园重新选一个吧。</p>
  <a class="home" href="/">回乐园</a>
  <ul class="grid">${sites.map(card).join('\n')}</ul>
</main>
<script>${js}</script>
</body>
</html>
`;

// ----------------------------------------
// 输出
// ----------------------------------------
mkdirSync(DIST, { recursive: true });
writeFileSync(join(DIST, 'index.html'), index);
writeFileSync(join(DIST, '404.html'), notFound);
// 除网页外的其余文件（封面图、图标、分享图、缓存头设置）
cpSync(join(ROOT, 'public'), DIST, { recursive: true });
console.log(`已生成 ${sites.length} 个站点的导航页 → dist/index.html（${(index.length / 1024).toFixed(1)} KB）`);
