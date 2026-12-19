<div align="center">

# ⚡ Arc-2048

**A neon take on the classic 2048 sliding-tile puzzle. Same rules you know, with tiles that crackle with static electricity, synth tones that climb as your numbers grow, and a few power-ups to get you out of trouble.**

**▶ [Play Arc-2048](https://philbuchanon.com/arc2048)**

</div>

---

<p align="center">
  <img src="docs/screenshot.png" alt="Arc-2048 on a phone: neon tiles 1024, 512, 256 and 128 on a green fiber board with lightning crackling across the tiles" width="360">
</p>

## ✦ How to play

Slide all the tiles at once. Two tiles with the same number merge into one worth their sum, and the sum is added to your score. A new 2 (sometimes a 4) appears after every move. Build a 2048 tile to win, then keep going for a higher score. The game ends when the board is full and nothing can merge.

### Controls

| Keys | Action |
| --- | --- |
| Arrow keys, WASD, or H/J/K/L (vim) | Move tiles |
| Swipe on the board | Move tiles on a phone or tablet |
| R | New game |
| U | Undo (uses a power-up) |
| M | Sound on or off |
| Esc | Cancel a power-up |
| 1, 2, 3 | Pick a board on the board picker |

### Power-ups

Each new game starts with:

- **Undo x2**: take back your last move
- **Swap x1**: trade the places of any two tiles
- **Delete x1**: remove every tile showing the number you tap

**Game over rule:** once no moves are left, the game is over and power-ups are locked. The one exception: if you have a tile worth 1024 or more on the board, you can still spend any power-ups you have left to rescue the game.

## ◐ Features

- **Three boards**, each drawn in code with its own neon palette and trophy colors: Toxic Overgrowth, Crimson Nebula and Cobalt Canvas
- **Static electricity** arcs along tile edges, gets busier on higher tiles, and jumps between matching neighbors as a hint
- **Synth sound** made with the Web Audio API. Each merge plays a note that rises in pitch with the tile value
- **Win animation**: the 2048 tile slides to the center and grows to fill the board, revealing a trophy
- **Lightning title** that slowly strikes, glows, and fades back to an outline
- Phone-friendly layout, with the board right under the title
- Best score and chosen board saved in your browser. No accounts, no tracking, no ads

## ⚙ Tech

- Plain HTML, CSS and JavaScript in a single file. No frameworks, no game libraries and no build step
- Tiles are positioned with CSS, with HTML canvas layers on top for the electricity effects, the background and the lightning title strikes
- Board backgrounds are generated with seeded canvas drawing, so each theme keeps its own look
- Sound is synthesized in the browser with the Web Audio API
- Hosted as a small Cloudflare Worker that bundles `index.html` and serves it on the `/arc2048` path

## 🔒 Privacy

No accounts, no tracking, no analytics and no ads. The game keeps a few things in your browser's local storage only: your best score, the board you picked, and your current game so it can be restored. The Orbitron and Exo 2 fonts are loaded from Google Fonts.

## ▭ Run it locally

It's a single HTML file with no build step. Open `index.html` in any modern browser.

## ▤ Project structure

```
index.html       The whole game: HTML, CSS and JavaScript in one file
src/worker.js    Cloudflare Worker that serves index.html
wrangler.jsonc   Worker name, routes and settings
docs/            README screenshot
```

## ⇧ Deploy to Cloudflare

The live game runs as its own Cloudflare Worker named `arc2048`. It's attached to path routes on philbuchanon.com, so only `/arc2048` addresses reach it and the rest of the site is untouched.

```bash
npm install
npx wrangler login
npm run deploy
```

To try it locally as a Worker, run `npm run dev` and open http://localhost:8787/arc2048.

## ✦ Credits

Designed by Phil Buchanon and built with AI-assisted "vibe coding." Inspired by [2048](https://github.com/gabrielecirulli/2048) by Gabriele Cirulli. Fonts: [Orbitron](https://fonts.google.com/specimen/Orbitron) and [Exo 2](https://fonts.google.com/specimen/Exo+2) from Google Fonts.

## License

[MIT](LICENSE) © Phil Buchanon
