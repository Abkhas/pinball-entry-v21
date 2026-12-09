// Nudge and tilt: the player can nudge the table, but too much nudging
// in a short window locks the flippers and the table tilts. The tilt
// meter on the HUD shows how close the table is to tilting.
import { clamp } from './vec.js';

const TILT_MAX = 3;
const TILT_DECAY = 0.25; // per second
const LOCK_SECONDS = 2;

export function nudge(s, dx, dy) {
  if (s.tiltLocked > 0) return;
  s.nudges += 1;
  s.tilt = clamp(s.tilt + 1, 0, TILT_MAX);
  for (const b of [s.ball, ...s.balls]) {
    if (!b) continue;
    b.vx += dx * 260;
    b.vy += dy * 160;
  }
  if (s.tilt >= TILT_MAX) {
    s.tiltLocked = LOCK_SECONDS;
    s.banner = { text: 'TILT — FLIPPERS DEAD', until: s.time + LOCK_SECONDS };
  }
}

export function tiltStep(s, dt) {
  if (s.tiltLocked > 0) s.tiltLocked = Math.max(0, s.tiltLocked - dt);
  s.tilt = Math.max(0, s.tilt - TILT_DECAY * dt);
}
