// Memory: decks of pairs. [card, English partner, Hebrew partner]; a missing Hebrew partner means the English text is used.
// The deck "twins" is the classic game: both cards show the same icon.
export const DECKS = [
  { id: 'twins', icon: 'copy', colors: ['#FFE15A', '#FFB020'], en: 'Identical icons', he: 'אייקונים זהים', twins: ['bug', 'coffee', 'code', 'rocket-launch', 'package', 'terminal-window', 'crown', 'skull', 'git-commit', 'robot', 'desktop', 'keyboard', 'lightbulb', 'wrench', 'trophy', 'paw-print', 'device-mobile', 'megaphone', 'flower', 'tree-structure'] },
  { id: 'http', icon: 'prohibit', colors: ['#FF9E9E', '#FF5C6C'], en: 'HTTP status codes', he: 'קודי תגובה', pairs: [
    ['200', 'OK', 'הכול תקין'], ['201', 'Created', 'נוצר'], ['301', 'Moved permanently', 'עבר לתמיד'], ['304', 'Not modified', 'לא השתנה'], ['400', 'Bad request', 'בקשה לא תקינה'],
    ['401', 'Who are you?', 'מי אתם בכלל?'], ['403', 'Forbidden', 'אסור להיכנס'], ['404', 'Not found', 'לא נמצא'], ['418', "I'm a teapot", 'אני קומקום'], ['429', 'Too many requests', 'יותר מדי בקשות'],
    ['500', 'Server error', 'השרת נפל'], ['503', 'Service unavailable', 'השירות לא זמין']] },
  { id: 'git', icon: 'git-commit', colors: ['#FFD08A', '#FF9838'], en: 'Git commands', he: 'פקודות Git', pairs: [
    ['git init', 'Start a repository', 'פתיחת מאגר חדש'], ['git clone', 'Copy a remote repository', 'שכפול מאגר'], ['git add', 'Stage changes', 'הכנה לקומיט'], ['git commit', 'Save a snapshot', 'שמירת נקודה בהיסטוריה'],
    ['git push', 'Upload commits', 'העלאה לשרת'], ['git pull', 'Download and merge', 'הורדה ומיזוג'], ['git stash', 'Set changes aside', 'שינויים בצד, לאחר כך'], ['git log', 'Show the history', 'הצגת ההיסטוריה'],
    ['git blame', 'Who wrote this line?', 'מי כתב את השורה?'], ['git bisect', 'Hunt the bad commit', 'מי הקומיט ששבר?'], ['git diff', 'What changed?', 'מה השתנה?'], ['git revert', 'Undo with a new commit', 'ביטול בקומיט חדש']] },
  { id: 'shell', icon: 'terminal-window', colors: ['#A8FF78', '#34D977'], en: 'Terminal commands', he: 'פקודות טרמינל', pairs: [
    ['ls', 'List files', 'רשימת קבצים'], ['cd', 'Change folder', 'מעבר תיקייה'], ['rm', 'Delete', 'מחיקה'], ['cp', 'Copy', 'העתקה'], ['mv', 'Move or rename', 'העברה או שינוי שם'], ['cat', 'Print a file', 'הצגת תוכן קובץ'],
    ['grep', 'Search in text', 'חיפוש בטקסט'], ['chmod', 'Change permissions', 'שינוי הרשאות'], ['sudo', 'Run as administrator', 'הרצה כמנהל'], ['kill', 'End a process', 'סיום תהליך'], ['ping', 'Is it alive?', 'השרת חי?'], ['pwd', 'Where am I?', 'איפה אני?']] },
  { id: 'symbols', icon: 'brackets-curly', colors: ['#B8D4FF', '#6A9BFF'], en: 'Symbols', he: 'סימנים', pairs: [
    ['&&', 'and', 'וגם'], ['||', 'or', 'או'], ['!', 'not', 'לא'], ['==', 'equals', 'שווה'], ['!=', 'not equal', 'שונה'], ['%', 'remainder', 'שארית'], ['++', 'add one', 'עוד אחד'], ['=>', 'arrow function', 'פונקציית חץ'],
    ['//', 'comment', 'הערה'], ['[ ]', 'array', 'מערך'], ['{ }', 'block', 'בלוק'], ['?:', 'short if', 'תנאי מקוצר'], ['**', 'power', 'חזקה'], [';', 'end of line', 'סוף שורה']] },
  { id: 'ext', icon: 'file-code', colors: ['#86FADB', '#17CBA8'], en: 'File extensions', he: 'סיומות קבצים', pairs: [
    ['.py', 'Python'], ['.js', 'JavaScript'], ['.ts', 'TypeScript'], ['.rs', 'Rust'], ['.rb', 'Ruby'], ['.cs', 'C#'], ['.kt', 'Kotlin'], ['.go', 'Go'], ['.sh', 'Shell script', 'סקריפט מעטפת'], ['.md', 'Markdown'],
    ['.css', 'Stylesheet', 'גיליון עיצוב'], ['.sql', 'Database query', 'שאילתה'], ['.ipynb', 'Jupyter notebook', 'מחברת Jupyter'], ['.svg', 'Vector image', 'תמונה וקטורית']] },
  { id: 'acronym', icon: 'text-aa', colors: ['#FFB3E0', '#FF64B4'], en: 'Acronyms', he: 'ראשי תיבות', pairs: [
    ['API', 'Application Programming Interface'], ['CPU', 'Central Processing Unit'], ['RAM', 'Random Access Memory'], ['URL', 'Uniform Resource Locator'], ['SQL', 'Structured Query Language'], ['CSS', 'Cascading Style Sheets'],
    ['IDE', 'Integrated Development Environment'], ['DNS', 'Domain Name System'], ['SSH', 'Secure Shell'], ['OOP', 'Object Oriented Programming'], ['DRY', "Don't Repeat Yourself"], ['MVP', 'Minimum Viable Product']] },
  { id: 'ports', icon: 'tree-structure', colors: ['#D3BBFF', '#9B78FF'], en: 'Ports', he: 'פורטים', pairs: [
    [':22', 'SSH'], [':25', 'SMTP'], [':53', 'DNS'], [':80', 'HTTP'], [':443', 'HTTPS'], [':3306', 'MySQL'], [':5432', 'PostgreSQL'], [':6379', 'Redis'], [':27017', 'MongoDB'], [':3389', 'Remote Desktop']] },
  { id: 'makers', icon: 'crown', colors: ['#F3C8FF', '#D283FF'], en: 'Who made it?', he: 'מי יצר את זה?', pairs: [
    ['Linux', 'Linus Torvalds', 'לינוס טורבאלדס'], ['Python', 'Guido van Rossum', 'חידו ואן רוסום'], ['JavaScript', 'Brendan Eich', 'ברנדן אייך'], ['C', 'Dennis Ritchie', 'דניס ריצ׳י'], ['C++', 'Bjarne Stroustrup', 'ביארנה סטרוסטרופ'],
    ['Java', 'James Gosling', 'ג׳יימס גוסלינג'], ['Ruby', 'Yukihiro Matsumoto', 'יוקיהירו מצומוטו'], ['PHP', 'Rasmus Lerdorf', 'רסמוס לרדורף'], ['Perl', 'Larry Wall', 'לארי וול'], ['C#', 'Anders Hejlsberg', 'אנדרס היילסברג'], ['The Web', 'Tim Berners-Lee', 'טים ברנרס לי'], ['Swift', 'Chris Lattner', 'כריס לטנר']] },
  { id: 'bigo', icon: 'timer', colors: ['#9FF1FF', '#41C6EA'], en: 'Complexity', he: 'סיבוכיות', pairs: [
    ['O(1)', 'Read an array cell', 'גישה לתא במערך'], ['O(log n)', 'Binary search', 'חיפוש בינארי'], ['O(n)', 'Scan a list once', 'מעבר אחד על רשימה'], ['O(n log n)', 'Merge sort', 'מיון מיזוג'], ['O(n²)', 'Bubble sort', 'מיון בועות'], ['O(2ⁿ)', 'All the subsets', 'כל תתי הקבוצות'], ['O(n!)', 'All the orderings', 'כל הסידורים']] },
];
export const DEFAULT_DECKS = ['git', 'shell', 'symbols', 'http', 'ext'];
