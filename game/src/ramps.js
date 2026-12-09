// The three rail rides: LANTERN RAMP, BROTH ramp and the MASTER'S rail.
// Each is a real ride with state, not a sensor: the ball is captured at
// the entrance, follows the rail path, and drops back into play at the
// exit with a push. The lantern ramp banks tickets each pass and pays the
// LANTERN BONUS on the third ride; the broth ramp brews spice; the
// master's rail banks a tour step and lights the wizard path.
import { PTS } from './config.js';
import { RAMP_ENTRANCES, RIDE_PATHS } from './layout.js';
import { pathPoint } from './vec.js';
import { addScore, setBanner, logOrder } from './scoring.js';
import { registerHit } from './multiplier.js';
import { lightNextStop } from './tour.js';

export function tryCapture(s, kind, b) {
  if (s.ride) return false;
  s.ride = { kind, t: 0, seconds: RIDE_PATHS[kind].seconds };
  s.rideBall = b;
  b.vx = 0;
  b.vy = 0;
  return true;
}

export function rideBallPos(s) {
  if (!s.ride) return null;
  const path = RIDE_PATHS[s.ride.kind];
  return pathPoint(path.pts, s.ride.t / s.ride.seconds);
}

export function stepRide(s, dt) {
  if (!s.ride) return;
  s.ride.t += dt;
  const path = RIDE_PATHS[s.ride.kind];
  const pos = pathPoint(path.pts, s.ride.t / s.ride.seconds);
  const b = s.rideBall ?? s.ball;
  if (b) {
    b.x = pos.x;
    b.y = pos.y;
    b.vx = pos.tx * 500;
    b.vy = pos.ty * 500;
    b.trail.push({ x: b.x, y: b.y });
    if (b.trail.length > 14) b.trail.shift();
  }
  if (s.ride.t < s.ride.seconds) return;
  // Ride over: drop the ball at the exit with a push, then pay the ride.
  const kind = s.ride.kind;
  s.ride = null;
  if (b) {
    b.x = path.exit.x;
    b.y = path.exit.y;
    b.vx = path.exit.vx;
    b.vy = path.exit.vy;
  }
  payRide(s, kind);
}

function payRide(s, kind) {
  if (kind === 'lantern') {
    s.rideCounts.lantern += 1;
    const pts = PTS.lanternRide * s.multiplier;
    addScore(s, pts, 'ride', `LANTERN RAMP +${pts.toLocaleString('en-US')}`);
    logOrder(s, 'LANTERN RAMP', pts);
    s.unbankedTickets += 1;
    s.atRisk += pts;
    if (s.rideCounts.lantern % 3 === 0) {
      const bonus = PTS.lanternBonus * s.multiplier;
      addScore(s, bonus, 'ride', `LANTERN BONUS +${bonus.toLocaleString('en-US')}`);
      setBanner(s, 'LANTERN BONUS — THIRD RIDE PAYS');
    }
  } else if (kind === 'broth') {
    s.rideCounts.broth += 1;
    const pts = PTS.brothRide * (1 + s.spice) * s.multiplier;
    addScore(s, pts, 'ride', `BROTH RAMP +${pts.toLocaleString('en-US')}`);
    logOrder(s, 'BROTH RAMP', pts);
    s.spice = Math.min(9, s.spice + 1);
    s.feed = 1 + Math.floor(s.spice / 3);
    s.unbankedTickets += 1;
    s.atRisk += pts;
  } else {
    s.rideCounts.master += 1;
    const pts = PTS.masterRide * s.multiplier;
    addScore(s, pts, 'ride', `MASTER'S RAIL +${pts.toLocaleString('en-US')}`);
    logOrder(s, "MASTER'S RAIL", pts);
    lightNextStop(s);
    s.wizardLit = s.tourStep >= 5;
    if (s.wizardLit) setBanner(s, "MASTER'S BOWL LIT — WIZARD READY");
  }
  registerHit(s);
}

export function entranceFor(kind) {
  return RAMP_ENTRANCES[kind];
}
