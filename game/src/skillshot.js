// The three-tier skill shot: the tier is set by the launch charge, and
// the award lands on the first rollover-line crossing after launch. The
// top tier pays the most and lights a ticket target; the tier lamps on the
// plunger lane wall show which tier the launch earned.
import { PTS } from './config.js';
import { addScore } from './scoring.js';

const TIER_POINTS = { 1: PTS.skillTier1, 2: PTS.skillTier2, 3: PTS.skillTier3 };
const TIER_NAMES = { 1: 'SHORT', 2: 'MEDIUM', 3: 'FULL' };

export function awardSkillShot(s) {
  if (s.skillAwarded || !s.launched) return false;
  s.skillAwarded = true;
  const tier = s.skillTier || 1;
  const points = TIER_POINTS[tier] * s.multiplier;
  addScore(s, points, 'skill-shot', `SKILL SHOT ${TIER_NAMES[tier]} +${points.toLocaleString('en-US')}`);
  // A full launch lights the first unlit ticket target on the NOODLE rail.
  if (tier === 3) {
    const rail = s.tickets.NOODLE;
    const i = rail.findIndex((v) => v === 0);
    if (i >= 0) {
      rail[i] = 1;
      s.popups.push({ x: 300, y: 640, text: 'NOODLE LIT', until: s.time + 1.5 });
    }
  }
  return true;
}
