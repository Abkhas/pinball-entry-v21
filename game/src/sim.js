// The autopilot: plays the real game so staged screenshots and the
// playtest are frames a short game really produces. It plunges hard for
// the top skill tier, flips the flipper under a falling ball, and banks
// the tickets when the at-risk pile is worth protecting.
import { ballOnFlipper } from './flippers.js';
import { bankNow } from './economy.js';

export function createBot() {
  return {
    step(s, dt) {
      const b = s.ball;
      const out = { left: false, right: false, plunge: false, burst: false, bank: false };
      if (!b) return out;
      // Plunger: hold until the charge reaches the top tier, then release.
      if (s.plunger.ballReady) {
        if (s.plunger.charge < 0.9) out.plunge = true;
        return out;
      }
      // Flippers: flip the side the falling ball is coming down on.
      if (b.vy > 0 && b.y > 1020) {
        if (b.x < 450) out.left = true;
        else out.right = true;
      }
      if (ballOnFlipper(b, s.flipperL)) out.left = true;
      if (ballOnFlipper(b, s.flipperR)) out.right = true;
      // Bank a fat at-risk pile before it can drain away.
      if (s.atRisk > 60000) out.bank = true;
      return out;
    },
  };
}
