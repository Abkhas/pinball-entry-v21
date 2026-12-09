// Order tickets: three rails (NOODLE, BROTH, TOPPING) of three targets
// each. Hitting a target lights it and pays; completing a rail fills an
// ORDER, and each completed order raises the next order's payout — the
// economy visibly compounds. Completing all three rails at once starts
// the LANTERN FESTIVAL multiball. The FEED indicator shows the cross-bonus
// from spice: every 3 spice adds +1 to the ticket value multiplier.
import { PTS, RAILS } from './config.js';
import { addScore, setBanner, logOrder } from './scoring.js';
import { registerHit } from './multiplier.js';
import { lightNextStop } from './tour.js';

export function ticketValue(s) {
  // Base order value, compounded per completed order, lifted by broth,
  // and multiplied by the FEED cross-bonus from spice.
  return Math.round(s.orderValue * (1 + s.broth * 0.2) * s.feed);
}

export function hitBankTarget(s, rail, i) {
  if (s.tickets[rail][i]) return false;
  s.tickets[rail][i] = 1;
  const pts = PTS.bankTarget * s.multiplier;
  addScore(s, pts, 'bank', `${rail} +${pts.toLocaleString('en-US')}`);
  logOrder(s, `${rail} TARGET`, pts);
  registerHit(s);
  s.unbankedTickets += 1;
  s.atRisk += pts;
  if (s.tickets[rail].every(Boolean)) completeRail(s, rail);
  return true;
}

function completeRail(s, rail) {
  s.railsDone[rail] = true;
  const value = ticketValue(s) * s.multiplier;
  s.orders += 1;
  s.orderValue = Math.round(s.orderValue * 1.25);
  addScore(s, value, 'bank', `${rail} RAIL — ORDER ${s.orders} FILLED +${value.toLocaleString('en-US')}`);
  logOrder(s, `${rail} ORDER ${s.orders}`, value);
  setBanner(s, `${rail} RAIL COMPLETE — ORDER ${s.orders} FILLED`);
  // Tickets from rails light the next tour stop.
  lightNextStop(s);
  if (RAILS.every((r) => s.railsDone[r])) {
    if (s.onAllRails) s.onAllRails();
    for (const r of RAILS) {
      s.railsDone[r] = false;
      s.tickets[r] = [0, 0, 0];
    }
  }
}
