<p align="center"><img src="docs/banner.png" alt="Namespace: name, place, animal, thing, rebuilt for programmers" width="100%"></p>

<p align="center">
  <a href="https://github.com/shmuelr16/namespace-game/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/shmuelr16/namespace-game?color=FF7F2F&label=download"></a>
  <a href="https://github.com/shmuelr16/namespace-game/actions/workflows/build.yml"><img alt="Build" src="https://github.com/shmuelr16/namespace-game/actions/workflows/build.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-8F63FF"></a>
</p>

<p align="center"><b>English</b> | <a href="README.he.md">עברית</a></p>

# Namespace

The classic pen-and-paper word game (*Name, Place, Animal, Thing*, also known as Scattergories, or **ארץ עיר** in Hebrew), rebuilt for programmers.

You get one letter and a set of categories: a programming language, a terminal command, a file extension, a terrible variable name, an excuse for a bug. Fill in every box with something that starts with that letter before the clock runs out, or before the bot calls STOP.

- **Play the bot** (Intern, Senior or 10x dev), or **share the keyboard** with 2 to 6 players.
- **English and Hebrew**, each with its own categories and word bank, not a translation. The Hebrew version is fully right-to-left.
- **7,660 built-in answers** check your work and forgive small typos.
- **Original quiz music** while the clock runs. It speeds up for the last 10 seconds, and has its own off button.
- **Completely offline.** No account, no analytics, no network requests.
- **Native apps** for macOS and Windows, without Electron.

| | |
|---|---|
| ![Home screen](docs/screen-en-home.png) | ![A round in English](docs/screen-en-board.png) |
| ![Scoring a round](docs/screen-en-review.png) | ![A round in Hebrew](docs/screen-he-board.png) |

## Download

Get the files from the [latest release](https://github.com/shmuelr16/namespace-game/releases/latest).

| System | File | Notes |
|---|---|---|
| macOS 13 or later, Apple silicon and Intel | `Namespace-mac.dmg` | Open it and drag Namespace to Applications |
| Windows 10 and 11, 64-bit | `Namespace-Setup.exe` | Installs for your user only, no admin rights |
| Windows, no install | `Namespace-windows-x64.zip` | Unzip and run `Namespace.exe` |

### The first launch

The apps are not signed with a paid developer certificate, so the system warns you once.

- **macOS:** open the app once and close the warning. Then go to **System Settings > Privacy & Security**, scroll down and choose **Open Anyway**.
- **Windows:** in the SmartScreen window choose **More info**, then **Run anyway**.

If you would rather not trust a download, [build it yourself](#build-the-apps). It takes one command on a Mac.

On Windows the game uses the Microsoft Edge WebView2 Runtime, which is part of Windows 11 and of most Windows 10 PCs. If it is missing, the app tells you where to get it.

## How to play

1. **Choose a setup.** Opponent or players, number of rounds, categories per round, time limit, and which categories are in play.
2. **Get a letter.** Each round draws a letter, then categories that really have answers for it. You will not be asked for a tech legend with an impossible letter.
3. **Fill in the boxes.** One answer per category, and each must start with the letter. The game only tells you if the first letter is wrong. Whether the answer is right, you find out later.
4. **Call STOP.** When you stop, anything the bot has not answered yet does not count. The Senior and the 10x dev can also finish first. Then you have 10 seconds left.
5. **Score the round.** Review the answers, and accept or reject any of them.

### Scoring

| Answer | Points |
|---|---|
| Valid, and nobody else wrote it | 10 |
| Valid, but another player wrote the same thing | 5 |
| Empty, wrong letter, or rejected | 0 |

The word bank is large but not complete. If it does not know a good answer, press **Accept** on the score screen. Categories such as *Excuse for a bug* or *Lazy commit message* have no correct answer: everything that starts with the letter counts, unless the players reject it.

### The bots

| Bot | Style |
|---|---|
| Intern | Slow, leaves boxes empty, and sometimes makes things up |
| Senior | Solid and steady, and calls STOP when done |
| 10x dev | Fast, knows almost everything, and goes for rare words |

### Categories

**English:** programming language, library or framework, terminal command, tech company, computer science term, dev tool or service, file extension, acronym, keyword or built-in, tech legend, terrible variable name, excuse for a bug, lazy commit message, heard in a meeting, country, city, animal.

**Hebrew** has its own set of 17, including high-tech slang, hardware, apps and websites, something from the office kitchen, a line from the daily, and the classics: country, city, animal, plant.

### Keyboard

| Key | Action |
|---|---|
| `Space` | Start, continue, next round |
| `Enter` | Jump to the next empty box |
| `Ctrl` + `Enter` or `⌘` + `Enter` | STOP |
| `Esc` | Pause and resume (the board is hidden while paused) |

In the Mac app: `⌘N` new game, `⌘P` pause, `⌘L` switch language (on the home screen), `⌘U` sound effects, `⇧⌘U` music.

## Run it from source

The game is plain HTML, CSS and JavaScript modules. There is no build step and no runtime dependency. You need [Node.js](https://nodejs.org) 20 or later for the small local server and the tests.

```bash
git clone https://github.com/shmuelr16/namespace-game.git
cd namespace-game
npm run serve      # prints the local address to open
npm test           # the rules and the word banks
```

The screenshot and icon tools also need `npm install` and Google Chrome:

```bash
npm run shots      # plays full games in both languages, fails on errors
npm run icons      # logo to every icon format
npm run banner     # docs/banner.png
```

## Build the apps

**macOS**, with the Xcode command-line tools:

```bash
./mac/build.sh                 # builds and installs to /Applications
NO_INSTALL=1 ./mac/build.sh    # builds to build/Namespace.app only
./mac/package.sh               # makes build/Namespace-mac.dmg
```

**Windows**, with the .NET 8 SDK:

```powershell
dotnet publish windows/Namespace/Namespace.csproj -c Release -o out/Namespace
```

GitHub Actions does the same whenever the game or the apps change: it runs the tests, builds both apps, and makes each app play a round in both languages before its files are kept. A tag such as `v1.0.0` also publishes a release.

## How it is built

```
web/                  the whole game, shared by both apps
  js/engine.js        rules: letters, matching, typos, bots, scoring (no interface code)
  js/words.en.js      English word bank
  js/words.he.js      Hebrew word bank
  js/categories.js    category names, icons and colours
  js/i18n.js          interface texts
  js/app.js           screens and game flow
  js/music.js         background music, composed for the game and played live
  js/sound.js         sound effects
mac/                  Swift + WKWebView shell, build and dmg scripts
windows/              C# + WebView2 shell, Inno Setup installer
tools/                tests, local server, screenshots, icons, banner
```

Both apps are thin native windows around the same `web/` folder. They serve it from a private address inside the app, so nothing goes through the network. Settings and best scores stay on your computer.

## Add words

Found a missing answer? Pull requests are welcome.

1. Open `web/js/words.en.js` or `web/js/words.he.js` and find the category.
2. Add the answer to the comma-separated list. Use `|` for other spellings of the same thing, for example `PostgreSQL|Postgres`.
3. Run `npm test`. It catches duplicates and letters without enough answers.

## License

[MIT](LICENSE). The fonts (Rubik and JetBrains Mono, SIL Open Font License) and the icons (Phosphor, MIT) keep their own licenses, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Product and company names in the word banks belong to their owners. They are there only as answers in a word game.
