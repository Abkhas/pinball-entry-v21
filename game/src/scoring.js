// Scoring: every point enters here, so the HUD, the order log and the
// proof ledger can never disagree about what a shot paid. Popups float
// over the table; the order log keeps the last four paid lines as a
// receipt frozen on the cover.
import { fmt } from './text.js';

export function addScore(s, pts, system, label) {
  if (pts > 0) {
    s.score += pts;
    s.systemsTouched[system] = (s.systemsTouched[system] ?? 0) + pts;
  }
  if (label) {
    s.popups.push({ x: 450, y: 1080, text: `+${fmt(pts)}`, until: s.time + 1.2 });
  }
}

export function setBanner(s, text) {
  s.banner = { text, until: s.time + 2.2 };
}

export function logOrder(s, label, value) {
  s.orderLog.unshift({ label, value });
  if (s.orderLog.length > 4) s.orderLog.length = 4;
}

// A popup anchored to a table position (the ball's trail popup on the
// cover, the +value beside the big ball).
export function popupAt(s, x, y, text, seconds = 1.5) {
  s.popups.push({ x, y, text, until: s.time + seconds });
}
