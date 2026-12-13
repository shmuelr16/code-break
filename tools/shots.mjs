// Plays the game in a headless browser, in both languages, and saves screenshots. Fails on page errors or sideways scrolling.
// Usage: npm run shots [outDir]     default build/shots
//        npm run shots -- --docs    the four pictures of the README (docs/screen-*.png)
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';

const docs = process.argv[2] === '--docs';
const out = path.resolve(docs ? 'docs' : process.argv[2] || 'build/shots');
fs.mkdirSync(out, { recursive: true });
const { server, url } = await startServer();
const browser = await chromium.launch({ channel: 'chrome', headless: true });
let failed = false;
const bad = (text) => { failed = true; console.error('FAIL', text); };

async function play(name, lang, viewport, { party = false, count = 6, scale = 1, seed = 11, keep } = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: scale, locale: 'en-US' });
  await ctx.addInitScript(([lang, party, count, seed, docs]) => {
    localStorage.setItem('namespace', JSON.stringify({ lang, count, rounds: docs ? 3 : 1, level: 'rockstar', sound: false, music: true, mode: party ? 'party' : 'bot', names: lang === 'he' ? ['דנה', 'יואב', 'נועה'] : ['Dana', 'Yoav', 'Noa'] }));
    /* same letters and bot answers on every run */
    let s = seed; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;
  }, [lang, party, count, seed, docs]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => bad(`[${name}] ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') bad(`[${name}] ${m.text()}`); });
  page.on('request', (r) => { if (!r.url().startsWith(url) && !r.url().startsWith('data:')) bad(`[${name}] network request ${r.url()}`); });
  const shot = async (step) => {
    if (keep && !keep.includes(step)) return;
    await page.waitForTimeout(700);
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (extra > 0) bad(`[${name}-${step}] scrolls sideways by ${extra}px`);
    await page.screenshot({ path: path.join(out, `${docs ? 'screen-' : ''}${name}-${step}.png`), fullPage: viewport.width < 700 });
  };
  const words = await import('../web/js/words.' + lang + '.js'), engine = await import('../web/js/engine.js');
  const bank = engine.createBank(lang, words.default);

  await page.goto(url + '/');
  await page.waitForFunction(() => window.namespaceReady === true);
  await page.evaluate(() => document.fonts.ready);
  await shot('home');
  await page.keyboard.press('Space');
  for (let p = 0; p < (party ? 3 : 1); p++) {
    if (party) { await page.waitForSelector('[data-act="ready"]'); if (!p) await shot('handoff'); await page.keyboard.press('Space'); }
    await page.waitForSelector('.card');
    const letter = await page.$eval('.letter .key b', (e) => e.textContent.toLowerCase());
    const cats = await page.$$eval('.card input', (els) => els.map((e) => e.dataset.cat));
    for (const [i, id] of cats.entries()) {
      const list = engine.answersFor(bank, id, letter);
      const text = docs ? list[(i * 3 + 1) % Math.min(6, list.length)].text.replace(/^(.{3})([a-zא-ת])([a-zא-ת])(.{2,})$/, i === 2 ? '$1$3$2$4' : '$&') : i === 1 ? letter + (lang === 'he' ? 'בלהבלה' : 'blahblah') : i === cats.length - 1 ? (lang === 'he' ? 'ש' : 'w') + '123' : list[(i + p) % Math.min(3, list.length)].text;
      await page.keyboard.type(text);
      if (i < cats.length - 1) await page.keyboard.press('Enter');
    }
    if (docs) { await page.evaluate(() => { const now = performance.now.bind(performance), jump = 40000; performance.now = () => now() + jump; }); await page.waitForTimeout(300); }
    else if (!party) await page.waitForTimeout(5500);
    if (!p) await shot('board');
    if (!p && !party && !docs) { await page.keyboard.press('Escape'); await shot('paused'); await page.keyboard.press('Space'); }
    await page.click('[data-act="stop"]');
  }
  await page.waitForSelector('.sheet');
  if (!docs) await page.click('.no .judge');
  await shot('review');
  if (docs) return ctx.close();
  await page.mouse.click(5, 300);
  await page.keyboard.press('Space');
  await page.waitForSelector('.final');
  await shot('results');
  await ctx.close();
}

try {
  if (docs) {
    await play('en', 'en', { width: 1240, height: 868 }, { seed: 1700000003, keep: ['home', 'board', 'review'] });
    await play('he', 'he', { width: 1240, height: 868 }, { seed: 1200000007, keep: ['board'] });
    throw 'done';
  }
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(url + '/');
  await page.waitForFunction(() => window.namespaceReady === true);
  const result = JSON.parse(await page.evaluate(() => window.namespaceSelfTest()));
  console.log('self-test', JSON.stringify(result));
  if (!result.ok) bad('self-test');
  await ctx.close();
  await play('en', 'en', { width: 1240, height: 868 });
  await play('he', 'he', { width: 1240, height: 868 });
  await play('en8', 'en', { width: 1440, height: 900 }, { count: 8 });
  await play('party', 'en', { width: 1240, height: 868 }, { party: true });
  await play('he-phone', 'he', { width: 420, height: 800 });
} catch (e) { if (e !== 'done') throw e; } finally { await browser.close(); server.close(); }
console.log(failed ? 'FAILED' : `ok, screenshots in ${out}`);
process.exit(failed ? 1 : 0);
