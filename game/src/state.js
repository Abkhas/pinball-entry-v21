// The game state: one plain object the conductor, the rules and the
// renderer all share. Fresh per game; a drain keeps the orders (the
// fairness rule) and resets only the per-ball progress.
import { BALLS_PER_GAME, BALL_R, PLUNGER_X } from './config.js';

export function freshBall(x, y) {
  return { x, y, vx: 0, vy: 0, r: BALL_R, trail: [] };
}

export function createState() {
  return {
    time: 0,
    rng: Math.random,
    screen: 'title',
    score: 0,
    best: 0,
    ballsLeft: BALLS_PER_GAME,
    ballsServed: 0,
    ball: null,
    balls: [], // extra balls during multiball
    launched: false,
    plunger: { ballReady: false, charge: 0 },
    flipperL: { px: 330, py: 1240, angle: 0.5, held: false, angVel: 0 },
    flipperR: { px: 570, py: 1240, angle: Math.PI - 0.5, held: false, angVel: 0 },
    // Order tickets: three rails, three targets each.
    tickets: { NOODLE: [0, 0, 0], BROTH: [0, 0, 0], TOPPING: [0, 0, 0] },
    railsDone: { NOODLE: false, BROTH: false, TOPPING: false },
    orders: 0, // completed orders (0..6); survives a drain
    orderValue: 5000, // next order's base payout; compounds per order
    spice: 0, // brewed on the chili spinner and the broth ramp (0..9)
    broth: 0, // broth level; raises ticket values
    feed: 1, // cross-bonus multiplier from the FEED indicator
    // Alley tour: five stops; tour[i] is 0 unlit, 1 lit, 2 done.
    tour: [0, 0, 0, 0, 0],
    tourStep: 0,
    // Rollover lanes spelling RAMEN.
    lanes: { R: false, A: false, M: false, E: false, N: false },
    lanesDone: 0,
    // Locks and multiballs.
    locks: 0,
    multiball: null, // 'steam' | 'festival' | null
    jackpotLit: false,
    wizard: false,
    wizardTime: 0,
    wizardLit: false,
    // Whiff-stepping multiplier: up on aimed shots, down on a whiff.
    multiplier: 1,
    hitsSinceFlipper: 0,
    // Bank vs risk: banked is safe, atRisk rides the chili rail.
    banked: 0,
    atRisk: 0,
    unbankedTickets: 0,
    orderLog: [],
    // Skill shot.
    skillTier: 0,
    skillAwarded: false,
    // Bumpers, spinner, rides.
    bumpers: [{ cool: 0, flash: 0 }, { cool: 0, flash: 0 }, { cool: 0, flash: 0 }],
    spinnerAngle: 0,
    spinnerVel: 0,
    spinnerCool: 0,
    ride: null,
    rideBall: null,
    rideCounts: { lantern: 0, broth: 0, master: 0 },
    // Slingshots.
    slingL: { cool: 0, flash: 0 },
    slingR: { cool: 0, flash: 0 },
    // Counter and chili targets in the lower half.
    counterHit: 0,
    chiliHit: 0,
    bankCool: {},
    // Tilt and nudge.
    tilt: 0,
    tiltLocked: 0,
    nudges: 0,
    // Transients.
    banner: null,
    particles: [],
    popups: [],
    pendingServe: false,
    bonus: null,
    systemsTouched: {},
    onAllRails: null,
  };
}

export function allBalls(s) {
  const list = [];
  if (s.ball) list.push(s.ball);
  for (const b of s.balls) list.push(b);
  return list;
}
