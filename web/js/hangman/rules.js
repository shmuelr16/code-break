// Hangman rules: which letters can be guessed, what the player sees, how many mistakes are allowed. No interface code.
export const LETTERS = { en: [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], he: [...'אבגדהוזחטיכלמנסעפצקרשת'] };
export const ROWS = {
  en: ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((r) => [...r]),
  he: ['קראטופ', 'שדגכעיחל', 'זסבהנמצת'].map((r) => [...r]),
};
const FINALS = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
const EN_CODES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const HE_CODES = { KeyE: 'ק', KeyR: 'ר', KeyT: 'א', KeyY: 'ט', KeyU: 'ו', KeyI: 'ן', KeyO: 'ם', KeyP: 'פ', KeyA: 'ש', KeyS: 'ד', KeyD: 'ג', KeyF: 'כ', KeyG: 'ע', KeyH: 'י', KeyJ: 'ח', KeyK: 'ל', KeyL: 'ך', Semicolon: 'ף', KeyZ: 'ז', KeyX: 'ס', KeyC: 'ב', KeyV: 'ה', KeyB: 'נ', KeyN: 'מ', KeyM: 'צ', Comma: 'ת', Period: 'ץ' };

/** The guessable letter of a character, or '' for spaces, digits and signs. ם is guessed as מ. */
export function letterOf(char, lang) {
  const c = lang === 'he' ? FINALS[char] || char : char.toUpperCase();
  return LETTERS[lang].includes(c) ? c : '';
}

/** The letter of a key press. Works also when the computer is set to the other language. */
export function letterOfKey(key, code, lang) {
  if (key.length === 1 && letterOf(key, lang)) return letterOf(key, lang);
  if (lang === 'he') return HE_CODES[code] ? letterOf(HE_CODES[code], 'he') : '';
  return /^Key[A-Z]$/.test(code || '') && EN_CODES.includes(code[3]) ? code[3] : '';
}

export const lettersIn = (word, lang) => new Set([...word].map((c) => letterOf(c, lang)).filter(Boolean));
export const isSolved = (word, guessed, lang) => [...lettersIn(word, lang)].every((l) => guessed.has(l));

export function parseWords(text) {
  return text.trim().split('\n').map((line) => {
    const at = line.indexOf(' = ');
    return { word: line.slice(0, at).trim(), clue: line.slice(at + 3).trim() };
  });
}

/** A word typed by a player: 3 to 24 characters, at least 3 different letters, and only letters of this language. */
export function secretProblem(word, lang) {
  const w = word.trim();
  if ([...w].some((c) => /\p{L}/u.test(c) && !letterOf(c, lang))) return 'language';
  if (w.length < 3 || w.length > 24 || lettersIn(w, lang).size < 3) return 'length';
  return '';
}

/** The drawing has ten parts. Harder levels start with more of it already drawn. */
export const PARTS = ['base', 'pole', 'beam', 'cable', 'head', 'body', 'arm1', 'arm2', 'leg1', 'leg2'];
export const LIVES = { easy: 10, normal: 7, hard: 5 };
export const partsShown = (level, misses) => PARTS.slice(0, PARTS.length - LIVES[level] + misses);
