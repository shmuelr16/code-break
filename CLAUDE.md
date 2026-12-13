# Code Break

Three games for programmers in one app: Hangman, Memory and Namespace (name, place, animal, thing). English and Hebrew. Hebrew name: הפסקת קוד.

## Commands

```bash
npm run serve            # local server, prints the address
npm test                 # rules and word lists of the three games
npm run shots            # plays every game in both languages, screenshots in build/shots
npm run shots -- --docs  # the README pictures
npm run icons            # logo to all the icon formats
npm run banner           # docs/banner.png (share image)
./mac/build.sh           # builds and installs the Mac app (NO_INSTALL=1 only builds)
```

`shots`, `icons` and `banner` need `npm install` and Google Chrome.

## Layout

- `web/`: the games. Plain ES modules, no build step, no dependencies. Both apps load this folder as it is.
  - `js/app.js`: home, setup, help, event handling, hooks for the apps.
  - `js/ui.js`: saved settings, screens, top bar, setup controls, results, music switch.
  - `js/<game>/game.js`: one game. It exports `setup`, `start`, `canStart`, `best`, `quit`, `actions`, `keydown` and `test`.
  - `js/<game>/` also holds the rules and the words. Rules have no interface code, so Node can test them.
  - `js/i18n.js`: all the texts. `js/art.js`: pictures of the games. `js/music.js`: the music.
- `mac/`: Swift + WKWebView window. `windows/`: C# + WebView2 window and the installer.
- `tools/`: tests, server, screenshots, icons, banner.

## Rules

- **Offline only.** No network request, CDN, remote font or analytics. `npm run shots` fails if there is one.
- **Both languages.** Every new text goes into `en` and `he`. Layout uses logical properties (`inset-inline-start`), so right-to-left works.
- **Original content.** Music, drawings and clues are made for this project. Do not add copyrighted sounds, characters or brand artwork.
- **Animations move things, they never hide them.** The system pauses animations in hidden windows, and an `opacity: 0` start leaves an empty screen.
- **Words.** Hangman: `word = clue`, and the clue must not contain the word. Memory: `[card, English, Hebrew]`. Namespace: comma-separated, `|` for other spellings. Run `npm test` after a change.
- **A new game** is a folder in `web/js/` plus an entry in `GAMES` (`app.js`), `LOOKS` and `ART` (`art.js`), `DEFAULTS` (`ui.js`), and `games` and `help` (`i18n.js`).
- Check visual changes with `npm run shots` and look at the pictures, desktop and phone, both languages.

## Release

1. Change the version in `package.json`, `mac/Info.plist`, `windows/CodeBreak/CodeBreak.csproj` and `windows/installer.iss`.
2. Update `.github/release-notes.md`.
3. Push to `main`, wait for a green build, then push a tag such as `v2.0.0`. GitHub Actions builds both apps, makes each one play all the games, and publishes the release.

Do not commit local paths, private email addresses or secrets. The repository is public.
