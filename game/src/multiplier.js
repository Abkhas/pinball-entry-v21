// The whiff-stepping multiplier: it steps UP on aimed shots (a target,
// lane, ramp or spinner hit after a flipper touch) and DOWN on a whiff
// (the ball reaching a flipper without hitting anything since the last
// flip). Never a hidden-timer decay — the player can always read why it
// moved. Caps at x8, floor x1.
export function registerHit(s) {
  s.hitsSinceFlipper += 1;
  if (s.hitsSinceFlipper >= 3 && s.multiplier < 8) {
    s.multiplier += 1;
    s.hitsSinceFlipper = 0;
    s.popups.push({ x: 450, y: 1150, text: `MULTIPLIER x${s.multiplier}`, until: s.time + 1.2 });
  }
}

export function onFlipperTouch(s) {
  if (s.hitsSinceFlipper === 0) {
    // A whiff: the ball came back to a flipper having hit nothing.
    if (s.multiplier > 1) {
      s.multiplier -= 1;
      s.popups.push({ x: 450, y: 1180, text: 'WHIFF — MULTIPLIER DOWN', until: s.time + 1.2 });
    }
  }
  s.hitsSinceFlipper = 0;
}
