// The drain: what survives and what does not. Orders stay on the
// counter across a drain (the fairness rule, printed on the table), the
// tour keeps its lit stops, and the banked pile is safe. What is lost:
// the unbanked at-risk value, the multiball, the wizard clock, and the
// per-ball progress (lanes, rails, spice stays — spice is brewed, not
// served). The bonus is computed here and the next ball is served.
import { forfeitRisk } from './economy.js';
import { computeBonus } from './bonus.js';

export function onDrain(s, serveBall) {
  const lost = forfeitRisk(s);
  s.lastForfeit = lost;
  s.multiball = null;
  s.jackpotLit = false;
  s.wizard = false;
  s.wizardTime = 0;
  s.balls = [];
  s.ride = null;
  s.lanes = { R: false, A: false, M: false, E: false, N: false };
  s.tickets = { NOODLE: [0, 0, 0], BROTH: [0, 0, 0], TOPPING: [0, 0, 0] };
  s.railsDone = { NOODLE: false, BROTH: false, TOPPING: false };
  s.multiplier = 1;
  s.bonus = computeBonus(s);
  s.ballsLeft -= 1;
  if (s.ballsLeft <= 0) {
    return { over: true, bonus: s.bonus, lost };
  }
  s.pendingServe = true;
  return { over: false, bonus: s.bonus, lost };
}
