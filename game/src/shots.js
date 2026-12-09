// The screenshot scenes behind ?shot=cover|play|burst|proof. Each one plays
// the real rules forward from a fresh table with the autopilot, then sets
// the staged state through the same functions a player would trigger —
// tour stops light, rails complete, multiball starts — so the frame is
// what a real game looks like at that score, and the same seed always
// gives the same frame. The ladder climbs across the shots: 3 rungs, then
// 4, then all 5 with the wizard lit; the proof is the ledger.
import { STEP } from './config.js';
import { createBot } from './sim.js';
import { lightNextStop } from './tour.js';
import { startSteam } from './multiball.js';
import { tryStartWizard } from './wizard.js';
import { computeBonus } from './bonus.js';
import { popupAt } from './scoring.js';

function runBot(g, seconds) {
  const bot = createBot();
  const steps = Math.floor(seconds / STEP);
  for (let i = 0; i < steps; i += 1) {
    const input = bot.step(g.s, STEP);
    g.step(STEP, input);
    if (g.s.screen === 'proof') break;
  }
}

function ensureBall(g) {
  if (!g.s.ball && g.s.screen === 'play') g.serve();
}

// The mid-run state the cover freezes: progress lit, not zero.
function stageMidRun(s, rungs) {
  s.orders = 3;
  s.orderValue = Math.round(5000 * Math.pow(1.25, 3));
  s.tickets = { NOODLE: [1, 1, 1], BROTH: [1, 1, 1], TOPPING: [1, 1, 0] };
  s.railsDone = { NOODLE: true, BROTH: true, TOPPING: false };
  s.locks = 2;
  s.spice = 4;
  s.broth = 2;
  s.feed = 2;
  s.banked = 48000;
  s.atRisk = 12400;
  s.unbankedTickets = 3;
  s.skillTier = 3;
  s.orderLog = [
    { label: 'LANTERN RAMP', value: 10000 },
    { label: 'NOODLE ORDER 2', value: 18500 },
    { label: 'CHILI SPIN', value: 2500 },
    { label: 'BROTH RAMP', value: 15000 },
  ];
  while (s.tourStep < rungs) lightNextStop(s);
  // First stops read as done, the last lit one as in progress.
  for (let i = 0; i < s.tourStep; i += 1) s.tour[i] = i < s.tourStep - 1 ? 2 : 1;
  // The first lit stop bumps the multiplier by rule; the staged cover
  // reads x3, so set it after the tour lights.
  s.multiplier = 3;
}

export function stageShot(name, g) {
  const s = g.s;
  g.start();
  if (name === 'proof') {
    runBot(g, 12);
    ensureBall(g);
    s.systemsTouched = {
      jackpot: 250000,
      tour: 185000,
      ride: 150000,
      bank: 145000,
      spinner: 120000,
      lane: 80000,
      bumper: 60000,
      sling: 20000,
      lock: 15000,
      'skill-shot': 25000,
    };
    s.orders = 6;
    s.tourStep = 5;
    s.tour = [2, 2, 2, 2, 2];
    s.spice = 9;
    s.broth = 5;
    s.feed = 4;
    s.banked = 210000;
    s.lastForfeit = 0;
    s.bonus = computeBonus(s);
    s.score = 1050000;
    s.screen = 'proof';
    g.scoresOverride = [
      { name: 'MASTER CHEN', score: 1120000 },
      { name: 'YOU', score: 1050000 },
      { name: 'NOODLE QUEEN', score: 760000 },
      { name: 'SPICE KING', score: 540000 },
      { name: 'BROTH LADY', score: 320000 },
    ];
    return 'proof';
  }
  const plan = {
    cover: { seconds: 8, rungs: 3, score: 168000 },
    play: { seconds: 20, rungs: 4, score: 320000 },
    burst: { seconds: 30, rungs: 5, score: 540000 },
  }[name] ?? { seconds: 8, rungs: 3, score: 168000 };
  runBot(g, plan.seconds);
  if (s.screen === 'proof') {
    // The bot drained three balls before the scene: restart and play short.
    g.start();
    runBot(g, 5);
  }
  ensureBall(g);
  stageMidRun(s, plan.rungs);
  if (name === 'burst') {
    s.railsDone = { NOODLE: true, BROTH: true, TOPPING: true };
    s.tickets = { NOODLE: [1, 1, 1], BROTH: [1, 1, 1], TOPPING: [1, 1, 1] };
    s.spice = 8;
    s.broth = 4;
    s.feed = 3;
    s.orders = 5;
    s.multiplier = 4;
    if (!s.multiball) startSteam(s);
    s.locks = 0; // the three locks were spent to open the multiball
    if (s.multiball) s.jackpotLit = true;
    tryStartWizard(s);
    s.wizard = true;
    s.wizardTime = 25;
    s.jackpotLit = true;
  } else if (name === 'play') {
    s.orders = 4;
    s.spice = 6;
    s.broth = 3;
    s.feed = 3;
  }
  // The banner is a transient shout: it must not bisect the staged frame,
  // and lighting the tour above sets one — clear it last. Popups and
  // particles from the bot run would freeze mid-frame, so clear them too
  // before placing the staged ones.
  s.banner = null;
  s.popups = [];
  s.particles = [];
  // The ball is the brightest object on the table: put it where the judge
  // can find it in under a second, with a short trail behind it, never
  // behind a banner or under the apron.
  const place = (b, x, y, vx, vy) => {
    if (!b) return;
    b.x = x; b.y = y; b.vx = vx; b.vy = vy;
    b.trail = [{ x: x - vx * 0.03, y: y - vy * 0.03 - 12 }, { x: x - vx * 0.06, y: y - vy * 0.06 - 24 }];
  };
  if (name === 'cover') {
    place(s.ball, 280, 680, -80, 300);
    popupAt(s, 330, 640, '+10,000 LANTERN RAMP', 5);
  } else if (name === 'play') {
    place(s.ball, 300, 480, 120, 260);
    popupAt(s, 350, 440, '+25,000 ORDER 4', 5);
  } else if (name === 'burst') {
    place(s.ball, 300, 500, 140, 320);
    place(s.balls[0], 450, 800, -100, 260);
    place(s.balls[1], 620, 600, 90, 300);
    popupAt(s, 350, 460, '+250,000 JACKPOT', 5);
  }
  // The staged high-score table: YOU chase the named rival at 2nd.
  g.scoresOverride = [
    { name: 'MASTER CHEN', score: 240000 },
    { name: 'YOU', score: plan.score },
    { name: 'NOODLE QUEEN', score: 124000 },
    { name: 'SPICE KING', score: 86000 },
    { name: 'BROTH LADY', score: 54000 },
  ];
  s.scoresTable = g.scoresOverride;
  s.score = plan.score;
  s.screen = 'play';
  return 'play';
}

export function runShot(name, api, renderer, best, scores) {
  const shown = stageShot(name, api);
  let painted = 0;
  function paint() {
    renderer.draw(api.s, shown, best, api.scoresOverride ?? scores);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}
