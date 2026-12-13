// Renders docs/banner.html to docs/banner.png (1280x640): top of the README and GitHub's social preview picture.
// Usage: npm run banner   (needs Google Chrome)
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(ROOT, 'docs', 'banner.html')).href);
await page.waitForFunction(() => window.ready === true);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(ROOT, 'docs', 'banner.png') });
await browser.close();
console.log('wrote docs/banner.png');
