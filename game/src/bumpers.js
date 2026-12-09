// The three steam bumpers under the ramen bowl. A hit pays, flashes the
// bumper, and steps the whiff multiplier down if the ball arrived without
// a flipper touch in between (a whiff). The conductor owns the sound.
import { PTS } from './config.js';
import { addScore } from './scoring.js';

export function onBumperHit(s, index) {
  const pts = PTS.bumper * s.multiplier;
  addScore(s, pts, 'bumper', `STEAM +${pts.toLocaleString('en-US')}`);
  s.bumpers[index].flash = 1;
  s.systemsTouched.bumper = (s.systemsTouched.bumper ?? 0) + pts;
}

export function bumperStep(s, dt) {
  for (const b of s.bumpers) b.flash = Math.max(0, b.flash - dt * 3);
}
