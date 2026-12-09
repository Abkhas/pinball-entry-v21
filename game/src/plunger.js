// The plunger: hold to charge, release to launch. Charge maps to launch
// speed; a full charge reaches the orbit over the dome, a weak one drops
// the ball into the lanes. Strong enough by construction: full charge
// clears the dome with margin.
import { PLUNGER_X, PLUNGER_TOP, PLUNGER_BOTTOM } from './config.js';

const CHARGE_RATE = 1.4; // per second held
const LAUNCH_BASE = 900;
const LAUNCH_FULL = 2350;

export function plungerStep(s, dt, held) {
  if (!s.plunger.ballReady || !s.ball) return;
  if (held) {
    s.plunger.charge = Math.min(1, s.plunger.charge + CHARGE_RATE * dt);
    s.ball.x = PLUNGER_X;
    s.ball.y = PLUNGER_BOTTOM - 8;
    s.ball.vx = 0;
    s.ball.vy = 0;
    return;
  }
  if (s.plunger.charge <= 0) return;
  const c = s.plunger.charge;
  s.ball.vy = -(LAUNCH_BASE + (LAUNCH_FULL - LAUNCH_BASE) * c);
  s.ball.vx = 0;
  s.plunger.ballReady = false;
  s.plunger.charge = 0;
  s.launched = true;
  s.skillTier = c >= 0.85 ? 3 : c >= 0.5 ? 2 : 1;
  s.skillAwarded = false;
}

export function ballInLane(s) {
  const b = s.ball;
  if (!b) return false;
  return b.x > 802 && b.y > PLUNGER_TOP && b.y < PLUNGER_BOTTOM;
}
