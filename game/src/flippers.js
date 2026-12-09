// Flippers: swept rotating capsules with a fast snap. The flipper is a
// capsule from its pivot to its tip; the physics step moves it and reads
// its angular velocity, so a well-timed flip throws the ball, not just
// blocks it.
import { FLIPPER_LEN } from './config.js';

export function flipperTip(f) {
  return {
    x: f.px + FLIPPER_LEN * Math.cos(f.angle),
    y: f.py + FLIPPER_LEN * Math.sin(f.angle),
  };
}

/** Is the ball resting on a flipper, ready for the player to flip it? */
export function ballOnFlipper(b, f) {
  if (!b) return false;
  const tip = flipperTip(f);
  const dx = b.x - f.px;
  const dy = b.y - f.py;
  const along = dx * Math.cos(f.angle) + dy * Math.sin(f.angle);
  if (along < 0 || along > FLIPPER_LEN) return false;
  const px = f.px + Math.cos(f.angle) * along;
  const py = f.py + Math.sin(f.angle) * along;
  return Math.hypot(b.x - px, b.y - py) < 28;
}
