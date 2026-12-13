// Rules and word lists of the three games. Usage: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import en from '../web/js/namespace/words.en.js';
import he from '../web/js/namespace/words.he.js';
import { CATS, DEFAULT_DECK } from '../web/js/namespace/categories.js';
import { STRINGS } from '../web/js/i18n.js';
import { ALPHABET, BOTS, answersFor, botPlan, check, createBank, distance, firstLetter, normalize, pickRound, playable, playableLetters, scoreRow } from '../web/js/namespace/engine.js';
import hangEn from '../web/js/hangman/words.en.js';
import hangHe from '../web/js/hangman/words.he.js';
import { LETTERS, LIVES, PARTS, ROWS, isSolved, letterOf, letterOfKey, lettersIn, parseWords, partsShown, secretProblem } from '../web/js/hangman/rules.js';
import { DECKS, DEFAULT_DECKS } from '../web/js/memory/pairs.js';
import { createMind, dealCards, pairsOf, pickPairs } from '../web/js/memory/rules.js';

const banks = { en: createBank('en', en), he: createBank('he', he) };
const source = { en, he };

/** All the keys of the texts, nested ones too. Lists count by length. */
const shape = (o, path = '') => Object.entries(o).flatMap(([k, v]) => (Array.isArray(v) ? [k === 'heroKeys' ? k : `${path}${k}[${v.length}]`] : v && typeof v === 'object' ? shape(v, `${path}${k}.`) : [`${path}${k}:${typeof v}`])).sort();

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
    assert.deepEqual(shape(STRINGS[lang]), shape(STRINGS.en));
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

/* ---------- hangman ---------- */
for (const [lang, text] of [['en', hangEn], ['he', hangHe]]) {
  test(`${lang}: hangman words can be guessed and their clues do not give them away`, () => {
    const list = parseWords(text), seen = new Set();
    assert.ok(list.length >= 100, `${list.length} words`);
    for (const { word, clue } of list) {
      assert.equal(secretProblem(word, lang), '', word);
      assert.ok([...word].every((c) => c === ' ' || letterOf(c, lang)), word);
      assert.ok(clue.length > 5 && !clue.toLowerCase().includes(word), `${word}: ${clue}`);
      assert.ok(!seen.has(word), `twice: ${word}`);
      seen.add(word);
    }
  });
  test(`${lang}: the on-screen keyboard has every letter once`, () => assert.deepEqual(ROWS[lang].flat().sort(), [...LETTERS[lang]].sort()));
}

test('hangman letters', () => {
  assert.equal(letterOf('ם', 'he'), 'מ');
  assert.equal(letterOf('-', 'en'), '');
  assert.equal(letterOfKey('a', 'KeyA', 'en'), 'A');
  assert.equal(letterOfKey('ש', 'KeyA', 'en'), 'A', 'Hebrew keyboard, English game');
  assert.equal(letterOfKey('a', 'KeyA', 'he'), 'ש', 'English keyboard, Hebrew game');
  assert.equal(letterOfKey('o', 'KeyO', 'he'), 'מ');
  assert.equal(letterOfKey('1', 'Digit1', 'en'), '');
  assert.equal(letterOfKey('Enter', 'Enter', 'he'), '');
  assert.equal(isSolved('pull request', new Set(['P', 'U', 'L']), 'en'), false);
  assert.equal(isSolved('pull request', new Set('PULREQST'), 'en'), true);
  assert.equal(isSolved('מתכנתים', new Set(['מ', 'ת', 'כ', 'נ', 'י']), 'he'), true);
});

test('hangman drawing ends exactly with the last mistake', () => {
  for (const [level, lives] of Object.entries(LIVES)) {
    assert.equal(partsShown(level, lives).length, PARTS.length);
    assert.equal(partsShown(level, 0).length, PARTS.length - lives);
  }
});

test('hangman secret words', () => {
  assert.equal(secretProblem('ab', 'en'), 'length');
  assert.equal(secretProblem('aaaa', 'en'), 'length');
  assert.equal(secretProblem('שלום', 'en'), 'language');
  assert.equal(secretProblem('hello', 'he'), 'language');
  assert.equal(secretProblem('Node 20', 'en'), '');
});

/* ---------- memory ---------- */
for (const lang of ['en', 'he']) {
  test(`${lang}: memory decks`, () => {
    for (const d of DECKS) {
      const pairs = pairsOf(d, lang), all = pairs.flatMap((p) => (p.icon ? [p.a] : [p.a, p.b]));
      assert.ok(d[lang] && pairs.length >= 6, d.id);
      assert.equal(new Set(all).size, all.length, `${d.id} has a text twice`);
    }
    assert.ok(pickPairs(DECKS.filter((d) => DEFAULT_DECKS.includes(d.id)), lang, 15).length === 15);
  });
  test(`${lang}: a board never shows the same text on two pairs`, () => {
    for (let i = 0; i < 300; i++) {
      const pairs = pickPairs(DECKS, lang, 15), texts = pairs.flatMap((p) => (p.icon ? [p.a] : [p.a, p.b]));
      assert.equal(pairs.length, 15);
      assert.equal(new Set(texts).size, texts.length);
      assert.equal(dealCards(pairs).length, 30);
    }
  });
}

test('memory bot: only legal cards, always finishes, and better bots need fewer turns', () => {
  const turns = { intern: 0, senior: 0, rockstar: 0 };
  for (const level of Object.keys(turns)) for (let game = 0; game < 150; game++) {
    const cards = dealCards(pickPairs(DECKS, 'en', 10)), mind = createMind(level), closed = new Set(cards.keys());
    while (closed.size) {
      assert.ok(++turns[level] < 60000, 'never ends');
      const a = mind.choose([...closed], cards);
      assert.ok(closed.has(a));
      mind.see(a, cards[a]);
      const b = mind.choose([...closed], cards, a);
      assert.ok(closed.has(b) && a !== b);
      mind.see(b, cards[b]);
      if (cards[a].pair === cards[b].pair) { closed.delete(a); closed.delete(b); }
    }
  }
  assert.ok(turns.rockstar < turns.senior && turns.senior < turns.intern, JSON.stringify(turns));
});
