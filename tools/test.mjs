// Rules + word-bank checks. Usage: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import en from '../web/js/words.en.js';
import he from '../web/js/words.he.js';
import { CATS, DEFAULT_DECK } from '../web/js/categories.js';
import { STRINGS } from '../web/js/i18n.js';
import { ALPHABET, BOTS, answersFor, botPlan, check, createBank, distance, firstLetter, normalize, pickRound, playable, playableLetters, scoreRow } from '../web/js/engine.js';

const banks = { en: createBank('en', en), he: createBank('he', he) };
const source = { en, he };

test('normalize', () => {
  assert.equal(normalize('Node.js', 'en'), 'nodejs');
  assert.equal(normalize('  The  C++ ', 'en'), 'c++');
  assert.equal(normalize('Gödel', 'en'), 'godel');
  assert.equal(normalize("ג'אווה", 'he'), normalize('גאווה', 'he'));
  assert.equal(normalize('ירושלים', 'he'), 'ירושלימ');
  assert.equal(firstLetter('.py', 'en'), 'p');
  assert.equal(firstLetter('2fast', 'en'), 'f');
  assert.equal(firstLetter('שלום', 'en'), '');
});

test('distance', () => {
  assert.equal(distance('python', 'python'), 0);
  assert.equal(distance('pyhton', 'python'), 1);
  assert.equal(distance('abc', 'xyzw'), 3);
});

test('check', () => {
  const b = banks.en;
  assert.equal(check(b, 'lang', 'python', 'p').status, 'ok');
  assert.equal(check(b, 'lang', 'pyhton', 'p').typo, true);
  assert.equal(check(b, 'lang', 'Golang', 'g').key, check(b, 'lang', 'go', 'g').key);
  assert.equal(check(b, 'lang', 'python', 'j').status, 'letter');
  assert.equal(check(b, 'lang', 'potato', 'p').status, 'unknown');
  assert.equal(check(b, 'lang', '  ', 'p').status, 'empty');
  assert.equal(check(b, 'ext', 'py', 'p').status, 'ok');
  assert.equal(check(b, 'person', 'Turing', 't').key, check(b, 'person', 'Alan Turing', 'a').key);
  assert.equal(check(b, 'person', 'van Rossum', 'v').status, 'ok');
  assert.equal(check(b, 'excuse', 'pigeons', 'p').status, 'judge');
  assert.equal(check(banks.he, 'country', 'צרפת', 'צ').status, 'ok');
  assert.equal(check(banks.he, 'concept', 'מחסנית', 'מ').status, 'ok');
  assert.equal(check(banks.he, 'lang', 'גאוה', 'ג').status, 'ok');
  assert.notEqual(check(banks.he, 'concept', 'ביט', 'ב').key, check(banks.he, 'concept', 'בייט', 'ב').key);
  assert.equal(check(banks.he, 'lang', 'פיתון', 'פ').status, 'ok');
});

test('scoring', () => {
  assert.deepEqual(scoreRow([{ valid: true, key: 'a' }, { valid: true, key: 'b' }]), [10, 10]);
  assert.deepEqual(scoreRow([{ valid: true, key: 'a' }, { valid: true, key: 'a' }, { valid: true, key: 'c' }]), [5, 5, 10]);
  assert.deepEqual(scoreRow([{ valid: false, key: 'a' }, { valid: true, key: 'a' }]), [0, 10]);
  assert.deepEqual(scoreRow([{ valid: false, key: '' }]), [0]);
});

for (const lang of ['en', 'he']) {
  const bank = banks[lang];

  test(`${lang}: categories, texts and bank match`, () => {
    assert.deepEqual(Object.keys(bank.cats).sort(), CATS[lang].map((c) => c.id).sort());
    for (const c of CATS[lang]) assert.ok(c.name && c.icon && c.colors.length === 2, c.id);
    assert.deepEqual(Object.keys(STRINGS[lang]).sort(), Object.keys(STRINGS.en).sort());
    for (const id of DEFAULT_DECK[lang]) assert.ok(bank.cats[id], id);
  });

  test(`${lang}: every bank word is accepted for its own letter, no duplicates`, () => {
    const dupes = [];
    for (const [id, def] of Object.entries(source[lang])) {
      const seen = new Set();
      for (const piece of def.words.trim().split(def.sep ? /\s*;\s*/ : /\s*[,;\n]\s*/).filter(Boolean)) {
        const key = normalize(piece.split('|')[0], lang);
        if (seen.has(key)) dupes.push(`${id}: ${piece}`);
        seen.add(key);
      }
      for (const [letter, list] of bank.cats[id].byLetter) for (const item of list) {
        const r = check(bank, id, item.text, letter);
        assert.ok(r.valid, `${id} ${letter} ${item.text} -> ${r.status}`);
      }
    }
    assert.deepEqual(dupes, []);
  });

  test(`${lang}: judged categories have a line for every letter`, () => {
    for (const c of Object.values(bank.cats)) if (c.judged) {
      assert.deepEqual(ALPHABET[lang].filter((l) => !answersFor(bank, c.id, l).length), [], c.id);
    }
  });

  test(`${lang}: rounds are always playable`, () => {
    for (const count of [4, 6, 8]) {
      const letters = playableLetters(bank, DEFAULT_DECK[lang], count);
      assert.ok(letters.length >= 15, `${count} categories: only ${letters.length} letters`);
      for (let i = 0; i < 300; i++) {
        const used = [], r = pickRound({ bank, deck: DEFAULT_DECK[lang], count, usedLetters: used });
        assert.equal(r.cats.length, count);
        assert.equal(playable(bank, r.cats, r.letter).length, count);
        assert.ok(r.cats.filter((id) => bank.cats[id].judged).length <= Math.max(1, Math.floor(count / 3)));
      }
    }
    /* a tiny deck still works */
    const ids = CATS[lang].map((c) => c.id);
    for (const a of ids) { const r = pickRound({ bank, deck: [a, ids[0], ids[1], ids[2]], count: 4 }); assert.ok(r.letter && r.cats.length >= 3); }
  });

  test(`${lang}: bots get better with level`, () => {
    const average = (level) => {
      let points = 0;
      for (let i = 0; i < 400; i++) {
        const r = pickRound({ bank, deck: DEFAULT_DECK[lang], count: 6 });
        const plan = botPlan({ bank, letter: r.letter, cats: r.cats, level, seconds: 90 });
        assert.equal(plan.length, 6);
        assert.ok(plan.every((p) => p.at > 0 && p.at <= 90 * BOTS[level].pace + 0.01));
        points += plan.reduce((s, p) => s + scoreRow([check(bank, p.cat, p.text, r.letter)])[0], 0);
      }
      return points / 400;
    };
    const [a, b, c] = ['intern', 'senior', 'rockstar'].map(average);
    assert.ok(a < b && b < c, `${a} ${b} ${c}`);
  });
}

test('coverage table', () => {
  for (const lang of ['en', 'he']) {
    const bank = banks[lang];
    let words = 0;
    for (const c of Object.values(bank.cats)) words += c.entries.length;
    console.log(`\n${lang}: ${Object.keys(bank.cats).length} categories, ${words} answers. Letters per round size: ` +
      [4, 6, 8].map((n) => `${n} -> ${playableLetters(bank, DEFAULT_DECK[lang], n).length}`).join(', '));
    for (const c of Object.values(bank.cats)) console.log('  ' + c.id.padEnd(9) + String(c.entries.length).padStart(4) + '  thin: ' +
      (ALPHABET[lang].filter((l) => answersFor(bank, c.id, l).length < 3).join(' ') || '-'));
  }
});
