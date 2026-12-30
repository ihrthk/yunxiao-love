// ============================================
// 生成站点图标和分享图：node scripts/assets.mjs
// 用无头 Chrome 把 SVG 模板渲染成 PNG（独立目录，与日常用的 Chrome 互不影响）
// ============================================
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { site, sites } from '../sites.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const tmp = join(tmpdir(), 'yunxiao-love-assets');
mkdirSync(tmp, { recursive: true });

const shoot = (name, svg, w, h, out) => {
  const f = join(tmp, `${name}.svg`);
  writeFileSync(f, svg, 'utf8');
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--user-data-dir=${join(tmp, 'profile')}`, `--screenshot=${out}`, `--window-size=${w},${h}`, 'file://' + f],
  { stdio: 'ignore', timeout: 60000 });
  console.log('生成', out.replace(ROOT + '/', ''));
};

const FONT = 'PingFang SC, Microsoft YaHei, sans-serif';

// ----------------------------------------
// 图标：黄色圆角方块 + 爱心
// ----------------------------------------
const icon = (size, frame) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="22" fill="#ffc94d"/>${frame ? '<rect x="5" y="5" width="90" height="90" rx="19" fill="none" stroke="#22252e" stroke-width="3"/>' : ''}
  <path d="M50 79 C22 60 14 38 27 27 C37 19 47 24 50 33 C53 24 63 19 73 27 C86 38 78 60 50 79 Z" fill="#ff6b4a" stroke="#22252e" stroke-width="5" stroke-linejoin="round"/></svg>`;
mkdirSync(join(ROOT, 'public/icons'), { recursive: true });
shoot('icon-192', icon(192, true), 192, 192, join(ROOT, 'public/icons/icon-192.png'));
shoot('icon-512', icon(512, true), 512, 512, join(ROOT, 'public/icons/icon-512.png'));
shoot('icon-180', icon(180, false), 180, 180, join(ROOT, 'public/icons/icon-180.png'));
// 老浏览器和部分爬虫不看页面里的声明，只会固定来要 /favicon.ico
shoot('icon-32', icon(32, true), 32, 32, join(tmp, 'icon-32.png'));
execFileSync('sips', ['-z', '32', '32', join(tmp, 'icon-32.png'), '--out', join(ROOT, 'public/favicon.ico')], { stdio: 'ignore' });
console.log('生成 public/favicon.ico');

// ----------------------------------------
// 分享图 1200×630：左边是字，右边是各个站的样子
// ----------------------------------------
// 封面图去掉它自己的底色和点阵，只留贴纸
const stickerSvg = (file) => readFileSync(join(ROOT, 'public', file), 'utf8').replace(/^[\s\S]*?<rect width="640"[^\n]*\n/, '').replace(/<\/svg>\s*$/, '');
// 场景图整张搬进来，去掉它自己的外层标签，换上我们要的位置和大小
const pictureSvg = (file) => readFileSync(join(ROOT, 'public', file), 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const sticker = sites.find((s) => s.cover.type === 'inline');
const picture = sites.find((s) => s.cover.type === 'image');
const names = sites.map((s) => s.name).join(' · ');
// 左栏从 84 到 600，右边的图从 620 开始，两边不重叠
const pill = (t, y, fill, color) => `<g transform="translate(84 ${y})"><rect width="${[...t].length * 26 + 56}" height="62" rx="31" fill="${fill}" stroke="#22252e" stroke-width="5"/>
    <text x="${([...t].length * 26 + 56) / 2}" y="43" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" fill="${color}">${t}</text></g>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#22252e" opacity="0.08"/></pattern>
  <clipPath id="clip"><rect width="500" height="312" rx="28"/></clipPath></defs>
  <rect width="1200" height="630" fill="#fffaf0"/><rect width="1200" height="630" fill="url(#dots)"/>
  <rect x="16" y="16" width="1168" height="598" rx="40" fill="none" stroke="#22252e" stroke-width="6"/>
  <g transform="translate(84 84) rotate(-6) scale(.8)"><rect width="100" height="100" rx="26" fill="#ffc94d" stroke="#22252e" stroke-width="5"/>
    <path d="M50 79 C22 60 14 38 27 27 C37 19 47 24 50 33 C53 24 63 19 73 27 C86 38 78 60 50 79 Z" fill="#ff6b4a" stroke="#22252e" stroke-width="5" stroke-linejoin="round"/></g>
  <text x="184" y="150" font-family="${FONT}" font-size="64" font-weight="900" fill="#22252e">${site.title}</text>
  <text x="84" y="236" font-family="${FONT}" font-size="38" font-weight="600" fill="#475467">${site.tagline}</text>
  <path d="M84 266 Q150 258 220 264 T350 262" fill="none" stroke="#ffc94d" stroke-width="12" stroke-linecap="round"/>
  ${pill('免费 · 不用注册', 310, '#2f6fed', '#fff')}
  ${pill('手机平板电脑都能玩', 396, '#fff', '#22252e')}
  <text x="84" y="536" font-family="${FONT}" font-size="30" font-weight="800" fill="#22252e">${names}</text>
  <text x="84" y="582" font-family="${FONT}" font-size="24" font-weight="700" fill="#8a94a6">${site.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</text>
  ${picture ? `<g transform="translate(620 96)"><rect width="500" height="312" rx="28" fill="#fff"/><g clip-path="url(#clip)"><svg width="500" height="312" viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" style="display:block;overflow:hidden">${pictureSvg(picture.cover.src)}</svg></g><rect width="500" height="312" rx="28" fill="none" stroke="#22252e" stroke-width="6"/></g>` : ''}
  ${sticker ? `<g transform="translate(690 378) rotate(-3) scale(.48)">${stickerSvg(sticker.cover.src)}</g>` : ''}
</svg>`;
shoot('og', og, 1200, 630, join(ROOT, 'public/og.png'));
