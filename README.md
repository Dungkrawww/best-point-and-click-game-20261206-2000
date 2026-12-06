# Soto Senja: The Last Bowl

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Dungkrawww/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Dungkrawww/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Entry for the make.fun competition "Make the best point and click game"
($100 in USDC). A complete point-and-click game: one warm night-market
stall, one lost spice, one last bowl before midnight.

## The game

**TALK FIRST, TASTE LATER — one stall, one lost spice, one last bowl
before midnight.**

Rani runs a soto stall at dusk. The secret spice is gone, the last customer
is waiting, and the spice chest is locked. Talk to Grandma Sari, trade a
dried fish with Bapak Dar, win the wooden key from the Cat, open the chest,
and pick the jar that smells of rain. All art is procedural canvas, all
sound is WebAudio — no external assets, no network.

## How it is scored (judge brief, RULES.txt)

1. Complete point-and-click game in screenshots: painted scene with a
   character, three hotspots that look usable, a dialogue line, inventory
   strip with two objects.
2. Fun and depth: puzzles solved from the story, an NPC who remembers what
   you did, a scene worth re-reading.
3. Feel and polish: walking and using that answer at once, a cursor that
   says what answers back, pacing that never leaves you waiting.
4. Look and originality: backgrounds drawn with a clear focal point,
   characters who read by silhouette, an art voice of its own.
5. Structure: source split into files with one clear job each, named for
   what they do.

## Play

Serve `game/` with any static server and open `game/index.html`, or run
`node serve.ts` if present. Click a hotspot and Rani walks there first,
then the action happens. Hovering a hotspot shows its name and changes the
cursor: eye to look, speech to talk, hand to use, arrow to walk.

Deterministic screenshots: open `game/index.html?shot=1&seed=1` (cover),
`?shot=2` (dialogue), `?shot=3` (spice jars), `?shot=4` (ending).

Playtest (7 Des 2026, headless Chrome over CDP, real clicks): the full
story chain passes 16/16 — pot, Sari, Dar's fish, the Cat's key, the
chest, a wrong jar rejected, the blue Rain jar, the last bowl served in
5 steps, then Play again resets. Screenshots are byte-identical across
repeated renders.

## Layout

- `main.ts` — hand-in program (Node 22, stdlib only): copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json`.
- `game/index.html` — page, canvas, script tags.
- `game/css/style.css` — page chrome.
- `game/js/state.js` — game state, flags, seeded RNG.
- `game/js/scene.js` — paints the night market.
- `game/js/characters.js` — draws and walks Rani, Sari, Dar, the Cat.
- `game/js/dialogue.js` — dialogue trees and NPC memory.
- `game/js/puzzles.js` — the story puzzle chain and the jar choice.
- `game/js/hud.js` — HUD, inventory strip, cursor.
- `game/js/input.js` — clicks and hotspot hit-testing.
- `game/js/audio.js` — WebAudio bleeps, steam hiss, mute.
- `game/js/main.js` — bootstrap and render loop.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.
