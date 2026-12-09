// The chili spinner on the broth pot: a physical vane the ball pushes
// around. Each full turn brews SPICE; spice multiplies BROTH payouts and
// broth raises ticket values, so the two economies feed each other in
// both directions. The spinner also feeds the FEED cross-bonus.
import { PTS } from './config.js';
import { SPINNER } from './layout.js';
import { addScore } from './scoring.js';
import { registerHit } from './multiplier.js';

export function ballThroughSpinner(s, b) {
  const d = Math.hypot(b.x - SPINNER.x, b.y - SPINNER.y);
  if (d > SPINNER.r + b.r + 6) return;
  if (s.spinnerCool > 0) return;
  // The ball pushes the vane: spin direction follows which side it hits.
  const side = b.x >= SPINNER.x ? 1 : -1;
  s.spinnerVel += side * 2.2;
  s.spinnerCool = 0.08;
  const pts = PTS.spinner * s.multiplier;
  addScore(s, pts, 'spinner', `CHILI SPIN +${pts.toLocaleString('en-US')}`);
  s.spice = Math.min(9, s.spice + 1);
  s.feed = 1 + Math.floor(s.spice / 3);
  registerHit(s);
  s.systemsTouched.spinner = (s.systemsTouched.spinner ?? 0) + pts;
}

export function spinnerStep(s, dt) {
  s.spinnerAngle += s.spinnerVel * dt;
  s.spinnerVel *= Math.pow(0.2, dt); // friction settles the vane
  if (Math.abs(s.spinnerVel) < 0.01) s.spinnerVel = 0;
}
