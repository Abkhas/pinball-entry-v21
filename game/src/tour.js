// The alley tour: five stops along a brass rail — COUNTER, STOVE,
// LANTERN ROW, NOODLE CART, MASTER'S BOWL. Tickets earned from the rails
// light the next stop, and every lit stop changes a rule mid-ball AND
// raises rail payouts. The five stops ARE the five-rung ladder, and their
// lamps are the visible climb.
import { TOUR_STOPS, PTS } from './config.js';
import { addScore, setBanner } from './scoring.js';

// What each lit stop does. Index = stop number (0-based).
const STOP_RULES = [
  'MULTIPLIER STEP +1',
  'MAGNET ASSIST ON',
  'RAIL PAYOUTS +25%',
  'EXTRA BALL LIT',
  'JACKPOT WINDOW OPEN',
];

export function stopRule(i) {
  return STOP_RULES[i] ?? '';
}

export function lightNextStop(s) {
  if (s.tourStep >= TOUR_STOPS.length) return false;
  const i = s.tourStep;
  s.tour[i] = 1;
  s.tourStep += 1;
  const pts = PTS.tourStop * s.multiplier;
  addScore(s, pts, 'tour', `TOUR: ${TOUR_STOPS[i]} +${pts.toLocaleString('en-US')}`);
  setBanner(s, `TOUR STOP ${s.tourStep}/5: ${TOUR_STOPS[i]} — ${STOP_RULES[i]}`);
  // Rule changes that take effect the moment the stop lights.
  if (i === 0) s.multiplier = Math.min(8, s.multiplier + 1);
  if (i === 3) s.extraBallLit = true;
  if (i === 4) s.wizardLit = true;
  s.systemsTouched.tour = (s.systemsTouched.tour ?? 0) + pts;
  return true;
}

// A stop is "done" (level 2) when its rule has paid out in play; the
// renderer shows done stops with a brighter lamp.
export function markStopDone(s, i) {
  if (s.tour[i] === 1) s.tour[i] = 2;
}
