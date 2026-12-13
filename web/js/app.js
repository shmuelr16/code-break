// The shell: home screen, setup screen, help, and the keyboard and mouse events that are passed on to the game in play.
// Each game lives in its own folder and exports the same few functions: setup, start, canStart, best, quit, actions, keydown.
import hangman from './hangman/game.js';
import memory from './memory/game.js';
import namespace, { wordCount } from './namespace/game.js';
import { ART, LOOKS } from './art.js';
import { icon } from './icons.js';
import { play, setSound } from './sound.js';
import { $, $$, COLORS, REPO, S, T, WARM, applyLang, copyResult, flags, inGame, key, renderBar, save, screen, show, spacebar, toggleMusic } from './ui.js';

const GAMES = { hangman, memory, namespace };
const game = () => GAMES[S.game];
const look = (id) => `--a:${LOOKS[id][0]};--b:${LOOKS[id][1]}`;

/* ---------- home and setup ---------- */
function quitGame() { for (const g of Object.values(GAMES)) g.quit(); }

function home(intro = false) {
  quitGame();
  const best = { hangman: T.bestHangman, memory: T.bestMemory, namespace: T.bestNamespace };
  show('home', `
    <section class="hero ${intro ? 'intro' : ''}">
      <h1 aria-label="${T.title}">${T.heroKeys.map((k, i) => (k ? key(k, 'cap', `aria-hidden="true" data-cap="${k.toLowerCase()}" style="--k:${COLORS[i % COLORS.length]};--i:${i}"`) : '<i></i>')).join('')}</h1>
      <p>${T.tagline}</p>
    </section>
    <section class="games">${Object.keys(GAMES).map((id, i) => `<button class="game" data-act="open" data-v="${id}" style="${look(id)}">
      <span class="art" aria-hidden="true">${ART[id](S.lang === 'he' ? 'א' : 'A')}</span>
      <span class="about"><b>${T.games[id].name}</b><span>${T.games[id].line}</span>${GAMES[id].best() ? `<em>${icon('trophy')}${best[id](GAMES[id].best())}</em>` : ''}</span>
      ${key(String(i + 1), 'num', 'aria-hidden="true"')}</button>`).join('')}
    </section>`);
}

function setup() {
  quitGame();
  show('setup', `
    <section class="title" style="${look(S.game)}">
      <button class="round-btn" data-act="home" aria-label="${T.back}" title="${T.back}">${icon(T.dir === 'rtl' ? 'arrow-right' : 'arrow-left')}</button>
      <div><h1>${T.games[S.game].name}</h1><p>${T.games[S.game].line}</p></div>
    </section>
    <section class="panel">${game().setup()}</section>
    ${spacebar('start', T.start, game().canStart() ? '' : 'disabled')}`);
}

function openHelp() {
  if (inGame()) game().pauseIfRunning?.();
  const ids = screen === 'home' ? Object.keys(GAMES) : [S.game], d = $('#help');
  d.innerHTML = `<div class="help-head"><h2>${T.howTo}</h2><button class="round-btn" data-act="close-help" aria-label="${T.close}">${icon('x')}</button></div>
    ${ids.map((id) => `<h3 class="which" style="${look(id)}">${T.games[id].name}</h3><ol>${T.help[id].map(([h, p]) => `<li><h4>${h}</h4><p>${p}</p></li>`).join('')}</ol>`).join('')}
    <a class="pill" href="${REPO}" target="_blank" rel="noopener">${icon('github-logo')}<span>${T.source}</span></a>`;
  if (!d.open) d.showModal();
}

function setLang(lang) {
  if (inGame()) return;
  applyLang(lang);
  if (screen === 'setup') setup(); else home(true);
}

/* ---------- actions ---------- */
const changed = () => { save(); play('key'); setup(); };
const ACTIONS = {
  lang: setLang, home: () => home(), setup, help: openHelp, music: toggleMusic, copy: copyResult,
  'close-help': () => $('#help').close(),
  sound: () => { S.sound = !S.sound; setSound(S.sound); save(); play('good'); renderBar(); },
  open: (v) => { S.game = v; save(); play('land'); setup(); },
  start: () => { if (game().canStart()) game().start(); },
  set: (v, el) => { const [g, k] = el.dataset.k.split('.'); S[g][k] = v !== '' && !Number.isNaN(+v) ? +v : v; changed(); },
  add: () => { S.names.push(''); changed(); $$('[data-name]').at(-1).focus(); },
  drop: (v) => { S.names.splice(+v, 1); changed(); },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const { act, v, k } = el.dataset, mouse = e.detail > 0, special = game().setupActions?.[act];
  if (special) { special(v); changed(); } else (ACTIONS[act] || game().actions[act])?.(v, el, mouse);
  /* setup is redrawn after every choice: keyboard users keep their place, mouse users keep Space = start */
  if (WARM.includes(screen) && !['add', 'help', 'open'].includes(act)) {
    const again = $$(`[data-act="${act}"]`).find((b) => b.dataset.v === v && b.dataset.k === k);
    if (!mouse && again) again.focus(); else document.activeElement?.blur?.();
  }
});
document.addEventListener('submit', (e) => e.preventDefault());
document.addEventListener('input', (e) => {
  if (e.target.dataset.name) { S.names[+e.target.dataset.name] = e.target.value; save(); } else game().input?.(e.target);
});
$('#help').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

document.addEventListener('keydown', (e) => {
  if ($('#help').open || e.isComposing) return;
  const typing = e.target.matches?.('input');
  if (inGame() && game().keydown(e)) return;
  if (e.key === ' ' && !typing && !e.repeat && !e.target.closest?.('button, a')) {
    const go = $$('[data-space]').find((b) => b.offsetParent && !b.disabled);
    if (go) { e.preventDefault(); go.click(); }
    return;
  }
  if (screen === 'setup' && e.key === 'Escape') return home();
  if (screen !== 'home' || typing || e.key.length !== 1 || e.metaKey || e.ctrlKey) return;
  const id = Object.keys(GAMES)[+e.key - 1];
  if (id) return ACTIONS.open(id);
  const caps = $$(`[data-cap="${CSS.escape(e.key.toLowerCase())}"]`), cap = caps.find((c) => !c.classList.contains('down')) || caps[0];   // the title is a keyboard: type on it
  if (cap) { cap.classList.add('down'); play('key'); setTimeout(() => cap.classList.remove('down'), 160); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && !flags.testing && inGame()) game().onHidden?.(); });

/* ---------- hooks for the Mac / Windows apps and the test tools ---------- */
window.codeBreakMenu = (action) => {
  if (action === 'lang') setLang(S.lang === 'en' ? 'he' : 'en');
  else if (action === 'pause') { if (screen === 'board') game().actions.pause(); } else if (['home', 'help', 'sound', 'music'].includes(action)) ACTIONS[action]();
};

/** Plays all the games in both languages through the interface. Returns JSON. */
window.codeBreakSelfTest = async () => {
  const t0 = performance.now(), keep = structuredClone(S), out = { ok: false, played: [] };
  const until = async (test, what) => { for (let i = 0; i < 100; i++) { if (test()) return; await new Promise((r) => setTimeout(r, 50)); } throw new Error(`timeout: ${what}`); };
  flags.testing = true;
  try {
    const fonts = await Promise.all([['900 20px Rubik', 'A'], ['900 20px Rubik', 'א'], ['700 20px "JetBrains Mono"', 'A']].map(([f, text]) => document.fonts.load(f, text)));
    out.fonts = fonts.every((f) => f.length > 0);
    Object.assign(S, { sound: false, music: false });
    setSound(false);
    for (const lang of ['en', 'he']) for (const id of Object.keys(GAMES)) {
      home();
      setLang(lang);
      if (document.documentElement.dir !== T.dir) throw new Error('wrong direction');
      $(`[data-act="open"][data-v="${id}"]`).click();
      await GAMES[id].test({ until });
      out.played.push(`${lang}:${id}`);
    }
    out.words = wordCount;
    let stored = true;
    try { localStorage.setItem('code-break-test', '1'); stored = localStorage.getItem('code-break-test') === '1'; localStorage.removeItem('code-break-test'); } catch { stored = false; }
    out.storage = stored;
    out.ok = out.fonts && stored && out.played.length === 6;
    if (!out.ok) out.error = `fonts=${out.fonts} storage=${stored}`;
  } catch (e) { out.error = String(e.message || e); }
  Object.assign(S, keep);
  flags.testing = false;
  setSound(S.sound);
  home();
  setLang(S.lang);
  out.ms = Math.round(performance.now() - t0);
  return JSON.stringify(out);
};
window.codeBreakPeek = () => game().peek?.();

setLang(S.lang);
window.codeBreakReady = true;
