// Hangman. Alone: solve words until one hangs you. Together: one player picks a secret word, the others guess it.
import en from './words.en.js';
import he from './words.he.js';
import { LETTERS, LIVES, PARTS, ROWS, isSolved, letterOf, letterOfKey, lettersIn, parseWords, partsShown, secretProblem } from './rules.js';
import { drawing } from './draw.js';
import { shuffle } from '../namespace/engine.js';
import { icon } from '../icons.js';
import { play } from '../sound.js';
import { $, $$, COLORS, S, T, esc, headline, music, namesBlock, playerNames, ranking, record, results, screen, seg, show, spacebar, tiles, toast } from '../ui.js';

export const WORDS = { en: parseWords(en), he: parseWords(he) };
const opt = () => S.hangman;
const slot = () => `hangman-${S.lang}-${opt().level}`;
let G = null;

const setup = () => `
  <div class="setup">
    <div class="col">
      <div class="modes">${tiles('hangman.mode', [['solo', 'user', T.hang.solo, T.hang.soloHint], ['party', 'users-three', T.hang.party, T.hang.partyHint]])}</div>
      ${opt().mode === 'party' ? `<h2>${T.players}</h2>${namesBlock()}` : `<p class="note-line">${icon('lightbulb')}<span>${T.hang.clueNote}</span></p>`}
    </div>
    <div class="col opts">
      <div><h2>${T.hang.mistakes}</h2>${seg('hangman.level', Object.keys(LIVES), (v) => `${T.hang.levels[v]} <small>${LIVES[v]}</small>`)}</div>
      ${opt().mode === 'party' ? `<div><h2>${T.hang.laps}</h2>${seg('hangman.laps', [1, 2, 3])}</div>` : ''}
    </div>
  </div>`;

function start() {
  const party = opt().mode === 'party';
  G = { party, level: opt().level, solved: 0, turn: 0, players: party ? playerNames() : [{ name: T.you }], pile: shuffle(WORDS[S.lang]) };
  for (const p of G.players) p.score = 0;
  G.turns = party ? G.players.length * opt().laps : Infinity;
  next();
}

function next() {
  if (G.party) return G.turn < G.turns ? askSecret() : finish();
  if (!G.pile.length) G.pile = shuffle(WORDS[S.lang]);
  begin(G.pile.pop());
}

/* ---------- a player picks the word ---------- */
const setter = () => G.turn % G.players.length;
function askSecret() {
  show('secret', `<form class="center secret" style="--a:${COLORS[setter()]}" autocomplete="off">
    <div class="avatar">${icon('keyboard')}</div>
    <p class="eyebrow">${T.round(G.turn + 1, G.turns)}</p>
    <h1>${esc(T.hang.pick(G.players[setter()].name))}</h1><p>${T.hang.lookAway}</p>
    <input name="word" maxlength="24" placeholder="${T.hang.secret}" aria-label="${T.hang.secret}" spellcheck="false" autocapitalize="off" autocorrect="off" dir="auto">
    <input name="clue" maxlength="90" placeholder="${T.hang.clueOptional}" aria-label="${T.hang.clueOptional}" dir="auto">
    <p class="problem" role="alert"></p>
    <button class="spacebar" data-act="lock"><b>${T.hang.lock}</b><small>Enter</small></button></form>`);
  $('.secret input').focus();
}

function lock() {
  const word = $('[name="word"]').value.trim().replace(/\s+/g, ' '), problem = secretProblem(word, S.lang);
  if (problem) { $('.problem').textContent = T.hang.problems[problem]; play('bad'); return $('[name="word"]').focus(); }
  begin({ word, clue: $('[name="clue"]').value.trim() });
}

/* ---------- guessing ---------- */
const livesLeft = () => LIVES[G.level] - G.misses;
function begin({ word, clue }) {
  Object.assign(G, { word, clue, guessed: new Set(), misses: 0, over: false, clueOpen: !!clue && (G.party || G.level === 'easy') });
  const longest = Math.max(...word.split(' ').map((w) => w.length));
  show('hang', `
    <section class="hang">
      <div class="stage"><div class="figure"></div><div class="lives" role="status"></div></div>
      <div class="desk">
        <div class="desk-top"><p class="eyebrow"></p><p class="clue"></p></div>
        <div class="word" style="--n:${longest}" dir="${T.dir}" aria-live="polite"></div>
        <div class="keys" dir="ltr">${ROWS[S.lang].map((row) => `<div>${row.map((l) => `<button class="key" data-act="guess" data-v="${l}"><b>${l}</b></button>`).join('')}</div>`).join('')}</div>
        <div class="verdict" hidden></div>
      </div>
    </section>`);
  music(true);
  paint();
}

function paint() {
  const left = livesLeft(), won = G.over && left > 0, lost = G.over && left <= 0;
  $('.figure').innerHTML = drawing(partsShown(G.level, G.misses), won ? 'won' : lost ? 'lost' : left <= 2 ? 'worried' : 'ok');
  $('.lives').innerHTML = `<span>${T.hang.left(Math.max(0, left))}</span><div aria-hidden="true">${Array.from({ length: LIVES[G.level] }, (_, i) => `<i class="${i < left ? 'on' : ''}"></i>`).join('')}</div>`;
  $('.desk-top .eyebrow').textContent = G.party ? T.hang.pickedBy(G.players[setter()].name) : T.hang.streak(G.solved);
  $('.clue').innerHTML = G.clueOpen || G.over ? (G.clue ? `${icon('lightbulb')}<span dir="auto">${esc(G.clue)}</span>` : '')
    : G.clue ? `<button class="pill" data-act="clue" ${left > 1 ? '' : 'disabled'}>${icon('lightbulb')}<span>${T.hang.showClue}</span></button>` : '';
  $('.word').innerHTML = G.word.split(' ').map((part) => `<span class="part">${[...part].map((c) => {
    const l = letterOf(c, S.lang), seen = !l || G.guessed.has(l);
    if (!l) return `<i class="sign">${esc(c)}</i>`;
    return seen || G.over ? `<span class="key ${seen ? '' : 'missed'}"><b>${esc(S.lang === 'en' ? c.toUpperCase() : c)}</b></span>` : `<i class="slot"><span class="sr">${T.hang.blank}</span></i>`;
  }).join('')}</span>`).join('');
  const inWord = lettersIn(G.word, S.lang);
  for (const b of $$('.keys .key')) {
    const used = G.guessed.has(b.dataset.v);
    b.disabled = used || G.over;
    b.classList.toggle('hit', used && inWord.has(b.dataset.v));
    b.classList.toggle('miss', used && !inWord.has(b.dataset.v));
  }
}

function guess(letter) {
  if (screen !== 'hang' || G.over || !letter || G.guessed.has(letter)) return;
  G.guessed.add(letter);
  if (lettersIn(G.word, S.lang).has(letter)) {
    play('good');
    if (isSolved(G.word, G.guessed, S.lang)) return end(true);
  } else if (mistake()) return;
  paint();
}

/** Returns true when it ended the word. */
function mistake() {
  G.misses += 1;
  if (livesLeft() <= 0) { end(false); return true; }
  play('bad');
  if (livesLeft() <= 2) music(true, true);
  return false;
}

function clue() {
  if (screen !== 'hang' || G.over || G.clueOpen || !G.clue || livesLeft() < 2) return;
  G.clueOpen = true;
  mistake();
  paint();
}

function end(won) {
  G.over = true;
  music(false);
  play(won ? 'win' : 'lose');
  if (G.party) {
    G.players.forEach((p, i) => { if (won === (i !== setter())) p.score += 1; });
    G.turn += 1;
  } else if (won) G.solved += 1;
  const turn = G.turn;
  if (G.party) G.turn -= 1;        // the labels still belong to this word
  paint();
  G.turn = turn;
  const last = G.party ? G.turn >= G.turns : !won;
  $('.keys').hidden = true;
  $('.verdict').hidden = false;
  $('.verdict').innerHTML = `<h1>${won ? T.hang.saved : T.hang.hanged}</h1>
    ${G.party ? `<p class="scores">${G.players.map((p, i) => `<span style="--a:${COLORS[i]}">${esc(p.name)} <b>${p.score}</b></span>`).join('')}</p>` : ''}
    ${spacebar('go', last ? T.seeResults : G.party ? T.hang.nextPick(esc(G.players[setter()].name)) : T.hang.nextWord)}`;
}

function finish() {
  const name = `${T.title}, ${T.games.hangman.name}`;
  if (G.party) {
    const h = headline(G.players, false);
    return results({ title: h.text, happy: true, rows: ranking(G.players), share: `${name}: ${G.players.map((p) => `${p.name} ${p.score}`).join(', ')}` });
  }
  const isRecord = record(slot(), G.solved);
  results({ title: T.hang.result(G.solved), happy: G.solved > 0, isRecord, share: `${name}: ${T.hang.result(G.solved)}`, extra: `<p class="sub">${T.hang.wordWas} <b dir="auto">${esc(G.word)}</b></p><p class="sub soft" dir="auto">${esc(G.clue)}</p>` });
}

export default {
  setup, start, canStart: () => true, best: () => S.stats.best[slot()], usesNames: () => opt().mode === 'party',
  quit() { G = null; },
  actions: { guess, clue, lock, go: () => (G.party || livesLeft() > 0 ? next() : finish()) },
  input() { if (screen === 'secret') $('.problem').textContent = ''; },
  keydown(e) {
    if (screen !== 'hang' || G.over || e.metaKey || e.ctrlKey || e.altKey) return false;
    const letter = letterOfKey(e.key, e.code, S.lang);
    if (!letter) return false;
    guess(letter);
    return true;
  },
  /** Solves one word and loses the next one, with the on-screen keys. */
  async test({ until }) {
    Object.assign(opt(), { mode: 'solo', level: 'hard' });
    start();
    const press = (l) => $(`.keys [data-v="${l}"]`).click();
    for (const l of lettersIn(G.word, S.lang)) press(l);
    if (!G.over || G.solved !== 1) throw new Error('hangman: the word was not solved');
    $('[data-act="go"]').click();
    for (const l of LETTERS[S.lang].filter((x) => !lettersIn(G.word, S.lang).has(x)).slice(0, LIVES.hard)) press(l);
    if (!G.over || partsShown('hard', G.misses).length !== PARTS.length) throw new Error('hangman: the game did not end');
    $('[data-act="go"]').click();
    await until(() => screen === 'results', 'hangman results');
  },
  peek: () => G,
};
