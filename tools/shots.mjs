// Plays the games in a headless browser, in both languages, and saves screenshots.
// Fails on page errors, on any network request outside the local server, and on sideways scrolling.
// Usage: npm run shots [outDir]     default build/shots
//        npm run shots -- --docs    the pictures of the README (docs/screen-*.png)
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
import { answersFor, createBank } from '../web/js/namespace/engine.js';
import { LETTERS, letterOfKey, lettersIn } from '../web/js/hangman/rules.js';

const docs = process.argv[2] === '--docs';
const out = path.resolve(docs ? 'docs' : process.argv[2] || 'build/shots');
fs.mkdirSync(out, { recursive: true });
const { server, url } = await startServer();
const browser = await chromium.launch({ channel: 'chrome', headless: true });
let failed = false;
const bad = (text) => { failed = true; console.error('FAIL', text); };
const banks = {};
for (const lang of ['en', 'he']) banks[lang] = createBank(lang, (await import(`../web/js/namespace/words.${lang}.js`)).default);
/* Hebrew letters are typed by their place on the keyboard, as on a computer that is set to English */
const CODES = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((l) => `Key${l}`).concat('Comma', 'Period', 'Semicolon');
const physical = (letter, lang) => CODES.find((c) => letterOfKey('', c, lang) === letter);
const DESK = { width: 1240, height: 868 }, PHONE = { width: 420, height: 800 }, NAMES = { en: ['Dana', 'Yoav', 'Noa'], he: ['דנה', 'יואב', 'נועה'] };

async function open(name, lang, viewport, settings = {}, { seed = 11, keep } = {}) {
  const ctx = await browser.newContext({ viewport, locale: 'en-US' });
  await ctx.addInitScript(([saved, seed]) => {
    if (!sessionStorage.seeded) { sessionStorage.seeded = 1; localStorage.setItem('code-break', JSON.stringify(saved)); }
    let s = seed; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;      // the same game on every run
  }, [{ lang, sound: false, names: NAMES[lang], ...settings }, seed]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => bad(`[${name}] ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') bad(`[${name}] ${m.text()}`); });
  page.on('request', (r) => { if (!r.url().startsWith(url) && !r.url().startsWith('data:')) bad(`[${name}] network request ${r.url()}`); });
  const shot = async (step) => {
    if (keep && !keep.includes(step)) return;
    await page.waitForTimeout(600);
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (extra > 0) bad(`[${name}-${step}] scrolls sideways by ${extra}px`);
    await page.screenshot({ path: path.join(out, `${docs ? 'screen-' : ''}${name}-${step}.png`), fullPage: viewport.width < 700 });
  };
  await page.goto(url + '/');
  await page.waitForFunction(() => window.codeBreakReady === true);
  await page.evaluate(() => document.fonts.ready);
  return { page, shot, close: () => ctx.close() };
}

async function home(name, lang, viewport, options) {
  const { page, shot, close } = await open(name, lang, viewport, {}, options);
  await shot('home');
  if (!options?.keep) { await page.click('[data-act="help"]'); await shot('help'); }
  await close();
}

async function hangman(name, lang, viewport, settings = {}, options = {}) {
  const { page, shot, close } = await open(name, lang, viewport, { hangman: { mode: 'solo', level: 'normal', ...settings } }, options);
  await page.keyboard.press('1');
  await shot('setup');
  await page.keyboard.press('Space');
  if (settings.mode === 'party') {
    await page.keyboard.type(lang === 'he' ? 'hello' : 'שלום');
    await page.keyboard.press('Enter');
    if (!(await page.textContent('.problem'))) bad(`[${name}] accepted a word in the wrong language`);
    await page.fill('[name="word"]', lang === 'he' ? 'קוד ספגטי' : 'spaghetti code');
    await page.fill('[name="clue"]', lang === 'he' ? 'טעים בצלחת' : 'Delicious on a plate');
    await shot('secret');
    await page.keyboard.press('Enter');
  }
  await page.waitForSelector('.hang');
  const word = () => page.evaluate(() => window.codeBreakPeek().word);
  let good = [...lettersIn(await word(), lang)], wrong = LETTERS[lang].filter((l) => !good.includes(l));
  for (const l of [good[0], wrong[0], good[1], wrong[1], wrong[2], wrong[3]]) await page.keyboard.press(physical(l, lang));
  if (await page.isVisible('[data-act="clue"]')) await page.click('[data-act="clue"]');
  await shot('play');
  if (!docs || options.keep.includes('saved')) {
    for (const l of good) if (!(await page.isDisabled(`.keys [data-v="${l}"]`))) await page.click(`.keys [data-v="${l}"]`);
    await shot('saved');
    if (docs) return close();
    await page.mouse.click(3, 400);
    await page.keyboard.press('Space');
    if (settings.mode !== 'party') {
      await page.waitForFunction(() => !window.codeBreakPeek().over);
      good = [...lettersIn(await word(), lang)]; wrong = LETTERS[lang].filter((l) => !good.includes(l));
      for (const l of wrong.slice(0, 7)) await page.click(`.keys [data-v="${l}"]`);
      await shot('hanged');
      await page.click('[data-act="go"]');
      await shot('results');
    }
  }
  await close();
}

async function memory(name, lang, viewport, settings = {}, options = {}) {
  const { page, shot, close } = await open(name, lang, viewport, { memory: { mode: 'solo', pairs: 10, ...settings } }, options);
  await page.keyboard.press('2');
  await shot('setup');
  await page.keyboard.press('Space');
  await page.waitForSelector('.mcard');
  const peek = () => page.evaluate(() => { const g = window.codeBreakPeek(); return { pairs: g.cards.map((c) => c.pair), closed: [...g.closed], busy: g.busy, bot: !!g.players[g.turn].bot, open: g.open.length }; });
  const ready = () => page.waitForFunction(() => { const g = window.codeBreakPeek(), s = document.body.dataset.screen; return s !== 'mem' || (!g.busy && !g.open.length && !g.players[g.turn].bot); }, null, { timeout: 60000 });
  const flip = (i) => page.click(`.mcard[data-v="${i}"]`);
  const findOne = async () => { const { pairs, closed } = await peek(), a = closed[0]; await flip(a); await flip(closed.find((i) => i !== a && pairs[i] === pairs[a])); await ready(); };
  for (let i = 0; i < (docs ? 4 : 2); i++) await findOne();
  const { pairs, closed } = await peek();
  await flip(closed[1]);
  await flip(closed.find((i) => pairs[i] !== pairs[closed[1]]));
  await shot('play');
  await ready();
  if (!docs) {
    while ((await peek()).closed.length && (await page.evaluate(() => document.body.dataset.screen)) === 'mem') await findOne();
    await page.waitForSelector('.final');
    await shot('results');
  }
  await close();
}

async function namespace(name, lang, viewport, settings = {}, options = {}) {
  const party = settings.mode === 'party';
  const { page, shot, close } = await open(name, lang, viewport, { namespace: { level: 'rockstar', rounds: docs ? 3 : 1, ...settings } }, options);
  await page.keyboard.press('3');
  await shot('setup');
  await page.keyboard.press('Space');
  for (let p = 0; p < (party ? 3 : 1); p++) {
    if (party) { await page.waitForSelector('[data-act="ready"]'); if (!p) await shot('handoff'); await page.keyboard.press('Space'); }
    await page.waitForSelector('.card');
    const letter = await page.$eval('.letter .key b', (e) => e.textContent.toLowerCase()), cats = await page.$$eval('.card input', (els) => els.map((e) => e.dataset.cat));
    for (const [i, id] of cats.entries()) {
      const list = answersFor(banks[lang], id, letter);
      const text = docs ? list[(i * 3 + 1) % Math.min(6, list.length)].text : i === 1 ? letter + (lang === 'he' ? 'בלהבלה' : 'blahblah') : i === cats.length - 1 ? (lang === 'he' ? 'ש' : 'w') + '123' : list[(i + p) % Math.min(3, list.length)].text;
      await page.keyboard.type(text);
      if (i < cats.length - 1) await page.keyboard.press('Enter');
    }
    if (docs) { await page.evaluate(() => { const now = performance.now.bind(performance); performance.now = () => now() + 40000; }); await page.waitForTimeout(300); }
    if (!p) await shot('board');
    if (!p && !party && !docs) { await page.keyboard.press('Escape'); await shot('paused'); await page.keyboard.press('Space'); }
    await page.click('[data-act="stop"]');
  }
  await page.waitForSelector('.sheet');
  if (!docs) await page.click('.no .judge');
  await shot('review');
  if (docs) return close();
  await page.mouse.click(5, 300);
  await page.keyboard.press('Space');
  await page.waitForSelector('.final');
  await shot('results');
  await close();
}

try {
  if (docs) {
    await home('en', 'en', DESK, { keep: ['home'] });
    await home('he', 'he', DESK, { keep: ['home'] });
    for (const [lang, end, seeds] of [['en', '', [1700000003, 1500000001, 1700000003]], ['he', '-he', [1200000007, 1500000001, 1300000011]]]) {
      await hangman(`hangman${end}`, lang, DESK, {}, { seed: seeds[0], keep: ['play', 'saved'] });
      await memory(`memory${end}`, lang, DESK, {}, { seed: seeds[1], keep: ['play'] });
      await memory(`memory-party${end}`, lang, DESK, { mode: 'party', pairs: 15 }, { seed: seeds[1] + 5, keep: ['play'] });
      await namespace(`namespace${end}`, lang, DESK, {}, { seed: seeds[2], keep: ['board', 'review'] });
    }
  } else {
    const { page, close } = await open('self-test', 'en', DESK);
    const result = JSON.parse(await page.evaluate(() => window.codeBreakSelfTest()));
    console.log('self-test', JSON.stringify(result));
    if (!result.ok) bad('self-test');
    await close();
    for (const [size, view] of [['', DESK], ['-phone', PHONE]]) for (const lang of size ? ['he'] : ['en', 'he']) {
      await home(`${lang}${size}`, lang, view);
      await hangman(`${lang}${size}-hangman`, lang, view);
      await memory(`${lang}${size}-memory`, lang, view);
      await namespace(`${lang}${size}-namespace`, lang, view);
    }
    await hangman('en-hangman-party', 'en', DESK, { mode: 'party', laps: 1 });
    await memory('he-memory-bot', 'he', DESK, { mode: 'bot', level: 'intern', pairs: 6 });
    await memory('en-memory-party', 'en', { width: 1440, height: 900 }, { mode: 'party', pairs: 15 });
    await namespace('en-namespace-party', 'en', DESK, { mode: 'party', count: 8 });
  }
} finally { await browser.close(); server.close(); }
console.log(failed ? 'FAILED' : `ok, screenshots in ${out}`);
process.exit(failed ? 1 : 0);
