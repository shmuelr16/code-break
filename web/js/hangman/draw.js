// The hangman drawing: a programmer hanging from a network cable. Ten parts, plus the happy ending.
const INK = '#170B26', SKIN = '#FFE3C2', HOOD = '#7A4DFF', JEANS = '#1F6FE0', CABLE = '#D4FF3A';
const line = (d, color, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const wood = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${INK}" stroke-width="4"/>`;

const FACES = {
  ok: '<circle cx="178" cy="98" r="3.4"/><circle cx="204" cy="98" r="3.4"/><path d="M183 113q8 6 16 0" fill="none" stroke="#170B26" stroke-width="4.5" stroke-linecap="round"/>',
  worried: '<circle cx="178" cy="96" r="3.4"/><circle cx="204" cy="96" r="3.4"/><ellipse cx="191" cy="114" rx="5" ry="6"/><path d="M222 76q8 10 0 14q-8-4 0-14z" fill="#41C6EA" stroke="#170B26" stroke-width="3"/>',
  lost: '<path d="M174 94l8 8m0-8l-8 8M200 94l8 8m0-8l-8 8M182 116h18" fill="none" stroke="#170B26" stroke-width="4.5" stroke-linecap="round"/>',
  won: '<path d="M173 99q5-7 10 0M199 99q5-7 10 0" fill="none" stroke="#170B26" stroke-width="4.5" stroke-linecap="round"/><path d="M180 108h22q-1 12-11 12t-11-12z"/>',
};
const head = (mood) => `${dot(191, 98, 31, SKIN)}<path d="M160 92q2-28 31-28q30 0 31 28q-10-12-24-12q-8 8-38 12z" fill="${INK}"/>
  <g fill="none" stroke="${INK}" stroke-width="4"><rect x="166" y="87" width="22" height="20" rx="7" fill="#fff" fill-opacity=".75"/><rect x="194" y="87" width="22" height="20" rx="7" fill="#fff" fill-opacity=".75"/><path d="M188 96h6"/></g>
  <g fill="${INK}">${FACES[mood]}</g>`;
const BODY = `<path d="M168 136q23-14 46 0l5 58q-28 10-56 0z" fill="${HOOD}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M184 156l-9 8 9 8M198 156l9 8-9 8" fill="none" stroke="#FFF6E6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

/** parts: names from rules.js PARTS. mood: ok, worried, lost or won. */
export function drawing(parts, mood = 'ok') {
  const has = (p) => parts.includes(p), won = mood === 'won';
  const limbs = {
    arm1: won ? line('M170 146L142 112', HOOD, 13) + dot(141, 108, 8, SKIN) : line('M170 146L144 184', HOOD, 13) + dot(142, 190, 8, SKIN),
    arm2: won ? line('M212 146L240 112', HOOD, 13) + dot(241, 108, 8, SKIN) : line('M212 146L238 184', HOOD, 13) + dot(240, 190, 8, SKIN),
    leg1: line('M180 198L174 244', JEANS, 14) + `<path d="M180 254h-22q0-12 14-13h8z" fill="#FF3567" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`,
    leg2: line('M202 198L208 244', JEANS, 14) + `<path d="M202 254h22q0-12-14-13h-8z" fill="#FF3567" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`,
  };
  const figure = won
    ? `<g transform="translate(0 46)">${limbs.leg1}${limbs.leg2}${BODY}${limbs.arm1}${limbs.arm2}${head('won')}</g>`
    : `<g class="swing">${['leg1', 'leg2'].filter(has).map((p) => limbs[p]).join('')}${has('body') ? BODY : ''}${['arm1', 'arm2'].filter(has).map((p) => limbs[p]).join('')}${has('head') ? head(mood) : ''}</g>`;
  const plug = (y) => `<path d="M181 ${y}h20v14h-20z" fill="#FFF6E6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  return `<svg class="drawing" viewBox="0 0 280 320" aria-hidden="true">
    ${has('base') || won ? wood('M22 306H252') : ''}${has('pole') || won ? wood('M56 306V22') : ''}${has('beam') || won ? wood('M56 22H206M56 74L106 22') : ''}
    ${has('cable') || won ? (won ? line('M191 26q10 12 0 22t4 16', CABLE, 5) + plug(62) : line('M191 26V56', CABLE, 5) + plug(52)) : ''}
    ${figure}</svg>`;
}
