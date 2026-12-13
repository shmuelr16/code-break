// Namespace (name, place, animal, thing): letter roll -> board -> score the round -> results. Rules are in engine.js.
import en from './words.en.js';
import he from './words.he.js';
import { CATS, DEFAULT_DECK } from './categories.js';
import { ALPHABET, BOTS, answersFor, botPlan, check, createBank, firstLetter, pickRound, playableLetters, scoreRow, shuffle } from './engine.js';
import { icon } from '../icons.js';
import { play } from '../sound.js';
import { $, $$, COLORS, LEVEL_ICONS, S, T, botTiles, calm, chip, clockText, esc, headline, key, music, namesBlock, playerNames, ranking, record, results, save, screen, seg, show, spacebar, tiles, toast } from '../ui.js';

const BANKS = { en: createBank('en', en), he: createBank('he', he) };
export const wordCount = Object.values(BANKS).reduce((n, b) => n + Object.values(b.cats).reduce((m, c) => m + c.entries.length, 0), 0);
const GRACE = 10, WARN = 10;
const cat = (id, lang = S.lang) => CATS[lang].find((c) => c.id === id);
const tint = (id) => { const [a, b] = cat(id).colors; return `--a:${a};--b:${b}`; };
const big = (letter) => letter.toUpperCase();
const opt = () => S.namespace;
let G = null;            // the running game
const slot = () => `namespace-${S.lang}-${opt().rounds}x${opt().count}`;

function setup() {
  const o = opt(), deck = o.deck[S.lang], enough = canStart();
  const letters = enough ? playableLetters(BANKS[S.lang], deck, o.count).length : 0;
  return `
    <div class="setup">
      <div class="col">
        <div class="modes">${tiles('namespace.mode', [['bot', 'robot', T.modeBot, T.modeBotHint], ['party', 'users-three', T.modeParty, T.modePartyHint]])}</div>
        ${o.mode === 'bot' ? `<h2>${T.opponent}</h2><div class="levels">${botTiles('namespace.level', T.botHints)}</div>` : `<h2>${T.players}</h2>${namesBlock()}`}
      </div>
      <div class="col opts">
        <div><h2>${T.rounds}</h2>${seg('namespace.rounds', [1, 3, 5, 7])}</div>
        <div><h2>${T.perRound}</h2>${seg('namespace.count', [4, 6, 8])}</div>
        <div><h2>${T.time}</h2>${seg('namespace.seconds', [60, 90, 120, 0], (v) => (v ? T.seconds(v) : T.noLimit))}</div>
      </div>
    </div>
    <div class="deck-head"><h2>${T.deck}</h2><span class="${enough ? '' : 'warn'}">${enough ? T.deckCount(deck.length, letters) : T.deckNeed(o.count)}</span>
      <button class="link" data-act="deck-all">${T.all}</button><button class="link" data-act="deck-reset">${T.reset}</button></div>
    <div class="deck">${CATS[S.lang].map((c) => chip('cat', c.id, deck.includes(c.id), c.icon, c.name, c.colors)).join('')}</div>`;
}
const canStart = () => opt().deck[S.lang].length >= opt().count;
const best = () => S.stats.best[slot()];

/* ---------- game flow ---------- */
function startGame() {
  const o = opt(), bot = o.mode === 'bot';
  const players = bot
    ? [{ name: T.you }, { name: T.bots[o.level], bot: o.level }]
    : playerNames();
  G = { bank: BANKS[S.lang], deck: [...o.deck[S.lang]], bot, level: o.level, players, rounds: o.rounds, seconds: o.seconds, count: o.count, round: 0, used: [], lastCats: [], history: [] };
  nextRound();
}

function nextRound() {
  G.round += 1;
  const { letter, cats } = pickRound({ bank: G.bank, deck: G.deck, count: G.count, usedLetters: G.used, lastCats: G.lastCats });
  G.letter = letter;
  G.cats = cats;
  G.used.push(letter);
  G.lastCats = cats;
  G.answers = G.players.map(() => ({}));
  G.plan = G.bot ? botPlan({ bank: G.bank, letter, cats, level: G.level, seconds: G.seconds }) : null;
  if (G.bot) rollLetter(() => board(0)); else handoff(0);
}

function handoff(p) {
  const first = p === 0;
  show('handoff', `<section class="center" style="--a:${COLORS[p]}">
    <div class="avatar">${icon('keyboard')}</div>
    <p class="eyebrow">${T.round(G.round, G.rounds)}</p>
    <h1>${esc(T.handoff(G.players[p].name))}</h1>
    <p>${first ? T.handoffFirst : T.handoffNext}</p>
    ${spacebar('ready', T.ready, `data-v="${p}"`)}
  </section>`);
}

function rollLetter(done) {
  show('roll', `<section class="center"><p class="eyebrow">${T.round(G.round, G.rounds)}</p>
    <div class="roll">${key(big(G.letter), 'giant')}</div><p class="roll-text" aria-live="assertive"></p></section>`);
  const face = $('.roll b'), pool = shuffle(ALPHABET[S.lang].filter((l) => l !== G.letter)), game = G;
  let i = 0, over = false;
  const finish = () => {
    if (over || G !== game) return;
    over = true;
    done();
  };
  const land = () => {
    if (over || G !== game) return;
    face.textContent = big(G.letter);
    $('.roll').classList.add('land');
    $('.roll-text').textContent = T.startsWith(big(G.letter));
    play('land');
    setTimeout(finish, calm() ? 300 : 1100);
  };
  const step = () => {
    if (over || G !== game) return;
    if (i >= 15) return land();
    face.textContent = big(pool[i % pool.length]);
    play('key');
    i += 1;
    setTimeout(step, 45 + i * i * 0.9);
  };
  if (calm()) land(); else step();
}

/* ---------- the board ---------- */
let clock = null;        // { start, before, limit, timer, warned }
const elapsed = () => clock.before + (clock.start === null ? 0 : (performance.now() - clock.start) / 1000);

function board(p) {
  G.turn = p;
  const bot = G.bot && G.players[1];
  show('board', `
    <section class="top">
      <div class="letter">${key(big(G.letter), 'big')}<div><small>${T.round(G.round, G.rounds)}</small><b>${T.startsWith(big(G.letter))}</b></div></div>
      ${bot ? `<div class="rival">${icon(LEVEL_ICONS[G.level])}<div><b>${esc(bot.name)}</b><small class="rival-state">${T.botTyping}</small></div>
        <div class="pips" aria-hidden="true">${G.cats.map(() => '<i></i>').join('')}</div></div>`
      : `<div class="rival">${icon('user')}<div><b>${esc(G.players[p].name)}</b><small class="mine">${T.answered(0, G.cats.length)}</small></div></div>`}
      <div class="time" role="timer"><b>0</b></div>
      <div class="fuse"><i></i></div>
    </section>
    <form class="cards n${G.cats.length}" autocomplete="off">
      ${G.cats.map((id, i) => { const c = cat(id); return `<label class="card" style="${tint(id)};--i:${i}">
        <span class="card-head"><span class="badge">${icon(c.icon)}</span><span class="name">${c.name}${G.bank.cats[id].judged ? `<em>${T.playersDecide}</em>` : ''}</span></span>
        <input data-cat="${id}" maxlength="60" placeholder="${c.id === 'ext' ? '.' : ''}${G.letter}…" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" dir="auto">
        <span class="note" aria-live="polite"></span></label>`; }).join('')}
    </form>
    <div class="finish"><button class="stop" data-act="stop"><b>${T.stop}</b><small>${T.stopHint}</small></button></div>
    <section class="veil" hidden><h2>${T.paused}</h2><p>${T.pausedText}</p>
      ${spacebar('pause', T.resume)}
      <button class="link" data-act="home">${T.quit}</button></section>`);
  clearInterval(clock?.timer);
  clock = { start: performance.now(), before: 0, limit: G.seconds || Infinity, warned: 0, grace: false, fast: false, timer: setInterval(tick, 100) };
  tick();
  music(true);
  $('.card input').focus();
}

function tick() {
  if (screen !== 'board' || clock.start === null) return;
  const t = elapsed(), left = clock.limit - t;
  const shown = Number.isFinite(left) ? Math.max(0, Math.ceil(left)) : Math.floor(t);
  $('.time b').textContent = shown >= 60 || !Number.isFinite(left) ? clockText(shown) : shown;
  const hurry = left <= WARN;
  $('.top').classList.toggle('hurry', hurry);
  $('.fuse i').style.transform = `scaleX(${Number.isFinite(left) ? Math.max(0, left / (clock.grace ? GRACE : G.seconds)) : 1})`;
  if (hurry && !clock.fast) { clock.fast = true; music(true, true); }
  if (hurry && shown > 0 && shown !== clock.warned) { clock.warned = shown; play('tick'); }
  if (G.plan) {
    const done = G.plan.filter((a) => a.text && a.at <= t).length, finished = G.plan.every((a) => a.at <= t);
    $$('.pips i').forEach((el, i) => el.classList.toggle('on', i < done));
    $('.rival-state').textContent = finished ? T.botDone : T.botTyping;
    if (BOTS[G.level].stops && finished && done === G.plan.length && !clock.grace && left > GRACE) {
      clock.grace = true;
      clock.limit = t + GRACE;
      play('stop');
      toast(T.botStop(G.players[1].name), 4000);
    }
  }
  if (left <= 0) endTurn();
}

function pause() {
  if (screen !== 'board') return;
  const paused = clock.start === null;
  if (paused) clock.start = performance.now(); else { clock.before = elapsed(); clock.start = null; }
  music(paused, clock.fast);
  $('.veil').hidden = paused;
  for (const el of $$('.top, .cards, .finish')) el.inert = !paused;
  if (paused) ($$('.card input').find((i) => !i.value) || $('.card input')).focus(); else $('.veil .spacebar').focus({ focusVisible: false });
}

function onAnswer(input) {
  const text = input.value.trim(), card = input.closest('.card');
  const bad = !!text && !/^[."'_\s]+$/.test(text) && firstLetter(text, S.lang) !== G.letter;
  card.classList.toggle('bad', bad);
  card.classList.toggle('filled', !!text && !bad);
  $('.note', card).textContent = bad ? T.mustStart(big(G.letter)) : '';
  G.answers[G.turn][input.dataset.cat] = text;
  const mine = $('.mine');
  if (mine) mine.textContent = T.answered($$('.card.filled').length, G.cats.length);
}

function endTurn() {
  const t = elapsed();
  clearInterval(clock.timer);
  for (const input of $$('.card input')) G.answers[G.turn][input.dataset.cat] = input.value.trim();
  play('stop');
  if (G.bot) for (const a of G.plan) G.answers[1][a.cat] = a.at <= t ? a.text : '';
  if (!G.bot && G.turn + 1 < G.players.length) return handoff(G.turn + 1);
  G.cells = Object.fromEntries(G.cats.map((id) => [id, G.players.map((_, p) => {
    const text = G.answers[p][id] || '';
    return { text, ...check(G.bank, id, text, G.letter) };
  })]));
  review();
}

/* ---------- scoring the round ---------- */
const roundPoints = () => G.players.map((_, p) => G.cats.reduce((sum, id) => sum + scoreRow(G.cells[id])[p], 0));
const totals = () => G.players.map((_, p) => G.history.reduce((sum, r) => sum + r.points[p], 0));

function ideas(id) {
  if (G.bank.cats[id].judged) return '';
  const used = new Set(G.cells[id].map((c) => c.key));
  G.ideas ||= {};
  const k = `${G.round}-${id}`;
  G.ideas[k] ||= shuffle(answersFor(G.bank, id, G.letter).filter((x) => !used.has(x.entry.key))).slice(0, 3).map((x) => x.text);
  return G.ideas[k].join(', ');
}

function review(focus) {
  const now = roundPoints(), before = totals(), last = G.round === G.rounds;
  show('review', `
    <section class="review-head">${key(big(G.letter), 'big')}<div><p class="eyebrow">${T.round(G.round, G.rounds)}</p><h1>${T.review}</h1><p>${T.reviewHint}</p></div></section>
    <div class="sheet ${G.players.length > 2 ? 'many' : ''}" tabindex="-1"><table>
      <thead><tr><th scope="col">${T.category}</th>${G.players.map((p) => `<th scope="col">${esc(p.name)}</th>`).join('')}</tr></thead>
      <tbody>${G.cats.map((id) => {
        const c = cat(id), points = scoreRow(G.cells[id]), more = ideas(id);
        return `<tr style="${tint(id)}"><th scope="row"><div><span class="badge">${icon(c.icon)}</span><span><b>${c.name}</b>${more ? `<small>${T.couldBe}: <bdi>${esc(more)}</bdi></small>` : ''}</span></div></th>
          ${G.cells[id].map((cell, p) => {
            if (cell.status === 'empty') return `<td class="none"><div><span class="ans">${T.noAnswer}</span><span class="pts">0</span></div></td>`;
            const note = cell.valid ? (cell.typo ? T.readAs(cell.match) : '') : cell.status === 'unknown' ? T.notInBank : cell.status === 'letter' ? T.wrongLetter : T.rejected;
            return `<td class="${cell.valid ? `ok p${points[p]}` : 'no'}"><div><span class="ans"><bdi>${esc(cell.text)}</bdi>${note ? `<small>${esc(note)}</small>` : ''}</span>
              ${cell.status === 'letter' ? '' : `<button class="judge" data-act="judge" data-cat="${id}" data-p="${p}" aria-label="${cell.valid ? T.reject : T.accept}: ${esc(cell.text)}" title="${cell.valid ? T.reject : T.accept}">${cell.valid ? icon('x') : `${icon('check')}<span>${T.accept}</span>`}</button>`}
              <span class="pts">${points[p]}</span></div></td>`;
          }).join('')}</tr>`;
      }).join('')}</tbody>
      <tfoot><tr><th scope="row">${T.thisRound}</th>${now.map((n) => `<td><b dir="ltr">+${n}</b></td>`).join('')}</tr>
        <tr class="sum"><th scope="row">${T.total}</th>${now.map((n, p) => `<td><b>${before[p] + n}</b></td>`).join('')}</tr></tfoot>
    </table></div>
    ${spacebar('next', last ? T.seeResults : T.nextRound)}`);
  if (focus) $(`.judge[data-cat="${focus.cat}"][data-p="${focus.p}"]`)?.focus();
}

function judge(id, p, refocus) {
  const cell = G.cells[id][p];
  cell.valid = !cell.valid;
  if (cell.status === 'ok') cell.status = 'judge';
  play(cell.valid ? 'good' : 'bad');
  const y = window.scrollY;
  review(refocus ? { cat: id, p } : null);
  window.scrollTo(0, y);
}

function closeRound() {
  G.history.push({ letter: G.letter, points: roundPoints(), marks: G.cats.map((id) => scoreRow(G.cells[id])) });
  if (G.round < G.rounds) nextRound(); else finish();
}

function finish() {
  totals().forEach((n, p) => { G.players[p].score = n; });
  const { text, happy } = headline(G.players, G.bot), lines = [`${T.title}, ${T.games.namespace.name}: ${G.players.map((p) => `${p.name} ${p.score}`).join(', ')}`];
  for (const r of G.history) lines.push(`${big(r.letter)} ${r.marks.map((m) => (m[0] === 10 ? '🟩' : m[0] === 5 ? '🟨' : '⬛')).join('')}`);
  results({
    title: text, happy, isRecord: G.bot && record(slot(), G.players[0].score), rows: ranking(G.players), share: lines.join('\n'),
    extra: `<div class="rounds">${G.history.map((r) => `<div>${key(big(r.letter), 'mini')}${r.points.map((n, p) => `<span style="--a:${COLORS[p]}">${n}</span>`).join('')}</div>`).join('')}</div>`,
  });
}

const setDeck = (ids) => { opt().deck[S.lang] = CATS[S.lang].map((c) => c.id).filter((id) => ids.includes(id)); save(); };
const running = () => screen === 'board' && clock.start !== null;

export default {
  setup, canStart, best, start: startGame, usesNames: () => opt().mode === 'party',
  quit() { clearInterval(clock?.timer); G = null; },
  pauseIfRunning() { if (running()) pause(); },
  onHidden() { if (running() && G.bot) pause(); },
  setupActions: {
    cat: (v) => { const d = opt().deck[S.lang]; setDeck(d.includes(v) ? d.filter((x) => x !== v) : [...d, v]); },
    'deck-all': () => setDeck(CATS[S.lang].map((c) => c.id)),
    'deck-reset': () => setDeck(DEFAULT_DECK[S.lang]),
  },
  actions: {
    ready: (v) => (+v === 0 ? rollLetter(() => board(0)) : board(+v)),
    stop: endTurn,
    pause,
    judge: (_, el, mouse) => judge(el.dataset.cat, +el.dataset.p, !mouse),
    next: closeRound,
  },
  input(el) { if (el.dataset.cat) onAnswer(el); },
  keydown(e) {
    if (screen !== 'board') return false;
    if (e.key === 'Escape') { e.preventDefault(); pause(); return true; }
    if (e.key !== 'Enter' || !e.target.matches?.('input')) return false;
    e.preventDefault();
    if (e.metaKey || e.ctrlKey) { endTurn(); return true; }
    const inputs = $$('.card input'), at = inputs.indexOf(e.target), order = [...inputs.slice(at + 1), ...inputs.slice(0, at)];
    play('key');
    (order.find((i) => !i.value.trim()) || $('.stop')).focus();
    return true;
  },
  /** One real round through the interface with six good answers. */
  async test({ until }) {
    Object.assign(opt(), { mode: 'bot', level: 'senior', rounds: 1, seconds: 90, count: 6 });
    opt().deck[S.lang] = [...DEFAULT_DECK[S.lang]];
    startGame();
    await until(() => screen === 'board', 'board');
    if (!ALPHABET[S.lang].includes(G.letter)) throw new Error(`${S.lang} round got the letter ${G.letter}`);
    const inputs = $$('.card input');
    for (const input of inputs) {
      input.value = answersFor(G.bank, input.dataset.cat, G.letter)[0].text;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if ($$('.card.filled').length !== 6) throw new Error('answers were not taken');
    $('[data-act="stop"]').click();
    await until(() => screen === 'review', 'review');
    const score = roundPoints()[0];
    if (score !== 60) throw new Error(`score ${score}, expected 60`);
    $('[data-act="next"]').click();
    await until(() => screen === 'results', 'results');
  },
};
