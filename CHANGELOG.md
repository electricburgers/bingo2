# Changelog

All notable changes to Bingo Caller. Newest first. Versions before 2.29 were back-ported from the git
history; commits that didn't carry a version bump are listed under the next version that shipped them,
each tagged with its short hash and date. Format loosely follows [Keep a Changelog](https://keepachangelog.com/).

## [2.53] — 2026-12-23

### Added
- **Scroll-away call banner.** When the big ball and its banter scroll off the top of the screen, a banner slides down showing the current ball (letter and number in its color), the call count and the banter (clamped to two lines). Tap it to jump back to the ball. It stays hidden until a ball has been called, updates live on each call or banter change, respects the top safe area, and sits above the mobile dock but below dialogs and drawers.

## [2.52] — 2026-12-22

### Security
- **Bad dates can no longer crash the app.** `fmtTime` returns blank for an invalid date, and imports replace invalid timestamps (`ts`, `ended`, `callTimes`) with the current time. Previously one hand-edited file could break rendering on every launch.
- **Stricter import validation**: a game holds at most 75 unique balls (no duplicates), and winner `callCount` is bounded to 0–75.
- **Saved state is shape-checked on load**: wrong-typed fields fall back to defaults, and called balls are filtered to unique 1–75.
- **Letter-color swatches** are built with DOM calls, and `rgbToHex` only returns strict `#rrggbb`, closing an attribute-injection path through tampered storage.
- **Find note** (`#findNote`) is built with `textContent` instead of `innerHTML`.
- **Night report** toolbar no longer relies on inline handlers/scripts, which the app's CSP can block in the report window. Print, Download and Close are wired from the app.

### Changed
- **Auto-call pauses when the app is backgrounded**, instead of drifting while timers are throttled.
- Banter shuffle uses `Set` lookups; history import sanitizes winners once instead of twice.
- Toasts are also announced to screen readers (new polite live region).
- Name inputs: autocomplete off, word capitalization, "done" return key, 60-character limit.
- Hover styles apply only on devices that can hover (no stuck hover on touch); board cells have a 30px minimum height on touch screens.

### Refactored
- Shared helpers: `winnerNames`, `letterVars`, `isoOrNow`/`isValidISO`, `cleanStr`, `autoMs`.
- 10 new tests (`tests/hardening.test.mjs`). Suite is now 500 tests.

## [2.51] — 2026-12-08

### Added
- **Press animation on every button** (subtle scale-down while pressed).
- **Menu motion**: confirm dialogs fade and grow in, expandable sections slide open, and the settings drawer slide is a touch quicker. All respect reduced-motion.

## [2.50] — 2026-12-08

### Added
- **Test audit + 60 new tests** (`tests/core-logic.test.mjs`) for logic that had no direct coverage: import sanitizers (`isValidBallArray`, `sanitizeWinners/Times/Strings/History`), B-I-N-G-O column mapping, pattern column limits and eligible balls, WCAG contrast and color helpers, `clampNum`/`esc`/`stamp`, pack toggling, and session/CSV export. Suite is now 490 tests.

## [2.49] — 2026-12-08

### Changed
- **The US states banter (1–50, in order of admission) now lives in the Classic pack** instead of Jersey, so it shows with the traditional lingo and also when Classic is the fallback.

## [2.48] — 2026-12-08

### Added
- **US states as banter, in order of admission to the Union** (Jersey pack): ball 1 is Delaware, 2 Pennsylvania, 3 New Jersey … 50 Hawaii, each with its nickname and statehood date. Balls 51–75 are unchanged.

## [2.47] — 2026-10-16

### Added
- **Called ball size** (Settings → Display): Small, Medium (default) or Large, which resizes the called ball and the letter and number on it together. An **Advanced** section under it sets the ball size and the ball font size separately.
- 6 more tests (`tests/ball-size.test.mjs`).

## [2.46] — 2026-10-14

### Changed
- **The mobile dock now shows on landscape phones** too (a touch screen in landscape with a short viewport, e.g. an iPhone turned sideways), not only in portrait. Short desktop windows still don't get it. In landscape the dock is more compact (58px, with side-by-side icon and label) so it leaves room for the game, and the page and toasts clear it as in portrait.
- 8 more dock tests.

## [2.45] — 2026-10-14

### Changed
- **Bigger Call button on the mobile dock**, so the button you tap all game stands out and is easier to hit with a thumb: wider (about 30% more width), taller (74px, up from 60), raised a little above the dock edge, rounder, with a ring and shadow and a larger ball icon. The other dock buttons and the dock's height are unchanged.
- 8 more dock tests.

## [2.44] — 2026-10-14

### Added
- **Themed banter packs** (Settings → Banter packs): **Classic**, **Jersey**, **Nerd** and **Sports**, each with its own switch. A host can turn kinds of banter on or off for the crowd; at least one stays on, and a ball with nothing in the enabled packs falls back to its classic line so the banner is never blank. The old NJ-flavored classics (Exit One, the Route lines, Sinatra, "Born to Run") and all the Parkway lines moved into Jersey; the B-6 / B-12 vitamin lines moved into Nerd.
- **A random banter line on every call**, shuffled like a bag: each ball shows all of its lines once before any repeat, and a new round never starts with the line it just showed. ↻ still steps through the rest in order.
- **New Jersey history by day of the month and by year** (the ball is the day, or the last two digits of the year): Princeton 1777, Trenton and Monmouth, the 3rd state to ratify, the first drive-in (1933) and baseball game (1846) and Rutgers–Princeton football game (1869), the Boardwalk (1870), Miss America (1921), Edison at Menlo Park, the War of the Worlds at Grover's Mill, the Holland Tunnel, Pulaski Skyway, Hadrosaurus, Sandy Hook Light, Great Adventure and more.
- **Einstein in New Jersey:** he arrived on October 17, 1933 (ball 17) and joined the Institute for Advanced Study (33), moved into 112 Mercer Street in 1935 (35), became a citizen in Trenton in 1940 (40), was offered Israel's presidency in 1952 (52) and died in Princeton on April 18, 1955 (18 and 55). Plus his March 14 birthday on Pi Day (14) and the 1921 Nobel (21).
- **NJ people by birth year** (Bon Jovi 62, Whitney Houston 63, Meryl Streep, Lauryn Hill, Queen Latifah, Jack Nicholson, Buzz Aldrin, Gandolfini, Frankie Valli, Paul Simon and others) and **Turnpike service areas named for famous New Jerseyans** (Lombardi, Hamilton, Pitcher, Edison, Wilson, Cleveland, Barton, Whitman, Stockton, Cooper, Fenwick).
- **Sports numbers:** the Devils' (3, 4, 26, 27, 30), Giants' and Jets' retired numbers, Jason Kidd's #5, Gotham FC's titles (2009, 2023, 2025) and numbers 15 and 16, the New York Sirens (a New York team that plays at Prudential Center in Newark; Sarah Fillier wears #10), and the Super Bowl numerals (XXI, XXV, XLII, XLVI and XLVIII at MetLife, plus III and its January 12 date).
- **Nerd pack:** chemical elements by atomic number (carbon 6, oxygen 8, iron 26, copper 29, silver 47...), Fibonacci and perfect squares, Pi Day, and freezing at 32°F.
- Tests: new files for packs, the random pick and the new banter (`tests/packs.test.mjs`, `tests/random-banter.test.mjs`, `tests/nj-banter.test.mjs`).

### Notes
- Facts were checked against sources where I could (retired numbers, Super Bowl years and Gotham titles from the clubs' Wikipedia pages; the dates above from several history sources). The Revolutionary War battle dates, Prudential 1875, Campbell's 1869, the 1947 transistor and the birthdays are from well-known history and were not re-checked against a source this round. Left out because they could not be confirmed: Ali Krieger #11, Carli Lloyd #10 and Einstein's exact citizenship day.

## [2.43] — 2026-10-13

### Changed
- **Banter is left-aligned**, and the new-joke button moves to the right of it (a fixed 44px column, vertically centered), instead of sitting by "Call N · in play".
- **New icon for the new-joke button:** a shuffle (two crossing arrows) inside a speech bubble, drawn as an inline SVG that takes the button's color; it replaces the ↻ arrow.
- The banter keeps its fixed four-line slot. Because the button now takes a column again, the banter font scales down slightly on the narrowest phones (320px), and the line-length cap tightens from 100 to 95 characters (eight Parkway lines were trimmed) so the longest joke always fits.

### Added
- **More "ends in" Parkway exits:** Exits 89, 125, 130, 131, 139, 142, 155 and 165 are in, each confirmed by at least two sources (Wikipedia, eastcoastroads.com and AARoads) — e.g. Exit 142 (I-78) on balls 2 and 42, Exit 155 on 55, Exit 165 on 65, Exit 125 on 25. That makes 89 "ends in" lines from 52 exits. Still out: 88 (renumbered) and 118, 128, 158 (only one source).
- **Vitamin banter for B-6 and B-12:** three new lines each on balls 6 and 12 (pyridoxine, bananas and chickpeas; cobalamin, the cobalt in it, fish, eggs and dairy). The classic call-outs stay first; tap ↻ to cycle to them. 11 new tests (`tests/vitamins.test.mjs`).

## [2.42] — 2026-10-13

### Fixed
- **Exits 1–75 stay on their own ball.** The new "ends in" banter now only uses Parkway exits above 75 (Exit 142 on balls 2 and 42, Exit 105 on ball 5…), so Exit 11 is only on ball 11 — not also on ball 1 — and likewise 25, 38, 63, 74 and the rest. That trims the "ends in" lines from 92 to 75 (44 exits).

## [2.41] — 2026-10-13

### Added
- **More Garden State Parkway banter: exits that "end in" the ball.** Any Parkway exit whose number ends in a ball's number now gets a line on that ball too — "Parkway Exit 142 ends in 2 too — …" on ball 2 and "… ends in 42 too — …" on ball 42. That is 92 new lines from 61 exits (up to Exit 172, Montvale). Balls 1 and 7 get the most (8 and 9); tap ↻ to cycle through them.
- Exits were cross-checked against two sources (Wikipedia and the eastcoastroads.com north/south exit lists). Only plain-numbered exits both agree on are used; lettered (100A, 131B…), renumbered (88/89) and single-source exits are left out.
- 15 new tests (`tests/parkway-also.test.mjs`).

### Fixed
- **Exit 12 removed.** It is an entrance-only ramp pair, not a real exit, so it no longer has banter.

## [2.40] — 2026-10-13

### Changed
- **Tighter gap above Call Next Ball.** The empty "drawing from…" line no longer reserves space, and the stacked margins were trimmed, so "Call N · in play" now sits snug on top of the button (the hint only appears, and takes space, when the play style limits the columns).
- **Bigger, easier-to-hit sliders** (auto-call interval, font size, board size): a 40px-tall touch area and a 32px accent-colored thumb with a ring, on a thicker track, instead of the tiny native handle.
- 12 more tests (`tests/controls.test.mjs`).

## [2.39] — 2026-10-13

### Changed
- **Static space for the bingo banter.** The banter now has a fixed four-line slot, full card width, so a long multi-line joke no longer pushes "Call N · in play", Call Next Ball, Auto and the recents up and down. (It used to reserve two lines, and the longest jokes wrapped to six on a phone.)
- **"Call N / in play" now sits right above Call Next Ball**, with the ↻ new-joke button beside it instead of beside the text (which also frees the banter to use the full width).
- Every call-out is capped at 100 characters (a test enforces it); five Parkway lines (exits 10, 30, 36, 40, 58) were tightened to fit.
- 8 more layout tests.

## [2.38] — 2026-10-13

### Changed
- **Undo and New Game moved below the recent calls**, away from Call Next Ball, so a stray tap while calling can't undo a ball or start a new game. The call card now reads Call → Auto → Recent calls → Undo / New Game. (New Game still asks to confirm; Undo is also on the phone dock and the `U` key.)
- 8 layout tests (`tests/layout.test.mjs`).

## [2.37] — 2026-10-13

### Changed
- **Recent-call chips are rounded rectangles** instead of pills, laid out in a five-column grid so all five calls always fit in one row (only four fit before). Every chip is exactly the same width; the text scales down a little on narrow phones. The big-screen strip uses the same five-column layout.
- Recent-chip tests updated for the grid layout (4 new).

## [2.36] — 2026-10-12

### Changed
- **WCAG AA, not AAA:** the contrast target drops from 7:1 to 4.5:1 (`AA_TARGET`), so the runtime color helpers nudge colors far less and the designed palettes stay bright.
- **All nine themes retuned.** Each is authored to pass AA as written (text, muted text and all five letter colors ≥ 4.5:1 on the page, card and chip backgrounds; accent ≥ 3:1 against the page) while getting more colorful: Dim Bar is now a neon indigo, Velvet Night a deep plum, Bingo Hall a rich navy with gold, Daylight and Parchment use saturated letter colors, High Contrast swaps its white N for magenta, and the color-blind themes get brighter Okabe-Ito hues on a deep blue. "(AAA)" is gone from theme names.
- **Recent-call chips are Badge-only** (letter in a colored badge, then the number). The Solid and Shapes looks and the Settings picker from 2.35 are removed; the cells keep their fixed, equal widths.
- Tests: 18 new theme-AA tests (`tests/themes-aa.test.mjs`); recent-chip tests trimmed to the badge.

## [2.35] — 2026-10-12

### Added
- **Three looks for the recent-calls chips** (Settings → Recent calls) so the letters are easier to tell apart: **Badge** (letter in a colored badge), **Solid** (whole chip in the letter color) and **Shapes** (letter plus its own shape — ● B, ▲ I, ■ N, ◆ G, ★ O — so it works without color). All use the AAA-contrast color pairs. The choice is remembered.

### Changed
- Every recent-call chip now has the same width no matter the ball: the letter, shape and number each sit in a fixed-width cell, so a narrow "I" or a 1-digit number is no narrower than "G 52". The big-screen strip uses the same chips.
- 23 more tests (`tests/recent.test.mjs`).

## [2.34] — 2026-10-12

### Fixed
- **Edge-to-edge on iPhone:** the app now reaches the very top and bottom of the screen. The page background is painted on the root element (so the status-bar and home-bar zones match the theme), the page fills `100dvh`, and every safe area is applied by its exact inset instead of being scaled up (the old 1.3×/1.6× padding left gaps, and the bottom inset was counted twice under the mobile dock). The dock keeps at least 8px above the home indicator.
- **Double-tap no longer zooms:** `touch-action: manipulation` on every element (iOS ignores `user-scalable=no`). Pinch-to-zoom still works, and quick repeated taps on Call are never swallowed.

### Changed
- Sideways scrolling stays blocked through `overflow-x: hidden` + `overscroll-behavior-x: none` rather than a `pan-y` touch-action, so it no longer conflicts with the double-tap fix.
- 16 more tests (`tests/safe-area.test.mjs`).

## [2.33] — 2026-10-12

### Changed
- The app no longer scrolls horizontally on phones: the page, the call log, the play-style tiles, the settings drawer and the full-screen pattern view are all vertical-scroll only, and sideways rubber-banding / edge-swipe chaining is off. Pinch-to-zoom still works.

## [2.32] — 2026-10-12

### Added
- **Mobile bottom dock** (phones, under 700px): Undo · Pattern · **Call** · Auto · Winner pinned to the bottom, clear of the home bar. Call is the big center button, Winner is in the far corner, and Auto shows Pause/Resume while running. Hidden on tablets and desktop.

## [2.31] — 2026-10-12

### Added
- **Garden State Parkway banter** for every real Parkway exit from 1–75 (26 exits: 4, 6, 9, 10, 11, 12, 13, 17, 20, 25, 29, 30, 36, 37, 38, 40, 41, 44, 48, 50, 52, 58, 63, 67, 69, 74). The classic bingo lingo stays the default; tap ↻ to cycle to the exit line. Lines live in `js/data/parkway-exits.js`.
- **The Bird** play style: the bottom two rows plus the entire N column.
- **Full-screen pattern view** (▦ in the top bar, or press `P`): a big 5×5 card with B-I-N-G-O headers, the squares you need highlighted, the free space marked, and a plain-English "Fill 12 squares" summary. Patterns that mean "any one of these" (Any Line, one row, one column) are labelled as an example.
- 50 more tests (`tests/features.test.mjs`), written test-first; the sandbox loader moved to `tests/helpers.mjs`.

### Changed
- **N column is skipped for diagonals and X** when the free space is on: the only N square those patterns touch is the free center, so no N ball is ever drawn. This works for any pattern (including custom ones) whose only N-column square is the center, and turning the free space off brings N back.
- Corrected Parkway call-outs that had the wrong town for their exit (e.g. 13 is Avalon/Swainton, 38 is the Atlantic City Expressway, 44 is Port Republic/Smithville).

## [2.30] — 2026-10-11

### Changed
- About now lists just each recent commit's summary, hash and date instead of every file it touched.

## [2.29] — 2026-10-11

### Changed
- Split the 1,400-line `app.js` into focused modules under `js/` (`core`, `data`, `game`, `ui`, `io`, `platform`, `app`), one responsibility per file, loaded in dependency order from `index.html`.
- The app version now lives in one place, `js/config/version.js`, shared by the page and the service worker.
- Service worker rewritten: precaches every asset (list generated from `index.html`), serves page loads straight from the cache, refreshes assets in the background, ignores cross-origin requests, and tells the host when a new version has taken over.
- About now shows the build date, deploy date, and the last two commits with the files each one changed (generated by `scripts/build-info.mjs`).

### Performance
- Board repaint is diff-based: only the 1–2 cells that changed are touched per call instead of rewriting all 75 cells.
- Eligible-ball list, current pattern and its column set are memoized and invalidated on every state save; the log no longer re-resolves the pattern for each row.
- Time formatting reuses one cached `Intl.DateTimeFormat` instead of building a locale formatter for every log row.
- WCAG color derivation (binary searches) is memoized, and the font-size / board-size sliders now update only their CSS variables instead of recomputing the whole theme on each tick.
- Switching play style re-flags existing tiles instead of rebuilding every mini diagram.
- `#id` lookups are cached; the "find" highlight clears one cell instead of scanning 75; night-report winner lookup is O(calls + winners) instead of O(calls × winners); CSV/TXT export builds with array joins.

### Added
- 25 dependency-free tests (`node --test tests/`) covering packaging/offline guarantees, ball and pattern logic, call-outs, helpers and WCAG math.
- `CHANGELOG.md` (back-ported from git history) and README layout/release notes.

### Fixed
- New Game and Clear History now also reset the per-call play-style list, which previously went stale and mislabelled later calls.
- Unbalanced `<div>` in the Play style card closed properly.

### Offline / fonts
- Confirmed the app makes no Google Fonts (or any other third-party) requests — it uses the system font stack and the CSP is `default-src 'self'` — so there is nothing to bundle. Every file the app loads is precached.

## [2.28] — 2026-07-20
- `fd4244a` Lower the two-column breakpoint to 700px so portrait iPad mini (744px) gets two columns again.

## [2.27] — 2026-07-20
- `924e59e` Raise the two-column breakpoint to 760px so iPhone-size screens get the mobile layout again.

## [2.26] — 2026-07-18
- `5f1aba6` Pin the different-joke (↻) squircle button to a fixed slot so it stops shifting when the call-out text changes length.

## [2.24] — 2026-07-18
- `fb1a271` Extend the two-column layout down to 320px so it survives narrow phone widths.

## [2.23] — 2026-07-05
- `e3153be` Removed the unused next-up preview and board search.
- `e3153be` Added per-call play-style tracking to the audit log (new "Play style" column).

## [2.22] — 2026-07-05
- `c89fc56` Verified WCAG AA across every theme with an automated DOM audit.
- `c89fc56` Added two AAA-guaranteed presets: Velvet Night and Parchment.

## [2.21] — 2026-07-05
- `36c3a49` Split the single `index.html` into `index.html`, `styles.css` and `app.js`.
- `36c3a49` Added iOS safe-area clearance for the dynamic island and home bar.
- `c14a7bb` README update.

## [2.19] — 2026-07-03
- `b645e31` Eliminated the first-call layout shift.
- `b645e31` Guaranteed WCAG AAA contrast across every theme by computing accessible color variants.
- `04db15b` Merge of remote `main`.

## [2.17] — 2026-07-02
- `1c7bb11` Hardened PWA install/offline support: static `manifest.json`, service worker, install button.
- `1c7bb11` Accessibility pass (focus management for dialogs, ARIA state on toggles).
- `1c7bb11` JSON-import validation: reject malformed ball numbers, oversized arrays and wrong types.
- `1c7bb11` Added `.claude/launch.json` for the local static server.
- `4503eae` README update.
- `2376835` (2026-06-30) Removed the unhelpful win stats; added colorblind themes (Deuteranopia, Protanopia, Tritanopia).
- `876c5f0` (2026-06-19) Updated `.gitignore`.
- `7ffb601` (2026-06-17) Made the BINGO column headers on the main board bigger with less padding and a larger font.
- `c3cb976` (2026-06-17) Added a board cell size slider in Settings so the board fits more phones.

## [2.11] — 2026-06-17
- `92e5f53` Fixed board readability in every theme to pass WCAG (black letters on bright colors were hard to read in daylight).
- `92e5f53` Version shown only in Settings, not in the title bar.
- `92e5f53` Replaced the venue credit with a Claude AI code-use disclosure.
- `92e5f53` Kept the "seconds" unit on the same line as the number in the auto-call slider to save vertical space.
- `92e5f53` Icon-only Full screen and Settings buttons so they fit on one line on mobile.

## [2.9] — 2026-06-16
- `049f881` Larger "new joke" button for mobile that no longer moves when a joke wraps to two lines.
- `049f881` Stopped accidental double-tap zoom when tapping quickly.
- `049f881` Version number displayed in Settings and the title bar.

## Before v2.9 (not versioned in git)
- `f0574d4` (2026-06-16) Moved the winner-chosen button, added the call-out ("joke") refresh button, and a full clear-all-data action.
- `820c391` (2026-06-15) Migrated the console over from the earlier bingo project (single-file `index.html`).
- `280888f` (2026-06-15) Initial commit.
