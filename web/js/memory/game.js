// Memory: find the two cards that belong together. Alone, against a bot, or 2 to 6 players in turns.
import { DECKS, DEFAULT_DECKS } from './pairs.js';
import { createMind, dealCards, pairsOf, pickPairs } from './rules.js';
import { icon } from '../icons.js';
import { play } from '../sound.js';
import { $, $$, COLORS, LEVEL_ICONS, S, T, botTiles, chip, clockText, esc, flags, headline, music, namesBlock, playerNames, ranking, record, results, save, screen, seg, show, tiles } from '../ui.js';

const SIZES = { 6: [4, 3], 10: [5, 4], 15: [6, 5] };
const opt = () => S.memory;
const slot = () => `memory-${opt().pairs}`;
const deckOf = (id) => DECKS.find((d) => d.id === id);
const chosen = () => DECKS.filter((d) => opt().decks.includes(d.id));
const available = () => pickPairs(chosen(), S.lang, 99).length;
const canStart = () => available() >= opt().pairs;
let G = null;

function setup() {
  const o = opt(), n = available(), enough = n >= o.pairs;
  return `
    <div class="setup">
      <div class="col">
        <div class="modes three">${tiles('memory.mode', [['solo', 'user', T.mem.solo, T.mem.soloHint], ['bot', 'robot', T.modeBot, T.mem.botHint], ['party', 'users-three', T.modeParty, T.modePartyHint]])}</div>
        ${o.mode === 'bot' ? `<h2>${T.opponent}</h2><div class="levels">${botTiles('memory.level', T.mem.botHints)}</div>` : o.mode === 'party' ? `<h2>${T.players}</h2>${namesBlock()}` : ''}
      </div>
      <div class="col opts"><div><h2>${T.mem.size}</h2>${seg('memory.pairs', [6, 10, 15], T.mem.pairs)}</div></div>
    </div>
    <div class="deck-head"><h2>${T.mem.decks}</h2><span class="${enough ? '' : 'warn'}">${enough ? T.mem.deckCount(n) : T.mem.deckNeed(o.pairs)}</span>
      <button class="link" data-act="decks-all">${T.all}</button><button class="link" data-act="decks-reset">${T.reset}</button></div>
    <div class="deck">${DECKS.map((d) => chip('pairdeck', d.id, o.decks.includes(d.id), d.icon, d[S.lang], d.colors)).join('')}</div>`;
}

function start() {
  const o = opt(), cards = dealCards(pickPairs(chosen(), S.lang, o.pairs));
  const players = o.mode === 'party' ? playerNames() : o.mode === 'bot' ? [{ name: T.you }, { name: T.bots[o.level], bot: true }] : [{ name: T.you }];
  for (const p of players) p.score = 0;
  G = { mode: o.mode, level: o.level, cards, closed: new Set(cards.keys()), open: [], players, turn: 0, moves: 0, busy: false, mind: o.mode === 'bot' ? createMind(o.level) : null, began: performance.now() };
  const [cols, rows] = SIZES[o.pairs];
  show('mem', `
    <section class="mem-top"></section>
    <section class="table p${o.pairs}" style="--cols:${cols};--rows:${rows}">${cards.map((_, i) => `<button class="mcard" data-act="flip" data-v="${i}">${back(i)}</button>`).join('')}</section>`);
  for (const el of $$('.mcard')) label(el);
  clearInterval(G.timer);
  G.timer = setInterval(() => { if (screen === 'mem' && G) status(); }, 1000);
  music(true);
  status();
}

const back = () => '<span class="back" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M22 12q-9 0-9 9v5q0 6-6 6q6 0 6 6v5q0 9 9 9M42 12q9 0 9 9v5q0 6 6 6q-6 0-6 6v5q0 9-9 9M27 24v16M37 24v16"/></svg></span>';
function face(card) {
  const deck = deckOf(card.deck);
  if (card.icon) return `<span class="face twin">${icon(card.icon)}</span>`;
  const n = card.text.length, size = n <= 4 ? 'xl' : n <= 10 ? 'l' : n <= 20 ? 'm' : 's';
  return `<span class="face ${size} ${deck.pairs.some(([a]) => a === card.text) ? 'code' : ''}"><i>${icon(deck.icon)}</i><bdi>${esc(card.text)}</bdi></span>`;
}
function label(el) {
  const i = +el.dataset.v, card = G.cards[i], up = G.open.includes(i) || !G.closed.has(i);
  el.setAttribute('aria-label', up ? T.mem.cardUp(i + 1, card.text) : T.mem.cardDown(i + 1));
}
function draw(i) {
  const el = $(`.mcard[data-v="${i}"]`), card = G.cards[i], found = !G.closed.has(i), up = found || G.open.includes(i), [a, b] = deckOf(card.deck).colors;
  el.className = `mcard ${up ? 'up' : ''} ${found ? 'found' : ''}`;
  el.style.cssText = up ? `--a:${a};--b:${b};--who:${COLORS[card.owner ?? 0]}` : '';
  el.innerHTML = up ? face(card) : back(i);
  label(el);
}

function status() {
  const solo = G.mode === 'solo';
  $('.mem-top').innerHTML = `${G.players.map((p, i) => `<div class="seat ${!solo && i === G.turn ? 'on' : ''}" style="--a:${COLORS[i]}">
      ${p.bot ? icon(LEVEL_ICONS[G.level]) : solo ? '' : icon('user')}<div><b>${esc(solo ? T.mem.found : p.name)}</b><small>${solo ? T.mem.ofPairs(p.score, G.cards.length / 2) : i === G.turn ? (p.bot ? T.mem.thinking : T.mem.yourTurn) : ''}</small></div>${solo ? '' : `<strong>${p.score}</strong>`}</div>`).join('')}
    <div class="seat plain"><div><b>${T.mem.moves(G.moves)}</b><small class="num">${clockText((performance.now() - G.began) / 1000)}</small></div></div>`;
}

const pace = (ms) => (flags.testing ? 5 : ms);
function later(fn, ms) { const game = G; setTimeout(() => { if (G === game && screen === 'mem') fn(); }, pace(ms)); }

function flip(v, byBot = false) {
  const i = +v;
  if (screen !== 'mem' || G.busy || !G.closed.has(i) || G.open.includes(i) || (!!G.players[G.turn].bot) !== byBot) return;
  G.open.push(i);
  G.mind?.see(i, G.cards[i]);
  play('key');
  draw(i);
  if (G.open.length < 2) return;
  G.moves += 1;
  G.busy = true;
  const [x, y] = G.open, match = G.cards[x].pair === G.cards[y].pair;
  later(() => settle(x, y, match), match ? 420 : 1250);
  status();
}

function settle(x, y, match) {
  G.open = [];
  G.busy = false;
  if (match) {
    for (const i of [x, y]) { G.closed.delete(i); G.cards[i].owner = G.turn; }
    G.players[G.turn].score += 1;
    play('good');
  } else G.turn = (G.turn + 1) % G.players.length;
  draw(x);
  draw(y);
  status();
  if (!G.closed.size) { music(false); G.busy = true; return later(finish, 900); }
  if (G.closed.size <= 4) music(true, true);
  if (G.players[G.turn].bot) botMove();
}

function botMove() {
  later(() => {
    const first = G.mind.choose([...G.closed], G.cards);
    flip(first, true);
    later(() => flip(G.mind.choose([...G.closed], G.cards, first), true), 750);
  }, 800);
}

function finish() {
  clearInterval(G.timer);
  const name = `${T.title}, ${T.games.memory.name}`, time = clockText((performance.now() - G.began) / 1000);
  if (G.mode === 'solo') {
    const text = T.mem.result(G.moves);
    return results({ title: text, happy: true, isRecord: record(slot(), G.moves, true), share: `${name}, ${T.mem.pairs(G.cards.length / 2)}: ${text} (${time})`, extra: `<p class="sub">${T.mem.time} <b class="num">${time}</b></p>` });
  }
  const h = headline(G.players, G.mode === 'bot');
  results({ title: h.text, happy: h.happy, rows: ranking(G.players), share: `${name}: ${G.players.map((p) => `${p.name} ${p.score}`).join(', ')}` });
}

const setDecks = (ids) => { opt().decks = DECKS.map((d) => d.id).filter((id) => ids.includes(id)); save(); };

export default {
  setup, start, canStart, best: () => S.stats.best[slot()], usesNames: () => opt().mode === 'party',
  quit() { clearInterval(G?.timer); G = null; },
  setupActions: {
    pairdeck: (v) => { const d = opt().decks; setDecks(d.includes(v) ? d.filter((x) => x !== v) : [...d, v]); },
    'decks-all': () => setDecks(DECKS.map((d) => d.id)),
    'decks-reset': () => setDecks(DEFAULT_DECKS),
  },
  actions: { flip: (v) => flip(v) },
  keydown(e) {       // arrows walk between the cards
    const at = screen === 'mem' && { ArrowRight: 1, ArrowLeft: -1, ArrowUp: 'up', ArrowDown: 'down' }[e.key];
    if (!at) return false;
    const cards = $$('.mcard'), cols = getComputedStyle($('.table')).gridTemplateColumns.split(' ').length, now = cards.indexOf(document.activeElement);
    const step = at === 'up' ? -cols : at === 'down' ? cols : document.documentElement.dir === 'rtl' ? -at : at;
    e.preventDefault();
    cards[now < 0 ? 0 : (now + step + cards.length) % cards.length].focus();
    return true;
  },
  /** Finds all the pairs of a small game by clicking the cards, one deliberate mistake first. */
  async test({ until }) {
    Object.assign(opt(), { mode: 'solo', pairs: 6, decks: [...DEFAULT_DECKS] });
    start();
    const click = (i) => $(`.mcard[data-v="${i}"]`).click(), other = G.cards.findIndex((c) => c.pair !== G.cards[0].pair);
    click(0); click(other);
    await until(() => !G.busy && !G.open.length, 'memory: cards turned back');
    for (let pair = 0; pair < 6; pair++) {
      G.cards.forEach((c, i) => { if (c.pair === pair) click(i); });
      const left = 12 - 2 * (pair + 1);
      await until(() => screen === 'results' || G.closed.size === left, 'memory: a pair was found');
    }
    await until(() => screen === 'results', 'memory results');
    if (G.moves !== 7) throw new Error(`memory: ${G.moves} moves, expected 7`);
  },
  peek: () => G,
  pairCount: () => DECKS.reduce((n, d) => n + pairsOf(d, 'en').length, 0),
};
