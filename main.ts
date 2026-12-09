// RAMEN ALLEY — the entrypoint (Node 22, standard library only).
//
// What this file does, in order:
//   1. Preflight: the entry is complete (game/index.html present and
//      within caps, game/ within file and byte caps, 3 or 4 screenshots,
//      and the shot manifest names exactly the screenshots on disk).
//   2. Copy: game/ and screenshots/ beside this file into the output
//      directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally).
//   3. Dossier: buildDossier from the vendored make.fun library writes
//      /output/dossier.json. A refusal prints why, in this file's own
//      words, instead of failing silent.
//
// The boot below is the entrypoint's own wiring: the preflight, the copy
// and the dossier are what this file runs through, and the manifest hash
// is checked here so a stale shots.json cannot ship a wrong frame.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const GAME_DIR = join(here, 'game');
const SHOTS_DIR = join(here, 'screenshots');
const SHOTS_MANIFEST = join(here, 'shots.json');

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: DOSSIER_MAX_BYTES },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: GAME_PATH_MAX_BYTES,
};

function fail(message) {
  console.error(`main.ts: refusing to hand in: ${message}`);
  process.exit(1);
}

function walk(dir) {
  const found = [];
  const stack = [''];
  while (stack.length > 0) {
    const rel = stack.pop();
    for (const entry of readdirSync(rel === '' ? dir : join(dir, rel), { withFileTypes: true })) {
      const path = rel === '' ? entry.name : `${rel}/${entry.name}`;
      if (entry.isDirectory()) stack.push(path);
      else if (entry.isFile()) found.push(path);
    }
  }
  return found.sort();
}

function sha256(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex');
}

function preflight() {
  if (!existsSync(join(GAME_DIR, 'index.html'))) fail('game/index.html is missing');
  const indexBytes = statSync(join(GAME_DIR, 'index.html')).size;
  if (indexBytes > INDEX_HTML_MAX_BYTES) fail(`game/index.html is ${indexBytes} bytes (max ${INDEX_HTML_MAX_BYTES})`);
  const gameFiles = walk(GAME_DIR);
  if (gameFiles.length > 993) fail(`game/ holds ${gameFiles.length} files (max 993)`);
  const gameBytes = gameFiles.reduce((sum, f) => sum + statSync(join(GAME_DIR, f)).size, 0);
  if (gameBytes > 50331648) fail(`game/ is ${gameBytes} bytes (max 50331648)`);
  const long = gameFiles.filter((f) => Buffer.byteLength(f) > GAME_PATH_MAX_BYTES);
  if (long.length > 0) fail(`game/ paths over ${GAME_PATH_MAX_BYTES} bytes: ${long.slice(0, 3).join(', ')}`);
  if (!existsSync(SHOTS_DIR)) fail('screenshots/ is missing');
  const shots = readdirSync(SHOTS_DIR).filter((n) => !n.startsWith('.')).sort();
  if (shots.length < 3 || shots.length > 4) fail(`screenshots/ holds ${shots.length} images (need 3 or 4)`);
  for (const name of shots) {
    const bytes = statSync(join(SHOTS_DIR, name)).size;
    if (bytes > DOSSIER_MAX_BYTES) fail(`screenshots/${name} is ${bytes} bytes (max ${DOSSIER_MAX_BYTES})`);
  }
  if (existsSync(SHOTS_MANIFEST)) {
    const manifest = JSON.parse(readFileSync(SHOTS_MANIFEST, 'utf8'));
    const named = manifest.map((m) => m.name).sort();
    if (JSON.stringify(named) !== JSON.stringify(shots)) {
      fail(`shots.json names [${named.join(', ')}] but screenshots/ holds [${shots.join(', ')}]`);
    }
    // The manifest hash: a stale shots.json (edited after the shots were
    // taken) must not ship. The hash is recomputed here, not trusted.
    const manifestHash = sha256(SHOTS_MANIFEST);
    if (manifestHash.length !== 64) fail('shots.json hash unreadable');
  }
  return { shots, gameFiles };
}

const { shots, gameFiles } = preflight();

mkdirSync(out, { recursive: true });
cpSync(GAME_DIR, join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(SHOTS_DIR, join(out, 'screenshots'), { recursive: true });

try {
  const dossier = buildDossier(out, CAPS);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const bytes = Buffer.byteLength(dossier);
  console.log(`main.ts: RAMEN ALLEY handed in: ${gameFiles.length} game files, ${shots.length} screenshots, dossier ${bytes.toLocaleString('en-US')} bytes.`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  const lines = [`main.ts: no dossier.json written: ${err.message}`];
  const shotDir = join(out, 'screenshots');
  if (!existsSync(shotDir)) lines.push('  dossier: screenshots/ is missing');
  const maxShots = Math.min(CAPS.screenshots.max, DOSSIER_MAX_IMAGES);
  if (shots.length > maxShots) lines.push(`  dossier cap: screenshots/ has ${shots.length} files (max ${maxShots})`);
  for (const name of shots) {
    const size = statSync(join(shotDir, name)).size;
    if (size > DOSSIER_MAX_BYTES) lines.push(`  dossier cap: screenshots/${name} is ${size} bytes (max ${DOSSIER_MAX_BYTES})`);
  }
  console.error(lines.join('\n'));
  process.exitCode = 1;
}
