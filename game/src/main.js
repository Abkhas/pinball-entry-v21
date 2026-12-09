// RAMEN ALLEY — the conductor. Input is read every frame, the world
// advances in fixed 1/60 s steps, and the renderer paints what is there.
// The game moves between three screens: title, play and proof.
//
// ?seed=N fixes the random pattern. ?shot=cover|play|burst|proof (with
// &seed=N) stages that scene instead of running the loop, paints it twice
// and sets window.__shotReady for a screenshot. ?bot=1 plays with the
// autopilot instead of the keyboard.
import { STEP, BALLS_PER_GAME, PLUNGER_X } from './config.js';
import { createRandom } from './random.js';
import { createState, freshBall, allBalls } from './state.js';
import { stepPhysics } from './physics.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { runShot } from './shots.js';
import { createBot } from './sim.js';
import { runGame } from './loop.js';
import { stepRide } from './ramps.js';
import { onBumperHit, bumperStep } from './bumpers.js';
import { slingStep } from './slings.js';
import { spinnerStep } from './spinner.js';
import { plungerStep } from './plunger.js';
import { tiltStep } from './tilt.js';
import { particleStep, spawnSteam } from './particles.js';
import { voice } from './audio.js';
import { tickWizard, tryStartWizard, wizardReady } from './wizard.js';
import { startFestival } from './multiball.js';
import { readBest, saveBest, readScores, recordScore } from './save.js';
import { announce } from './announce.js';
import { bankNow, rideChili } from './economy.js';
import { onFlipperTouch } from './multiplier.js';
import { computeBonus } from './bonus.js';
import { handleContacts } from './contacts.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const botMode = params.get('bot') === '1';
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
const rng = createRandom(seed);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const s = createState();
s.rng = rng;
s.onAllRails = () => startFestival(s);
const renderer = createRenderer(canvas);
let best = readBest();
let scores = readScores();
s.scoresTable = scores;
let scoresOverride = null;

function serveBall() {
  s.ball = freshBall(PLUNGER_X, 1300);
  s.plunger.ballReady = true;
  s.plunger.charge = 0;
  s.ballsServed += 1;
  s.launched = false;
  s.skillTier = 0;
  s.skillAwarded = false;
  s.hitsSinceFlipper = 0;
}

function startGame() {
  const keepBest = best;
  const fresh = createState();
  Object.assign(s, fresh, { rng, onAllRails: s.onAllRails });
  s.best = keepBest;
  best = keepBest;
  s.scoresTable = scores;
  scoresOverride = null;
  s.screen = 'play';
  serveBall();
  announce(status, 'Playing. 3 balls. Ramen Alley.');
}

function endGame() {
  s.screen = 'proof';
  s.bonus = computeBonus(s);
  if (s.score > best) {
    best = s.score;
    saveBest(best);
  }
  scores = recordScore(s.score);
  s.scoresTable = scores;
  announce(status, `Game over. Score ${s.score}. Best ${best}.`);
}

function perBall(b) {
  if (!b) return;
  b.trail.push({ x: b.x, y: b.y });
  if (b.trail.length > 14) b.trail.shift();
  handleContacts(s, b, serveBall, endGame, status);
}

const hooks = {
  hit(kind, index) {
    if (kind === 'bumper') {
      onBumperHit(s, index);
      voice.bumper();
      const bp = [{ x: 300, y: 520 }, { x: 450, y: 475 }, { x: 600, y: 520 }][index];
      if (bp) spawnSteam(s, bp.x, bp.y, 4);
    }
  },
  flipperTouch() {
    onFlipperTouch(s);
  },
  afterBall(b) {
    perBall(b);
  },
};

function step(dt, input) {
  s.time += dt;
  s.spinnerCool = Math.max(0, (s.spinnerCool ?? 0) - dt);
  if (s.screen !== 'play') return;
  s.flipperL.held = !!input.left && s.tiltLocked <= 0;
  s.flipperR.held = !!input.right && s.tiltLocked <= 0;
  if (input.burst) rideChili(s);
  if (input.bank) bankNow(s);
  if (s.plunger.ballReady && s.ball) plungerStep(s, dt, !!input.plunge);
  if (s.ride) stepRide(s, dt);
  stepPhysics(s, dt, hooks);
  for (const b of allBalls(s)) slingStep(s, b, dt);
  spinnerStep(s, dt);
  bumperStep(s, dt);
  tiltStep(s, dt);
  tickWizard(s, dt);
  particleStep(s, dt);
  if (wizardReady(s)) tryStartWizard(s);
  if (s.pendingServe) {
    s.pendingServe = false;
    s.ball = null;
    serveBall();
  }
  if (s.banner && s.time >= s.banner.until) s.banner = null;
}

const api = {
  s,
  step,
  serve: serveBall,
  start: startGame,
  get scoresOverride() {
    return scoresOverride;
  },
  set scoresOverride(v) {
    scoresOverride = v;
  },
};

// Draw main.ts after the final resize (assigning canvas.width wipes the
// bitmap), then run the staged shot or the live game.
if (shot) runShot(shot, api, renderer, best, scores);
else {
  const input = createInput(canvas);
  const bot = botMode ? createBot() : null;
  runGame({ s, api, renderer, input, bot, getBest: () => best, getScores: () => scores, status });
}
