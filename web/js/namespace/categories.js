// Category names, icons and colours per language. The answers live in words.en.js / words.he.js under the same ids.
// Every category has its own pair of colours; all of them are light enough for dark ink text (contrast 4.5:1 or more).
export const CATS = {
  en: [
    { id: 'lang', name: 'Programming language', icon: 'code', colors: ['#FFE15A', '#FFB01F'] },
    { id: 'lib', name: 'Library or framework', icon: 'package', colors: ['#6FE9FF', '#27A7FF'] },
    { id: 'cmd', name: 'Terminal command', icon: 'terminal-window', colors: ['#A8FF78', '#34D873'] },
    { id: 'company', name: 'Tech company', icon: 'buildings', colors: ['#FFB08A', '#FF6A45'] },
    { id: 'cs', name: 'Computer science term', icon: 'tree-structure', colors: ['#D3BBFF', '#9E7BFF'] },
    { id: 'tool', name: 'Dev tool or service', icon: 'wrench', colors: ['#FFCF8F', '#FF9636'] },
    { id: 'ext', name: 'File extension', icon: 'file-code', colors: ['#86FADB', '#17CFAB'] },
    { id: 'acronym', name: 'Acronym', icon: 'text-aa', colors: ['#FFB3E0', '#FF66B2'] },
    { id: 'keyword', name: 'Keyword or built-in', icon: 'brackets-curly', colors: ['#B8D4FF', '#6A9BFF'] },
    { id: 'person', name: 'Tech legend', icon: 'crown', colors: ['#F3C9FF', '#D583FF'] },
    { id: 'badvar', name: 'Terrible variable name', icon: 'skull', colors: ['#FF9E9E', '#FF5C6C'] },
    { id: 'excuse', name: 'Excuse for a bug', icon: 'bug', colors: ['#E4FF7A', '#B4E61E'] },
    { id: 'commit', name: 'Lazy commit message', icon: 'git-commit', colors: ['#FFC7B8', '#FF8A73'] },
    { id: 'meeting', name: 'Heard in a meeting', icon: 'chats-circle', colors: ['#9FF0FF', '#3FC4E8'] },
    { id: 'country', name: 'Country', icon: 'flag', colors: ['#B6F5C0', '#5CD08A'] },
    { id: 'city', name: 'City', icon: 'city', colors: ['#C9CCFF', '#8F97FF'] },
    { id: 'animal', name: 'Animal', icon: 'paw-print', colors: ['#FFD9A8', '#F2A65A'] },
  ],
  he: [
    { id: 'lang', name: 'שפת תכנות', icon: 'code', colors: ['#FFE15A', '#FFB01F'] },
    { id: 'tech', name: 'כלי, ספרייה או פריימוורק', icon: 'package', colors: ['#6FE9FF', '#27A7FF'] },
    { id: 'concept', name: 'מושג בתכנות', icon: 'tree-structure', colors: ['#D3BBFF', '#9E7BFF'] },
    { id: 'company', name: 'חברת הייטק', icon: 'buildings', colors: ['#FFB08A', '#FF6A45'] },
    { id: 'slang', name: 'סלנג הייטק', icon: 'megaphone', colors: ['#FFB3E0', '#FF66B2'] },
    { id: 'gear', name: 'חומרה או ציוד', icon: 'desktop', colors: ['#B8D4FF', '#6A9BFF'] },
    { id: 'app', name: 'אפליקציה או אתר', icon: 'device-mobile', colors: ['#86FADB', '#17CFAB'] },
    { id: 'kitchen', name: 'משהו מהמטבחון', icon: 'coffee', colors: ['#FFCF8F', '#FF9636'] },
    { id: 'job', name: 'מקצוע', icon: 'briefcase', colors: ['#F3C9FF', '#D583FF'] },
    { id: 'badvar', name: 'שם משתנה נורא', icon: 'skull', colors: ['#FF9E9E', '#FF5C6C'] },
    { id: 'excuse', name: 'תירוץ לבאג', icon: 'bug', colors: ['#E4FF7A', '#B4E61E'] },
    { id: 'commit', name: 'הודעת קומיט עצלנית', icon: 'git-commit', colors: ['#FFC7B8', '#FF8A73'] },
    { id: 'meeting', name: 'משפט מהדיילי', icon: 'chats-circle', colors: ['#9FF0FF', '#3FC4E8'] },
    { id: 'country', name: 'ארץ', icon: 'flag', colors: ['#B6F5C0', '#5CD08A'] },
    { id: 'city', name: 'עיר', icon: 'city', colors: ['#C9CCFF', '#8F97FF'] },
    { id: 'animal', name: 'חי', icon: 'paw-print', colors: ['#FFD9A8', '#F2A65A'] },
    { id: 'plant', name: 'צומח', icon: 'flower', colors: ['#A8FF78', '#34D873'] },
  ],
};

/* What is switched on the first time the game runs. */
export const DEFAULT_DECK = {
  en: ['lang', 'lib', 'cmd', 'company', 'cs', 'tool', 'ext', 'acronym', 'keyword', 'person', 'badvar', 'excuse', 'commit', 'meeting'],
  he: ['lang', 'tech', 'concept', 'company', 'slang', 'gear', 'app', 'kitchen', 'job', 'badvar', 'excuse', 'commit', 'meeting', 'country', 'city'],
};
