// The pictures of the three games: used on the home screen and on the share image (docs/banner.html).
import { drawing } from './hangman/draw.js';
import { PARTS } from './hangman/rules.js';
import { icon } from './icons.js';

export const LOOKS = { hangman: ['#FFD23E', '#FF9838'], memory: ['#6FE9FF', '#27A5FF'], namespace: ['#A8FF78', '#2FD673'] };
const card = (ic, a, b) => `<i class="face" style="--a:${a};--b:${b}">${icon(ic)}</i>`;
const bug = card('bug', '#FFB3E0', '#FF64B4');

/** Each one gets the first letter of the alphabet in the current language. */
export const ART = {
  hangman: () => drawing(PARTS, 'worried'),
  memory: () => `<div class="art-cards"><i></i>${bug}<i></i>${bug}<i></i>${card('coffee', '#FFE15A', '#FFB020')}</div>`,
  namespace: (letter) => `<div class="art-letter"><span class="key big"><b>${letter}</b></span><div>${[['code', '#FFE15A'], ['terminal-window', '#FFB3E0'], ['bug', '#D3BBFF']].map(([ic, c]) => `<p><i style="--a:${c}">${icon(ic)}</i><b></b></p>`).join('')}</div></div>`,
};
