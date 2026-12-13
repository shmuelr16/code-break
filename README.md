<p align="center"><img src="docs/banner.png" alt="Code Break: hangman, memory and Namespace, three games for programmers" width="100%"></p>

<p align="center">
  <a href="https://github.com/shmuelr16/code-break/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/shmuelr16/code-break?color=FF7F2F&label=download"></a>
  <a href="https://github.com/shmuelr16/code-break/actions/workflows/build.yml"><img alt="Build" src="https://github.com/shmuelr16/code-break/actions/workflows/build.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-8F63FF"></a>
</p>

<p align="center"><b>English</b> | <a href="README.he.md">עברית</a></p>

# Code Break

Three classic games, remade for programmers on a break. One app for macOS and Windows, in English and Hebrew (**הפסקת קוד**).

| Game | What you do | Who plays |
|---|---|---|
| **Hangman** (איש תלוי) | Guess the programming word, letter by letter, before the drawing is done | Alone, or 2 to 6 players who pick words for each other |
| **Memory** (משחק הזיכרון) | Match the cards: `404` with *Not found*, `git push` with *Upload commits* | Alone, against a bot, or 2 to 6 players |
| **Namespace** (ארץ עיר) | Name, place, animal, thing: one letter, a ticking clock, and categories such as *terminal command* and *excuse for a bug* | Against a bot, or 2 to 6 players |

- **English and Hebrew.** Each language has its own words and clues, and the Hebrew version is fully right-to-left.
- **Original music**, composed for the game, with its own off button.
- **Completely offline.** No account, no analytics, no network requests.
- **Native apps** for macOS and Windows, without Electron.

| | |
|---|---|
| ![Home screen with the three games](docs/screen-en-home.png) | ![Hangman](docs/screen-hangman-play.png) |
| ![Memory](docs/screen-memory-play.png) | ![Namespace](docs/screen-namespace-board.png) |
| ![Hangman in Hebrew](docs/screen-hangman-he-play.png) | ![Namespace in Hebrew](docs/screen-namespace-he-board.png) |

## Download

Get the files from the [latest release](https://github.com/shmuelr16/code-break/releases/latest).

| System | File | Notes |
|---|---|---|
| macOS 13 or later, Apple silicon and Intel | `CodeBreak-mac.dmg` | Open it and drag Code Break to Applications |
| Windows 10 and 11, 64-bit | `CodeBreak-Setup.exe` | Installs for your user only, no admin rights |
| Windows, no install | `CodeBreak-windows-x64.zip` | Unzip and run `CodeBreak.exe` |

### The first launch

The apps are not signed with a paid developer certificate, so the system warns you once.

- **macOS:** open the app once and close the warning. Then go to **System Settings > Privacy & Security**, scroll down and choose **Open Anyway**.
- **Windows:** in the SmartScreen window choose **More info**, then **Run anyway**.

If you would rather not trust a download, [build it yourself](#build-the-apps). It takes one command on a Mac.

On Windows the app uses the Microsoft Edge WebView2 Runtime, which is part of Windows 11 and of most Windows 10 PCs. If it is missing, the app tells you where to get it.

If you have the old Namespace app (version 1), you can delete it. Code Break installs next to it and starts with fresh settings.

## How to play

Choose a game on the home screen, choose the settings, and press `Space`.

### Hangman

<p align="center"><img src="docs/screen-hangman-saved.png" alt="A solved word in Hangman: the programmer is saved" width="80%"></p>

Guess one letter at a time, on your keyboard or with the keys on the screen. Every wrong letter adds a part to the drawing. When the drawing is complete, the process hangs and you lose.

- **The clue.** Every word has one. On Easy it is open from the start. On Normal and Hard, opening it costs one mistake.
- **Alone.** Solve word after word, and try to beat your longest run. There are 140 English words and 122 Hebrew words.
- **With friends.** Each player in turn types a secret word, with a clue if they like, and the others guess. If the word is solved, every guesser gets a point. If not, the player who picked it gets the point.

| Level | Mistakes allowed | Clue |
|---|---|---|
| Easy | 10 | Open |
| Normal | 7 | Costs one mistake |
| Hard | 5 | Costs one mistake |

The Hebrew keys work even when your keyboard is set to English, and the other way round.

### Memory

<p align="center"><img src="docs/screen-memory-party-play.png" alt="Memory with three players and 15 pairs" width="80%"></p>

Turn over two cards. If they belong together, they stay open and you play again. If not, they turn back.

- **The pairs have a meaning.** A code goes with what it means: `.py` with *Python*, `chmod` with *Change permissions*. The colour shows which deck a card is from.
- **Ten decks:** HTTP status codes, Git commands, terminal commands, symbols, file extensions, acronyms, ports, who made it, complexity, and identical icons. For the classic game, leave only *Identical icons* on.
- **Boards** of 6, 10 or 15 pairs.
- **The bot** sees only the cards that were turned over on the table. The Intern forgets almost everything. The 10x dev almost never forgets.

### Namespace

<p align="center"><img src="docs/screen-namespace-review.png" alt="Scoring a round of Namespace against the 10x dev" width="80%"></p>

1. **Choose a setup.** Opponent or players, number of rounds, categories per round, time limit, and which categories are in play.
2. **Get a letter.** Each round draws a letter, then categories that really have answers for it. You will not be asked for a tech legend with an impossible letter.
3. **Fill in the boxes.** One answer per category, and each must start with the letter. The game only tells you if the first letter is wrong. Whether the answer is right, you find out later.
4. **Call STOP.** When you stop, anything the bot has not answered yet does not count. The Senior and the 10x dev can also finish first. Then you have 10 seconds left.
5. **Score the round.** Review the answers, and accept or reject any of them.

| Answer | Points |
|---|---|
| Valid, and nobody else wrote it | 10 |
| Valid, but another player wrote the same thing | 5 |
| Empty, wrong letter, or rejected | 0 |

The word bank is large but not complete. If it does not know a good answer, press **Accept** on the score screen. Categories such as *Excuse for a bug* or *Lazy commit message* have no correct answer: everything that starts with the letter counts, unless the players reject it.

| Bot | Style |
|---|---|
| Intern | Slow, leaves boxes empty, and sometimes makes things up |
| Senior | Solid and steady, and calls STOP when done |
| 10x dev | Fast, knows almost everything, and goes for rare words |

**English:** programming language, library or framework, terminal command, tech company, computer science term, dev tool or service, file extension, acronym, keyword or built-in, tech legend, terrible variable name, excuse for a bug, lazy commit message, heard in a meeting, country, city, animal.

**Hebrew** has its own set of 17, including high-tech slang, hardware, apps and websites, something from the office kitchen, a line from the daily, and the classics: country, city, animal, plant.

### Keyboard

| Key | Where | Action |
|---|---|---|
| `1` `2` `3` | Home | Open a game |
| `Space` | Everywhere | Start, continue, next round |
| `Esc` | Setup | Back to the home screen |
| Letters | Hangman | Guess a letter |
| Arrows, `Enter` | Memory | Move between the cards, turn one over |
| `Enter` | Namespace | Jump to the next empty box |
| `Ctrl` + `Enter` or `⌘` + `Enter` | Namespace | STOP |
| `Esc` | Namespace | Pause and resume (the board is hidden while paused) |

In the Mac app: `⌘N` all games, `⌘P` pause, `⌘L` switch language (on the home and setup screens), `⌘U` sound effects, `⇧⌘U` music.

## Run it from source

The games are plain HTML, CSS and JavaScript modules. There is no build step and no runtime dependency. You need [Node.js](https://nodejs.org) 20 or later for the small local server and the tests.

```bash
git clone https://github.com/shmuelr16/code-break.git
cd code-break
npm run serve      # prints the local address to open
npm test           # the rules and the words of the three games
```

The screenshot and icon tools also need `npm install` and Google Chrome:

```bash
npm run shots      # plays all the games in both languages, fails on errors
npm run icons      # logo to every icon format
npm run banner     # docs/banner.png
```

## Build the apps

**macOS**, with the Xcode command-line tools:

```bash
./mac/build.sh                 # builds and installs to /Applications
NO_INSTALL=1 ./mac/build.sh    # builds to build/Code Break.app only
./mac/package.sh               # makes build/CodeBreak-mac.dmg
```

**Windows**, with the .NET 8 SDK:

```powershell
dotnet publish windows/CodeBreak/CodeBreak.csproj -c Release -o out/CodeBreak
```

GitHub Actions does the same whenever the games or the apps change: it runs the tests, builds both apps, and makes each app play the three games in both languages before its files are kept. A tag such as `v2.0.0` also publishes a release.

## How it is built

```
web/                  the games, shared by both apps
  js/app.js           home, setup, help, keyboard and mouse
  js/ui.js            parts that all the games use: settings, top bar, results
  js/i18n.js          interface texts in both languages
  js/art.js           pictures of the games
  js/music.js         background music, played live
  js/sound.js         sound effects
  js/hangman/         rules, drawing, English and Hebrew words, the game
  js/memory/          rules, the bot's memory, card decks, the game
  js/namespace/       rules, bots, scoring, categories, word banks, the game
mac/                  Swift + WKWebView shell, build and dmg scripts
windows/              C# + WebView2 shell, Inno Setup installer
tools/                tests, local server, screenshots, icons, banner
```

Both apps are thin native windows around the same `web/` folder. They serve it from a private address inside the app, so nothing goes through the network. Settings and best scores stay on your computer.

## Add words

Pull requests are welcome. Run `npm test` after a change. It finds duplicates, clues that give the word away, and letters without enough answers.

| Game | File | Format |
|---|---|---|
| Hangman | `web/js/hangman/words.en.js`, `words.he.js` | `word = clue`, one on each line |
| Memory | `web/js/memory/pairs.js` | `['404', 'Not found', 'לא נמצא']` |
| Namespace | `web/js/namespace/words.en.js`, `words.he.js` | Comma-separated. Use `\|` for other spellings: `PostgreSQL\|Postgres` |

## License

[MIT](LICENSE). The fonts (Rubik and JetBrains Mono, SIL Open Font License) and the icons (Phosphor, MIT) keep their own licenses, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Product and company names in the word lists belong to their owners. They are there only as words in a game.
