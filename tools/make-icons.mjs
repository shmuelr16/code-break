// Draws the logo (SVG below) and writes web/icons/*, docs/logo.svg, mac/AppIcon.icns and windows/CodeBreak/app.ico.
// The mark is a keycap that reads "{ || }": a code block with a pause sign in it, so a code break.
// Usage: npm run icons   (needs Google Chrome and, for the .icns, macOS iconutil)
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* inset = margin around the rounded square (macOS icons keep ~10 % free), radius of the square */
export function logoSvg(inset = 0, radius = 220) {
  const s = 1024 - inset * 2, k = s / 1024;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC62E"/><stop offset=".5" stop-color="#FF7F2F"/><stop offset="1" stop-color="#FF3567"/></linearGradient>
    <linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFF0D6"/></linearGradient>
  </defs>
  <rect x="${inset}" y="${inset}" width="${s}" height="${s}" rx="${radius}" fill="url(#bg)"/>
  <g transform="translate(${inset} ${inset}) scale(${k})">
    <rect x="132" y="168" width="760" height="742" rx="150" fill="#170B26" opacity=".3"/>
    <rect x="132" y="132" width="760" height="742" rx="150" fill="#170B26"/>
    <rect x="132" y="132" width="760" height="700" rx="150" fill="#E2BE92"/>
    <rect x="182" y="150" width="660" height="576" rx="116" fill="url(#face)"/>
    <path d="M404 284q-66 0-66 62v40q0 52-54 52q54 0 54 52v40q0 62 66 62M620 284q66 0 66 62v40q0 52 54 52q-54 0-54 52v40q0 62-66 62" fill="none" stroke="#170B26" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="434" y="344" width="56" height="188" rx="28" fill="#FF3567"/><rect x="534" y="344" width="56" height="188" rx="28" fill="#7A4DFF"/>
  </g>
</svg>`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const png = async (svg, size, file) => {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
    await page.screenshot({ path: file, omitBackground: true });
  };
  const web = path.join(ROOT, 'web', 'icons');
  fs.mkdirSync(web, { recursive: true });
  fs.writeFileSync(path.join(web, 'favicon.svg'), logoSvg());
  fs.writeFileSync(path.join(ROOT, 'docs', 'logo.svg'), logoSvg());
  await png(logoSvg(0, 0), 180, path.join(web, 'apple-touch-icon.png'));   // phones round the corners themselves
  await png(logoSvg(), 512, path.join(ROOT, 'docs', 'logo.png'));

  const set = fs.mkdtempSync(path.join(os.tmpdir(), 'code-break-icon-')) + '/AppIcon.iconset';
  fs.mkdirSync(set);
  for (const [size, name] of [[16, '16x16'], [32, '16x16@2x'], [32, '32x32'], [64, '32x32@2x'], [128, '128x128'], [256, '128x128@2x'],
    [256, '256x256'], [512, '256x256@2x'], [512, '512x512'], [1024, '512x512@2x']]) await png(logoSvg(100, 185), size, path.join(set, `icon_${name}.png`));

  /* Windows .ico: PNG images packed in an ICO container */
  const sizes = [16, 24, 32, 48, 64, 128, 256], images = [];
  for (const size of sizes) {
    const f = path.join(path.dirname(set), `ico_${size}.png`);
    await png(logoSvg(20, 200), size, f);
    images.push(fs.readFileSync(f));
  }
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((size, i) => {
    const o = 6 + 16 * i;
    head.writeUInt8(size % 256, o); head.writeUInt8(size % 256, o + 1);
    head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(images[i].length, o + 8); head.writeUInt32LE(offset, o + 12);
    offset += images[i].length;
  });
  fs.writeFileSync(path.join(ROOT, 'windows', 'CodeBreak', 'app.ico'), Buffer.concat([head, ...images]));
  await browser.close();
  try { execFileSync('iconutil', ['-c', 'icns', set, '-o', path.join(ROOT, 'mac', 'AppIcon.icns')]); } catch { console.log('iconutil not available, skipped the .icns'); }
  console.log('wrote web/icons, docs/logo.*, mac/AppIcon.icns, windows/CodeBreak/app.ico');
}
