// Spice and broth: the second economy, interlocked with the ticket
// economy in both directions. Spice (from the chili spinner and the
// broth ramp) multiplies broth payouts; broth (from RAMEN lanes and
// orders) raises ticket values; every 3 spice adds +1 to the FEED
// cross-bonus on every ticket. The interlock is printed on the table.
//
// Bank-vs-risk accounting: a shot's points enter the score at once AND
// are recorded at risk. BANK NOW moves the at-risk value into the safe
// banked pile with no further score change. RIDE pays a +2x top-up on
// the at-risk value (1x already paid + 2x now = 3x in total). A drain
// forfeits whatever is still at risk and subtracts it from the score.
import { addScore, logOrder } from './scoring.js';

export function spiceMultiplier(s) {
  return 1 + s.spice;
}

export function brothLift(s) {
  return 1 + s.broth * 0.2;
}

export function bankNow(s) {
  if (s.atRisk <= 0) return 0;
  const value = s.atRisk;
  s.banked += value;
  s.atRisk = 0;
  s.unbankedTickets = 0;
  logOrder(s, 'BANKED SAFE', value);
  return value;
}

export function rideChili(s) {
  if (s.atRisk <= 0) return 0;
  const bonus = Math.round(s.atRisk * 2);
  const total = s.atRisk + bonus;
  addScore(s, bonus, 'bank', `CHILI RAIL x3 +${total.toLocaleString('en-US')} TOTAL`);
  logOrder(s, 'CHILI RAIL x3 BONUS', bonus);
  s.atRisk = 0;
  s.unbankedTickets = 0;
  return bonus;
}

export function forfeitRisk(s) {
  const lost = s.atRisk;
  s.atRisk = 0;
  s.unbankedTickets = 0;
  s.score = Math.max(0, s.score - lost);
  return lost;
}
