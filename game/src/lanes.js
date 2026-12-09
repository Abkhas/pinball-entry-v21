// Rollover lanes spelling RAMEN in an arc under the bowl. Lighting all
// five raises the broth level and relights the lanes; each lit lane pays
// and steps the multiplier up (an aimed shot, never a whiff).
import { PTS } from './config.js';
import { LANES } from './layout.js';
import { addScore } from './scoring.js';
import { registerHit } from './multiplier.js';

export function laneStep(s, b) {
  for (const lane of LANES) {
    if (s.lanes[lane.key]) continue;
    if (Math.hypot(b.x - lane.x, b.y - lane.y) > lane.r + b.r) continue;
    s.lanes[lane.key] = true;
    const pts = PTS.lane * s.multiplier;
    addScore(s, pts, 'lane', `RAMEN ${lane.key} +${pts.toLocaleString('en-US')}`);
    registerHit(s);
    if (Object.values(s.lanes).every(Boolean)) {
      s.lanesDone += 1;
      s.broth = Math.min(9, s.broth + 1);
      addScore(s, 10000 * s.multiplier, 'lane', 'RAMEN COMPLETE — BROTH +1');
      s.banner = { text: 'RAMEN COMPLETE — BROTH LEVEL UP', until: s.time + 2 };
      for (const k of Object.keys(s.lanes)) s.lanes[k] = false;
    }
  }
}
