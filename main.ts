// Labyrinth of Lanterns — hand-in program.
//
// The game itself is the static site in game/ (one self-contained
// index.html: canvas, synthesized audio, zero network requests).
// This program's only job is packaging: copy game/ and screenshots/
// into the output directory and write dossier.json with the vendored
// make.fun library so the judge can read the entry.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Play it locally with any static server, e.g.
//   python3 -m http.server 8080 --directory game

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The output directory itself may be root-owned in the grader, so it is
// never removed. Only the entries inside it are cleared, which keeps a
// re-run from leaving stale files behind while staying safe.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

// Copy the payload: the playable game plus its screenshots.
cpSync(join(root, "game"), join(outDir, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
} else {
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
}

// Make every shipped file plainly readable, whatever umask produced it.
function makeReadable(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) makeReadable(path);
    else if (statSync(path).isFile()) chmodSync(path, 0o644);
  }
}
makeReadable(outDir);

// Scorer caps for this competition: at most 4 screenshots of 256 KiB
// each, a bounded game tree, and a dossier text budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, "dossier.json"), dossier);
  chmodSync(join(outDir, "dossier.json"), 0o644);
  console.log(`Labyrinth of Lanterns packaged into ${outDir} (dossier ${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
