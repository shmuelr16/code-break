// Screens and game flow. Rules live in engine.js, texts in i18n.js, answers in words.*.js.
//   home -> (party: hand-off ->) letter roll -> board -> score the round -> ... -> results
import en from './words.en.js';
import he from './words.he.js';
import { CATS, DEFAULT_DECK } from './categories.js';
import { STRINGS } from './i18n.js';
import { icon } from './icons.js';
import { audio, play, setSound } from './sound.js';
import { hurryMusic, startMusic, stopMusic } from './music.js';
import { ALPHABET, BOTS, answersFor, botPlan, check, createBank, firstLetter, pickRound, playableLetters, scoreRow, shuffle } from './engine.js';

const REPO = 'https://github.com/shmuelr16/namespace-game';
const BANKS = { en: createBank('en', en), he: createBank('he', he) };
const GRACE = 10, WARN = 10;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || testing;
let testing = false;

/* ---------- saved settings ---------- */
const DEFAULTS = { lang: 'en', mode: 'bot', level: 'senior', rounds: 3, seconds: 90, count: 6, sound: true, music: true, names: ['', ''], deck: DEFAULT_DECK, stats: { games: 0, best: {} } };
function load() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('namespace') || '{}'); } catch { /* first run or blocked storage */ }
  const s = { ...structuredClone(DEFAULTS), ...saved };
  if (saved.music === undefined && saved.sound === false) s.music = false;   // muted before music existed
  if (!STRINGS[s.lang]) s.lang = 'en';
  if (!BOTS[s.level]) s.level = 'senior';
  s.deck = { ...structuredClone(DEFAULT_DECK), ...s.deck };
  for (const l of ['en', 'he']) s.deck[l] = CATS[l].map((c) => c.id).filter((id) => s.deck[l].includes(id));
  return s;
}
const S = load();
const save = () => { if (!testing) try { localStorage.setItem('namespace', JSON.stringify(S)); } catch { /* not saved, still playable */ } };
setSound(S.sound);

let T = STRINGS[S.lang];
let G = null;            // the running game
let screen = 'home';
const cat = (id, lang = S.lang) => CATS[lang].find((c) => c.id === id);
const tint = (id) => { const [a, b] = cat(id).colors; return `--a:${a};--b:${b}`; };
const big = (letter) => letter.toUpperCase();
const key = (text, cls = '', attrs = '') => `<span class="key ${cls}" ${attrs}><b>${esc(text)}</b></span>`;

/** Music plays only while the clock of a round runs. */
function music(run) {
  if (!run || !S.music) return stopMusic();
  try {
    startMusic(audio());
    if (clock.limit - elapsed() <= WARN) hurryMusic();
  } catch { /* no audio device */ }
}

function show(name, html) {
  if (name !== 'board') music(false);
  screen = name;
  document.body.dataset.screen = name;
  $('#app').innerHTML = html;
  renderBar();
  window.scrollTo(0, 0);
}

function toast(text, ms = 2600) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('on'), ms);
}

/* ---------- top bar and help ---------- */
function renderBar() {
  const inGame = G && screen !== 'home';
  $('#bar').innerHTML = `
    <div class="brand"><img src="icons/favicon.svg" alt="" width="40" height="40"><span>${esc(T.title)}</span></div>
    <div class="tools">
      ${inGame ? '' : `<div class="lang" role="group" aria-label="${T.language}">
        <button data-act="lang" data-v="en" lang="en" aria-pressed="${S.lang === 'en'}">English</button>
        <button data-act="lang" data-v="he" lang="he" aria-pressed="${S.lang === 'he'}">עברית</button></div>`}
      <button class="round-btn" data-act="sound" aria-label="${S.sound ? T.soundOn : T.soundOff}" title="${S.sound ? T.soundOn : T.soundOff}">${icon(S.sound ? 'speaker-high' : 'speaker-slash')}</button>
      <button class="round-btn ${S.music ? '' : 'off'}" data-act="music" aria-label="${S.music ? T.musicOn : T.musicOff}" title="${S.music ? T.musicOn : T.musicOff}">${icon('music-notes')}</button>
      ${inGame
        ? `<button class="round-btn" data-act="${screen === 'board' ? 'pause' : 'home'}" aria-label="${screen === 'board' ? T.pause : T.quit}" title="${screen === 'board' ? T.pause : T.quit}">${icon(screen === 'board' ? 'pause' : 'house')}</button>`
        : `<button class="pill" data-act="help">${icon('question')}<span>${T.howTo}</span></button>`}
    </div>`;
}

function openHelp() {
  const d = $('#help');
  d.innerHTML = `<div class="help-head"><h2>${T.howTo}</h2><button class="round-btn" data-act="close-help" aria-label="${T.close}">${icon('x')}</button></div>
    <ol>${T.help.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
    <a class="pill" href="${REPO}" target="_blank" rel="noopener">${icon('github-logo')}<span>${T.source}</span></a>`;
  if (!d.open) d.showModal();
}

function setLang(lang) {
  if (G && screen !== 'home') return;
  S.lang = lang;
  T = STRINGS[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = T.dir;
  document.title = T.title;
  save();
  renderHome(true);
}

/* ---------- home ---------- */
const HERO = ['#FFE15A', '#6FE9FF', '#A8FF78', '#FFB3E0', '#D3BBFF', '#FFCF8F', '#86FADB', '#FF9E9E', '#B8D4FF'];
const LEVELS = [['intern', 'student'], ['senior', 'coffee'], ['rockstar', 'rocket-launch']];
const seg = (act, options, value, text = (v) => v) => `<div class="seg" role="group">${options.map((v) =>
  `<button data-act="${act}" data-v="${v}" aria-pressed="${v === value}">${text(v)}</button>`).join('')}</div>`;

function renderHome(intro = false) {
  G = null;
  const deck = S.deck[S.lang], enough = deck.length >= S.count;
  const letters = enough ? playableLetters(BANKS[S.lang], deck, S.count).length : 0;
  const best = S.stats.best[`${S.lang}-${S.rounds}x${S.count}`];
  show('home', `
    <section class="hero ${intro ? 'intro' : ''}">
      <h1 aria-label="${T.heroLabel}">${T.heroKeys.map((k, i) => k ? key(k, 'cap', `aria-hidden="true" data-cap="${k.toLowerCase()}" style="--k:${HERO[i % HERO.length]};--i:${i}"`) : '<i></i>').join('')}</h1>
      <p>${T.tagline}</p>
    </section>
    <section class="panel">
      <div class="setup">
        <div class="col">
          <div class="modes">
            ${[['bot', 'robot', T.modeBot, T.modeBotHint], ['party', 'users-three', T.modeParty, T.modePartyHint]].map(([v, ic, a, b]) =>
              `<button class="tile" data-act="mode" data-v="${v}" aria-pressed="${S.mode === v}">${icon(ic)}<span><b>${a}</b><small>${b}</small></span></button>`).join('')}
          </div>
          ${S.mode === 'bot' ? `
            <h2>${T.opponent}</h2>
            <div class="levels">${LEVELS.map(([v, ic]) =>
              `<button class="tile small" data-act="level" data-v="${v}" aria-pressed="${S.level === v}">${icon(ic)}<span><b>${T.bots[v]}</b><small>${T.botHints[v]}</small></span></button>`).join('')}</div>` : `
            <h2>${T.players}</h2>
            <div class="names">${S.names.map((n, i) => `<label style="--a:${HERO[i]}"><span>${i + 1}</span>
              <input data-name="${i}" value="${esc(n)}" maxlength="16" placeholder="${T.playerName(i + 1)}" aria-label="${T.playerName(i + 1)}" autocomplete="off" spellcheck="false">
              ${S.names.length > 2 ? `<button data-act="drop" data-v="${i}" aria-label="${T.removePlayer(T.playerName(i + 1))}">${icon('x')}</button>` : ''}</label>`).join('')}
              ${S.names.length < 6 ? `<button class="add" data-act="add">${icon('user-plus')}<span>${T.addPlayer}</span></button>` : ''}</div>`}
        </div>
        <div class="col opts">
          <div><h2>${T.rounds}</h2>${seg('rounds', [1, 3, 5, 7], S.rounds)}</div>
          <div><h2>${T.perRound}</h2>${seg('count', [4, 6, 8], S.count)}</div>
          <div><h2>${T.time}</h2>${seg('seconds', [60, 90, 120, 0], S.seconds, (v) => (v ? T.seconds(v) : T.noLimit))}</div>
        </div>
      </div>
      <div class="deck-head"><h2>${T.deck}</h2><span class="${enough ? '' : 'warn'}">${enough ? T.deckCount(deck.length, letters) : T.deckNeed(S.count)}</span>
        <button class="link" data-act="deck-all">${T.all}</button><button class="link" data-act="deck-reset">${T.reset}</button></div>
      <div class="deck">${CATS[S.lang].map((c) =>
        `<button class="chip" data-act="cat" data-v="${c.id}" aria-pressed="${deck.includes(c.id)}" style="${tint(c.id)}">${icon(c.icon)}<span>${c.name}</span></button>`).join('')}</div>
    </section>
    <button class="spacebar" data-act="start" data-space ${enough ? '' : 'disabled'}><b>${T.start}</b><small>${T.startHint}</small></button>
    ${S.stats.games ? `<p class="stats">${T.played}: <b>${S.stats.games}</b>${best ? ` <i></i> ${T.best}: <b>${best}</b>` : ''}</p>` : ''}`);
}

/* ---------- game flow ---------- */
function startGame() {
  if (S.deck[S.lang].length < S.count) return;
  const bot = S.mode === 'bot';
  const players = bot
    ? [{ name: T.you }, { name: T.bots[S.level], bot: S.level }]
    : S.names.map((n, i) => ({ name: n.trim() || T.playerName(i + 1) }));
  G = { bank: BANKS[S.lang], deck: [...S.deck[S.lang]], bot, level: S.level, players, rounds: S.rounds, seconds: S.seconds, count: S.count, round: 0, used: [], lastCats: [], history: [] };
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
  show('handoff', `<section class="center" style="--a:${HERO[p]}">
    <div class="avatar">${icon('keyboard')}</div>
    <p class="eyebrow">${T.round(G.round, G.rounds)}</p>
    <h1>${esc(T.handoff(G.players[p].name))}</h1>
    <p>${first ? T.handoffFirst : T.handoffNext}</p>
    <button class="spacebar" data-act="ready" data-v="${p}" data-space><b>${T.ready}</b><small>${T.startHint}</small></button>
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
      ${bot ? `<div class="rival">${icon(LEVELS.find(([v]) => v === G.level)[1])}<div><b>${esc(bot.name)}</b><small class="rival-state">${T.botTyping}</small></div>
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
      <button class="spacebar" data-act="pause" data-space><b>${T.resume}</b><small>${T.startHint}</small></button>
      <button class="link" data-act="home">${T.quit}</button></section>`);
  clearInterval(clock?.timer);
  clock = { start: performance.now(), before: 0, limit: G.seconds || Infinity, warned: 0, grace: false, timer: setInterval(tick, 100) };
  tick();
  music(true);
  $('.card input').focus();
}

function tick() {
  if (screen !== 'board' || clock.start === null) return;
  const t = elapsed(), left = clock.limit - t;
  const shown = Number.isFinite(left) ? Math.max(0, Math.ceil(left)) : Math.floor(t);
  $('.time b').textContent = shown >= 60 || !Number.isFinite(left) ? `${Math.floor(shown / 60)}:${String(shown % 60).padStart(2, '0')}` : shown;
  const hurry = left <= WARN;
  $('.top').classList.toggle('hurry', hurry);
  $('.fuse i').style.transform = `scaleX(${Number.isFinite(left) ? Math.max(0, left / (clock.grace ? GRACE : G.seconds)) : 1})`;
  if (hurry) hurryMusic();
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
  music(paused);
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
    <button class="spacebar" data-act="next" data-space><b>${last ? T.seeResults : T.nextRound}</b><small>${T.startHint}</small></button>`);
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
  if (G.round < G.rounds) nextRound(); else results();
}

/* ---------- results ---------- */
function results() {
  const sum = totals(), top = Math.max(...sum), winners = G.players.filter((_, p) => sum[p] === top);
  const won = winners.length === 1 && winners[0] === G.players[0];
  const headline = winners.length > 1 ? T.tie : G.bot ? (won ? T.win(G.players[1].name) : T.lose(G.players[1].name)) : T.partyWin(winners[0].name);
  let record = false;
  S.stats.games += 1;
  if (G.bot) {
    const slot = `${S.lang}-${G.rounds}x${G.count}`;
    record = sum[0] > (S.stats.best[slot] || 0);
    if (record) S.stats.best[slot] = sum[0];
  }
  save();
  const order = G.players.map((pl, p) => ({ ...pl, p, sum: sum[p] })).sort((a, b) => b.sum - a.sum);
  const happy = !G.bot || won;
  show('results', `
    <section class="center final">
      <div class="cup ${happy ? '' : 'dim'}">${icon(happy ? 'trophy' : 'medal')}</div>
      <h1>${esc(headline)}</h1>
      ${record ? `<p class="record">${icon('rocket-launch')}<span>${T.newBest}</span></p>` : ''}
      <ol class="podium">${order.map((o) => `<li style="--w:${top ? o.sum / top : 0};--a:${HERO[o.p]}">
        <span class="who">${esc(o.name)}</span><span class="line"><i></i></span><b>${o.sum}</b></li>`).join('')}</ol>
      <div class="rounds">${G.history.map((r) => `<div>${key(big(r.letter), 'mini')}${r.points.map((n, p) => `<span style="--a:${HERO[p]}">${n}</span>`).join('')}</div>`).join('')}</div>
      <div class="row"><button class="spacebar" data-act="start" data-space><b>${T.again}</b><small>${T.startHint}</small></button></div>
      <div class="row"><button class="pill" data-act="home">${icon('gear-six')}<span>${T.change}</span></button><button class="pill" data-act="copy">${icon('copy')}<span>${T.copy}</span></button></div>
    </section>${happy && !calm() ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 44 }, (_, i) =>
      `<i style="--x:${Math.random() * 100}vw;--d:${Math.random() * 1.4}s;--t:${2.4 + Math.random() * 2}s;--r:${Math.random() * 720 - 360}deg;--a:${HERO[i % HERO.length]}"></i>`).join('')}</div>` : ''}`);
  play(happy ? 'win' : 'lose');
}

async function copyResult() {
  const sum = totals(), lines = [`${T.title}: ${G.players.map((p, i) => `${p.name} ${sum[i]}`).join(', ')}`];
  for (const r of G.history) lines.push(`${big(r.letter)} ${r.marks.map((m) => (m[0] === 10 ? '🟩' : m[0] === 5 ? '🟨' : '⬛')).join('')}`);
  lines.push(REPO);
  const text = lines.join('\n');
  try { await navigator.clipboard.writeText(text); } catch {
    const area = Object.assign(document.createElement('textarea'), { value: text });   // the Mac app's private scheme has no clipboard API
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  toast(T.copied);
}

/* ---------- input ---------- */
const ACTIONS = {
  lang: (v) => setLang(v),
  sound: () => { S.sound = !S.sound; setSound(S.sound); save(); play('good'); renderBar(); },
  music: () => { S.music = !S.music; save(); music(screen === 'board' && clock.start !== null); renderBar(); },
  help: openHelp,
  'close-help': () => $('#help').close(),
  home: () => { clearInterval(clock?.timer); renderHome(); },
  mode: (v) => set({ mode: v }),
  level: (v) => set({ level: v }),
  rounds: (v) => set({ rounds: +v }),
  count: (v) => set({ count: +v }),
  seconds: (v) => set({ seconds: +v }),
  add: () => { S.names.push(''); set({}); $$('[data-name]').at(-1).focus(); },
  drop: (v) => { S.names.splice(+v, 1); set({}); },
  cat: (v) => {
    const on = new Set(S.deck[S.lang]);
    if (!on.delete(v)) on.add(v);
    S.deck[S.lang] = CATS[S.lang].map((c) => c.id).filter((id) => on.has(id));
    set({});
  },
  'deck-all': () => { S.deck[S.lang] = CATS[S.lang].map((c) => c.id); set({}); },
  'deck-reset': () => { S.deck[S.lang] = [...DEFAULT_DECK[S.lang]]; set({}); },
  start: startGame,
  ready: (v) => (+v === 0 ? rollLetter(() => board(0)) : board(+v)),
  stop: endTurn,
  pause,
  judge: (_, el, mouse) => judge(el.dataset.cat, +el.dataset.p, !mouse),
  next: closeRound,
  copy: copyResult,
};
function set(change) { Object.assign(S, change); save(); play('key'); renderHome(); }

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const { act, v } = el.dataset, mouse = e.detail > 0;
  ACTIONS[act](v, el, mouse);
  /* the home screen is redrawn after every choice: keyboard users keep their place, mouse users keep Space = start */
  if (screen === 'home' && act !== 'add' && act !== 'help') {
    const again = $(`[data-act="${act}"]${v === undefined ? '' : `[data-v="${v}"]`}`);
    if (!mouse && again) again.focus(); else document.activeElement?.blur?.();
  }
});
document.addEventListener('submit', (e) => e.preventDefault());
document.addEventListener('input', (e) => {
  if (e.target.dataset.cat) onAnswer(e.target);
  if (e.target.dataset.name) { S.names[+e.target.dataset.name] = e.target.value; save(); }
});
$('#help').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

document.addEventListener('keydown', (e) => {
  if ($('#help').open || e.isComposing) return;
  const typing = e.target.matches?.('input');
  if (screen === 'board') {
    if (e.key === 'Escape') { e.preventDefault(); return pause(); }
    if (e.key === 'Enter' && typing) {
      e.preventDefault();
      if (e.metaKey || e.ctrlKey) return endTurn();
      const inputs = $$('.card input'), at = inputs.indexOf(e.target), order = [...inputs.slice(at + 1), ...inputs.slice(0, at)];
      const next = order.find((i) => !i.value.trim());
      play('key');
      return (next || $('.stop')).focus();
    }
  }
  if (e.key === ' ' && !typing && !e.repeat && !e.target.closest?.('button, a')) {
    const go = $$('[data-space]').find((b) => b.offsetParent);
    if (go) { e.preventDefault(); go.click(); }
    return;
  }
  if (screen === 'home' && !typing && e.key.length === 1) {      // the title is a keyboard: type on it
    const caps = $$(`[data-cap="${CSS.escape(e.key.toLowerCase())}"]`), cap = caps.find((c) => !c.classList.contains('down')) || caps[0];
    if (cap) { cap.classList.add('down'); play('key'); setTimeout(() => cap.classList.remove('down'), 160); }
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && !testing && screen === 'board' && clock.start !== null && G.bot) pause(); });

/* ---------- hooks for the Mac / Windows apps and the test tools ---------- */
window.namespaceMenu = (action) => {
  if (action === 'lang') setLang(S.lang === 'en' ? 'he' : 'en');
  else if (action === 'new') ACTIONS.home();
  else if (action === 'help') { if (screen === 'board' && clock.start !== null) pause(); openHelp(); }
  else if (action === 'sound' || action === 'music' || action === 'pause') ACTIONS[action]();
};

/** Plays one real round against the bot in each language through the interface. Returns JSON. */
window.namespaceSelfTest = async () => {
  const t0 = performance.now(), keep = structuredClone(S), wait = (ms) => new Promise((r) => setTimeout(r, ms)), out = { ok: false, rounds: [] };
  const until = async (test, what) => { for (let i = 0; i < 100; i++) { if (test()) return; await wait(50); } throw new Error(`timeout: ${what}`); };
  testing = true;
  try {
    const fonts = await Promise.all([['900 20px Rubik', 'A'], ['900 20px Rubik', 'א'], ['700 20px "JetBrains Mono"', 'A']].map(([f, text]) => document.fonts.load(f, text)));
    out.fonts = fonts.every((f) => f.length > 0);
    for (const lang of ['en', 'he']) {
      Object.assign(S, { mode: 'bot', level: 'senior', rounds: 1, seconds: 90, count: 6, sound: false, music: false });
      S.deck[lang] = [...DEFAULT_DECK[lang]];
      setSound(false);
      ACTIONS.home();
      setLang(lang);
      $('[data-act="start"]').click();
      await until(() => screen === 'board', 'board');
      const inputs = $$('.card input');
      if (!ALPHABET[lang].includes(G.letter) || document.documentElement.dir !== T.dir) throw new Error(`${lang} round got the letter ${G.letter}`);
      if (inputs.length !== 6) throw new Error(`${inputs.length} cards`);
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
      out.rounds.push({ lang, letter: G.letter, score });
    }
    out.words = Object.values(BANKS).reduce((n, b) => n + Object.values(b.cats).reduce((m, c) => m + c.entries.length, 0), 0);
    let stored = true;
    try { localStorage.setItem('namespace-test', '1'); stored = localStorage.getItem('namespace-test') === '1'; localStorage.removeItem('namespace-test'); } catch { stored = false; }
    out.storage = stored;
    out.ok = out.fonts && stored;
    if (!out.ok) out.error = `fonts=${out.fonts} storage=${stored}`;
  } catch (e) { out.error = String(e.message || e); }
  Object.assign(S, keep);
  testing = false;
  setSound(S.sound);
  ACTIONS.home();
  setLang(S.lang);
  out.ms = Math.round(performance.now() - t0);
  return JSON.stringify(out);
};

setLang(S.lang);
window.namespaceReady = true;
