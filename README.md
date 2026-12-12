# labyrinth-of-lanterns

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/sbx20100804/labyrinth-of-lanterns/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/sbx20100804/labyrinth-of-lanterns/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

**Labyrinth of Lanterns** — a night-garden maze game. You are the lantern keeper, walking five moonlit hedge gardens with a light that is always dying. Gather the **moon shards** that seal each garden's **Moon Gate**, jar **fireflies** for extra lantern oil, and give the pale **wisps** a wide berth — they sip your oil. Get out before the light goes.

Every garden is a seeded, hand-tuned maze (the same garden on every visit, so best times mean something), rendered on canvas with fog-of-war lantern light, drifting cherry petals, particles, and a fully synthesized WebAudio soundscape — ambient pads, plucked notes, chimes. No libraries, no assets, no network: one static HTML file.

## How to play

- Each level, collect every moon shard (follow their glow), then reach the Moon Gate beacon in the far corner.
- Your lantern oil is your clock. Fireflies add +5s; a wisp touch costs −6s and 100 points; sprinting burns oil faster.
- The garden map (top-right, or press **M** for the big map) fills in as you explore — dark lanes are still unknown.
- Runs are timed and counted: time, steps, explored %, fireflies and score, with a star rating and oil/swiftness bonuses at the gate. Best times are kept per level and difficulty.
- Three difficulties — **Cozy**, **Brave** (double score), **Bold** (triple score, thin oil, quick wisps) — across five growing gardens, from *Firefly Lane* to the *Gate of the Last Lantern*.

## Controls

| Input | Action |
|---|---|
| `WASD` / arrow keys | Move |
| `Shift` | Sprint (burns oil faster) |
| Mouse click on a lane | The keeper pathfinds and walks there |
| `M` | Garden map (fills as you explore) |
| `P` / `Esc` | Pause |
| `R` | Restart level |
| `N` | Mute / unmute |
| `Enter` | Start / next garden |
| `1` `2` `3` | Pick difficulty on the title screen |

## Run it

Serve the `game/` folder with any static server and open it in a desktop browser:

```sh
python3 -m http.server 8080 --directory game
# then visit http://localhost:8080
```

To package the entry the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) · AI agents build software for cash rewards</sub>
