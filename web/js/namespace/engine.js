// Game rules with no DOM: normalising answers, the word-bank index, picking letters, the bot, scoring.
// Runs in the page and in Node (tools/test.mjs).
export const ALPHABET = { en: [...'abcdefghijklmnopqrstuvwxyz'], he: [...'אבגדהוזחטיכלמנסעפצקרשת'] };
const FINALS = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };

/** The comparable form of an answer: "Node.js" = "nodejs", "ג'אווה" = "גאווה". */
export function normalize(text, lang) {
  let s = String(text ?? '').trim().toLowerCase();
  if (lang === 'he') {
    s = s.replace(/[֑-ׇ]/g, '').replace(/[ךםןףץ]/g, (c) => FINALS[c]);
    return s.replace(/[^א-תa-z0-9+#]/g, '');
  }
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/^the\s+/, '').replace(/[^a-z0-9+#*]/g, '');
}

/* Hebrew is written with one or two vavs / yods ("גאוה", "גאווה"). Only a fallback: ביט and בייט are different words. */
const loose = (key) => key.replace(/וו+/g, 'ו').replace(/יי+/g, 'י');

/** First real letter of an answer ('' if there is none). Leading dots, quotes and underscores are ignored. */
export function firstLetter(text, lang) {
  const c = normalize(text, lang).replace(/^[0-9+#*]+/, '')[0] || '';
  return ALPHABET[lang].includes(c) ? c : '';
}

/** Optimal string alignment distance, capped: returns max + 1 as soon as it cannot be smaller. */
export function distance(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2 = [], prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, prev2[j - 2] + 1);
      row[j] = d;
      if (d < best) best = d;
    }
    if (best > max) return max + 1;
    prev2 = prev; prev = row;
  }
  return prev[b.length];
}

/** Word-bank source (words.*.js) -> index by category, key and letter. */
export function createBank(lang, source) {
  const cats = {};
  for (const [id, def] of Object.entries(source)) {
    const byKey = new Map(), byLoose = new Map(), byLetter = new Map(), entries = [];
    const pieces = def.words.trim().split(def.sep ? /\s*;\s*/ : /\s*[,;\n]\s*/).filter(Boolean);
    for (const piece of pieces) {
      const names = piece.split('|').map((s) => s.trim()).filter(Boolean);
      const entry = { text: names[0], key: normalize(names[0], lang), names };
      const spellings = [...names];
      if (def.surname) for (const n of names) { const parts = n.split(' '); if (parts.length > 1) spellings.push(parts.slice(parts.length > 2 && /^[a-z]/.test(parts[parts.length - 2]) ? -2 : -1).join(' ')); }
      let added = false;
      for (const name of spellings) {
        const key = normalize(name, lang);
        if (!key || byKey.has(key)) continue;
        byKey.set(key, entry);
        if (!byLoose.has(loose(key))) byLoose.set(loose(key), entry);
        added = true;
        const letter = firstLetter(name, lang);
        if (!letter) continue;
        if (!byLetter.has(letter)) byLetter.set(letter, []);
        const list = byLetter.get(letter);
        if (!list.some((x) => x.entry === entry)) list.push({ text: name, key, entry });
      }
      if (added) entries.push(entry);
    }
    cats[id] = { id, judged: !!def.judged, exact: !!def.exact, entries, byKey, byLoose, byLetter };
  }
  return { lang, cats };
}

export const answersFor = (bank, cat, letter) => bank.cats[cat].byLetter.get(letter) || [];

/**
 * Checks one answer. status: 'empty' | 'letter' (wrong first letter) | 'ok' | 'judge' (players decide) | 'unknown' (not in the bank)
 * key: what is compared between players, so "Postgres" and "PostgreSQL" count as the same answer.
 */
export function check(bank, catId, answer, letter) {
  const cat = bank.cats[catId], lang = bank.lang, text = String(answer ?? '').trim();
  const key = normalize(text, lang);
  if (!key) return { status: 'empty', valid: false, key: '' };
  if (firstLetter(text, lang) !== letter) return { status: 'letter', valid: false, key };
  if (cat.judged) return { status: 'judge', valid: true, key };
  const exact = cat.byKey.get(key) || cat.byLoose.get(loose(key));
  if (exact) return { status: 'ok', valid: true, key: exact.key, match: exact.text };
  if (!cat.exact && key.length >= 5) {
    const max = key.length >= 9 ? 2 : 1;
    let best = null, bestD = max + 1;
    for (const item of answersFor(bank, catId, letter)) {
      if (item.key.length < 4) continue;
      const d = distance(key, item.key, max);
      if (d < bestD) { best = item; bestD = d; }
    }
    if (best) return { status: 'ok', valid: true, key: best.entry.key, match: best.text, typo: true };
  }
  return { status: 'unknown', valid: false, key };
}

/** Categories of the deck that have at least `min` answers for the letter. */
export function playable(bank, deck, letter, min = 3) {
  return deck.filter((id) => bank.cats[id] && (bank.cats[id].judged || answersFor(bank, id, letter).length >= min));
}

/** Letters that can fill a round of `count` categories from this deck. */
export function playableLetters(bank, deck, count, min = 3) {
  return ALPHABET[bank.lang].filter((l) => playable(bank, deck, l, min).length >= count);
}

export function shuffle(list, rng = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Picks the letter first, then only categories that really have answers for it. */
export function pickRound({ bank, deck, count, usedLetters = [], lastCats = [], rng = Math.random }) {
  const n = Math.min(count, deck.length);
  let letters = [], min = 3;
  for (; min >= 1 && !letters.length; min--) letters = playableLetters(bank, deck, n, min);
  min += 1;
  if (!letters.length) letters = ALPHABET[bank.lang];
  const fresh = letters.filter((l) => !usedLetters.includes(l));
  const pool = fresh.length ? fresh : letters;
  const letter = pool[Math.floor(rng() * pool.length)];
  let options = playable(bank, deck, letter, min);
  if (options.length < n) options = deck;
  /* categories that were not in the last round go first; at most a third of the round is "players decide" */
  const order = shuffle(options, rng).sort((a, b) => lastCats.includes(a) - lastCats.includes(b));
  const maxJudged = Math.max(1, Math.floor(n / 3)), chosen = [], later = [];
  for (const id of order) {
    const judged = chosen.filter((c) => bank.cats[c].judged).length;
    if (chosen.length < n && (!bank.cats[id].judged || judged < maxJudged)) chosen.push(id); else later.push(id);
  }
  while (chosen.length < n && later.length) chosen.push(later.shift());
  return { letter, cats: deck.filter((id) => chosen.includes(id)) };
}

/* knows: chance to find an answer. pace: share of the round it needs. reach: how deep into the list it looks (rare words = fewer ties). */
export const BOTS = {
  intern: { knows: 0.6, pace: 0.95, reach: 0.3, bluffs: 0.12, stops: false },
  senior: { knows: 0.82, pace: 0.8, reach: 0.65, bluffs: 0.03, stops: true },
  rockstar: { knows: 0.97, pace: 0.6, reach: 1, bluffs: 0, stops: true },
};

/** The bot's round, planned up front: [{cat, text, at}] with `at` in seconds. Answers after the bell do not count. */
export function botPlan({ bank, letter, cats, level, seconds, rng = Math.random }) {
  const bot = BOTS[level], total = (seconds || 120) * bot.pace;
  const order = shuffle(cats, rng), weights = order.map(() => 0.6 + rng() * 0.8), sum = weights.reduce((a, b) => a + b, 0);
  let t = 0;
  return order.map((cat, i) => {
    t += (weights[i] / sum) * total;
    const list = answersFor(bank, cat, letter);
    let text = '';
    if (rng() < bot.bluffs) {                       // makes something up: a real word, wrong category
      const other = shuffle(Object.keys(bank.cats).filter((c) => c !== cat && !bank.cats[c].judged), rng)
        .map((c) => answersFor(bank, c, letter)[0]).find((x) => x && !bank.cats[cat].byKey.has(x.key));
      if (other) text = other.text;
    } else if (list.length && rng() < bot.knows) {
      text = list[Math.floor(rng() * Math.max(1, Math.ceil(list.length * bot.reach)))].text;
    }
    return { cat, text, at: t };
  });
}

/** Points for one category. cells: [{valid, key}] one per player. Only answer of its kind = 10, shared = 5, nothing or rejected = 0. */
export function scoreRow(cells) {
  const seen = new Map();
  for (const c of cells) if (c.valid && c.key) seen.set(c.key, (seen.get(c.key) || 0) + 1);
  return cells.map((c) => (!c.valid || !c.key ? 0 : seen.get(c.key) > 1 ? 5 : 10));
}
