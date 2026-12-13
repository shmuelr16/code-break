// Shared by all the games: saved settings, language, the top bar, setup controls, the results screen and the music switch.
import { STRINGS } from './i18n.js';
import { icon } from './icons.js';
import { audio, play, setSound } from './sound.js';
import { startMusic, stopMusic, tempo } from './music.js';
import { BOTS } from './namespace/engine.js';
import { CATS, DEFAULT_DECK } from './namespace/categories.js';
import { DECKS, DEFAULT_DECKS } from './memory/pairs.js';

export const REPO = 'https://github.com/shmuelr16/code-break';
export const flags = { testing: false };
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || flags.testing;
export const key = (text, cls = '', attrs = '') => `<span class="key ${cls}" ${attrs}><b>${esc(text)}</b></span>`;
export const COLORS = ['#FFE15A', '#6FE9FF', '#A8FF78', '#FFB3E0', '#D3BBFF', '#FFCF8F', '#86FADB', '#FF9E9E', '#B8D4FF'];
export const clockText = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------- saved settings ---------- */
const DEFAULTS = {
  lang: 'en', game: 'hangman', sound: true, music: true, names: ['', ''],
  namespace: { mode: 'bot', level: 'senior', rounds: 3, seconds: 90, count: 6, deck: DEFAULT_DECK },
  hangman: { mode: 'solo', level: 'normal', laps: 2 },
  memory: { mode: 'solo', level: 'senior', pairs: 10, decks: DEFAULT_DECKS },
  stats: { games: 0, best: {} },
};
function load() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('code-break') || '{}'); } catch { /* first run or blocked storage */ }
  const s = structuredClone(DEFAULTS);
  for (const [k, v] of Object.entries(saved)) s[k] = v && typeof v === 'object' && !Array.isArray(v) ? { ...s[k], ...v } : v;
  if (!STRINGS[s.lang]) s.lang = 'en';
  for (const g of ['namespace', 'memory']) if (!BOTS[s[g].level]) s[g].level = 'senior';
  for (const l of ['en', 'he']) s.namespace.deck[l] = CATS[l].map((c) => c.id).filter((id) => (s.namespace.deck[l] || DEFAULT_DECK[l]).includes(id));
  s.memory.decks = DECKS.map((d) => d.id).filter((id) => s.memory.decks.includes(id));
  return s;
}
export const S = load();
export const save = () => { if (!flags.testing) try { localStorage.setItem('code-break', JSON.stringify(S)); } catch { /* not saved, still playable */ } };
setSound(S.sound);

/** Saves the score if it is better than the old one. */
export function record(slot, value, lowerIsBetter = false) {
  const old = S.stats.best[slot], better = old === undefined ? value > 0 : lowerIsBetter ? value < old : value > old;
  if (better) S.stats.best[slot] = value;
  save();
  return better;
}

/* ---------- language and screens ---------- */
export let T = STRINGS[S.lang];
export let screen = 'home';
export const WARM = ['home', 'setup'];
export const inGame = () => !WARM.includes(screen);

export function applyLang(lang) {
  S.lang = lang;
  T = STRINGS[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = T.dir;
  document.title = T.title;
  save();
}

export function show(name, html) {
  if (name !== screen) music(false);
  screen = name;
  document.body.dataset.screen = name;
  document.body.classList.toggle('warm', WARM.includes(name));
  $('#app').innerHTML = html;
  renderBar();
  window.scrollTo(0, 0);
}

export function toast(text, ms = 2600) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('on'), ms);
}

const roundBtn = (act, ic, label, cls = '') => `<button class="round-btn ${cls}" data-act="${act}" aria-label="${label}" title="${label}">${icon(ic)}</button>`;
export function renderBar() {
  const playing = inGame();
  $('#bar').innerHTML = `
    <button class="brand" data-act="home" aria-label="${T.title}: ${T.home}"><img src="icons/favicon.svg" alt="" width="40" height="40"><span>${esc(T.title)}</span></button>
    <div class="tools">
      ${playing ? '' : `<div class="lang" role="group" aria-label="${T.language}">
        <button data-act="lang" data-v="en" lang="en" aria-pressed="${S.lang === 'en'}">English</button>
        <button data-act="lang" data-v="he" lang="he" aria-pressed="${S.lang === 'he'}">עברית</button></div>`}
      ${roundBtn('sound', S.sound ? 'speaker-high' : 'speaker-slash', S.sound ? T.soundOn : T.soundOff)}
      ${roundBtn('music', 'music-notes', S.music ? T.musicOn : T.musicOff, S.music ? '' : 'off')}
      ${screen === 'board' ? roundBtn('pause', 'pause', T.pause) : playing ? roundBtn('home', 'house', T.quit)
        : `<button class="pill" data-act="help">${icon('question')}<span>${T.howTo}</span></button>`}
    </div>`;
}

/* ---------- music: plays only while a game is being played ---------- */
let wanted = null;        // null, or { fast }
export function music(run, fast = false) {
  const was = wanted;
  wanted = run ? { fast } : null;
  if (!wanted || !S.music) return stopMusic();
  try {
    if (!was || !tempo(fast)) { startMusic(audio()); tempo(fast); }
  } catch { /* no audio device */ }
}
export function toggleMusic() {
  S.music = !S.music;
  save();
  const want = wanted;
  wanted = null;
  if (want) { music(true, want.fast); } else stopMusic();
  renderBar();
}

/* ---------- setup controls ---------- */
/** A row of choices. `path` is where the value is saved, for example "memory.pairs". */
export const seg = (path, options, text = (v) => v) => {
  const [g, k] = path.split('.');
  return `<div class="seg" role="group">${options.map((v) => `<button data-act="set" data-k="${path}" data-v="${v}" aria-pressed="${v === S[g][k]}">${text(v)}</button>`).join('')}</div>`;
};
/** Big tiles with an icon: [[value, icon, name, hint], ...]. */
export const tiles = (path, options, small = false) => {
  const [g, k] = path.split('.');
  return options.map(([v, ic, a, b]) =>
    `<button class="tile ${small ? 'small' : ''}" data-act="set" data-k="${path}" data-v="${v}" aria-pressed="${S[g][k] === v}">${icon(ic)}<span><b>${a}</b><small>${b}</small></span></button>`).join('');
};
export const LEVEL_ICONS = { intern: 'student', senior: 'coffee', rockstar: 'rocket-launch' };
export const botTiles = (path, hints) => tiles(path, Object.entries(LEVEL_ICONS).map(([v, ic]) => [v, ic, T.bots[v], hints[v]]), true);
export const playerNames = () => S.names.map((n, i) => ({ name: n.trim() || T.playerName(i + 1) }));
export const namesBlock = () => `<div class="names">${S.names.map((n, i) => `<label style="--a:${COLORS[i]}"><span>${i + 1}</span>
  <input data-name="${i}" value="${esc(n)}" maxlength="16" placeholder="${T.playerName(i + 1)}" aria-label="${T.playerName(i + 1)}" autocomplete="off" spellcheck="false">
  ${S.names.length > 2 ? `<button data-act="drop" data-v="${i}" aria-label="${T.removePlayer(T.playerName(i + 1))}">${icon('x')}</button>` : ''}</label>`).join('')}
  ${S.names.length < 6 ? `<button class="add" data-act="add">${icon('user-plus')}<span>${T.addPlayer}</span></button>` : ''}</div>`;
export const chip = (act, id, on, ic, name, [a, b]) =>
  `<button class="chip" data-act="${act}" data-v="${id}" aria-pressed="${on}" style="--a:${a};--b:${b}">${icon(ic)}<span>${name}</span></button>`;
export const spacebar = (act, text, attrs = '') => `<button class="spacebar" data-act="${act}" data-space ${attrs}><b>${text}</b><small>${T.startHint}</small></button>`;

/* ---------- results, the same screen for every game ---------- */
export const ranking = (players) => players.map((pl, p) => ({ name: pl.name, value: pl.score, color: COLORS[p] })).sort((a, b) => b.value - a.value);
export function headline(players, versusBot) {
  const top = Math.max(...players.map((p) => p.score)), winners = players.filter((p) => p.score === top);
  if (winners.length > 1) return { text: T.tie, happy: !versusBot };
  if (!versusBot) return { text: T.partyWin(winners[0].name), happy: true };
  const won = winners[0] === players[0];
  return { text: (won ? T.win : T.lose)(players[1].name), happy: won };
}
let resultText = '';
export function results({ title, happy, isRecord = false, rows = [], extra = '', share }) {
  S.stats.games += 1;
  save();
  const top = Math.max(0, ...rows.map((r) => r.value));
  resultText = `${share}\n${REPO}`;
  show('results', `
    <section class="center final">
      <div class="cup ${happy ? '' : 'dim'}">${icon(happy ? 'trophy' : 'medal')}</div>
      <h1>${esc(title)}</h1>
      ${isRecord ? `<p class="record">${icon('rocket-launch')}<span>${T.newBest}</span></p>` : ''}
      ${rows.length ? `<ol class="podium">${rows.map((r) => `<li style="--w:${top ? r.value / top : 0};--a:${r.color}"><span class="who">${esc(r.name)}</span><span class="line"><i></i></span><b>${r.value}</b></li>`).join('')}</ol>` : ''}
      ${extra}
      <div class="row">${spacebar('start', T.again)}</div>
      <div class="row"><button class="pill" data-act="setup">${icon('gear-six')}<span>${T.change}</span></button><button class="pill" data-act="copy">${icon('copy')}<span>${T.copy}</span></button><button class="pill" data-act="home">${icon('house')}<span>${T.allGames}</span></button></div>
    </section>${happy && !calm() ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 44 }, (_, i) =>
      `<i style="--x:${Math.random() * 100}vw;--d:${Math.random() * 1.4}s;--t:${2.4 + Math.random() * 2}s;--r:${Math.random() * 720 - 360}deg;--a:${COLORS[i % COLORS.length]}"></i>`).join('')}</div>` : ''}`);
  play(happy ? 'win' : 'lose');
}

export async function copyResult() {
  try { await navigator.clipboard.writeText(resultText); } catch {
    const area = Object.assign(document.createElement('textarea'), { value: resultText });   // the Mac app's private scheme has no clipboard API
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  toast(T.copied);
}
