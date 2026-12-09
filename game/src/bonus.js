// The end-of-game bonus: a real breakdown, per system, that sums exactly.
// Every point the game awards passes through addScore with a system key,
// so systemsTouched partitions the score exactly. The breakdown shows the
// top five systems by value plus an OTHER line for the rest, and the
// proof screen prints the equation that ties the lines to the total.
import { fmt } from './text.js';

const SYSTEM_LABELS = {
  jackpot: 'STEAM JACKPOT',
  tour: 'ALLEY TOUR',
  ride: 'LANTERN RAMP',
  bank: 'ORDERS FILLED',
  spinner: 'CHILI SPICE',
  lane: 'RAMEN LANES',
  bumper: 'STEAM BUMPERS',
  sling: 'SLINGSHOTS',
  lock: 'BOWL LOCKS',
  'skill-shot': 'SKILL SHOTS',
  wizard: "MASTER'S BOWL",
  multiball: 'MULTIBALLS',
};

export function computeBonus(s) {
  const entries = Object.entries(s.systemsTouched)
    .map(([key, value]) => ({ key, label: SYSTEM_LABELS[key] ?? key.toUpperCase(), value: Math.round(value) }))
    .filter((e) => e.value > 0)
    .sort((a, b) => b.value - a.value);
  const top = entries.slice(0, 5);
  const rest = entries.slice(5);
  const otherValue = rest.reduce((sum, e) => sum + e.value, 0);
  const lines = top.map((e) => ({ label: e.label, value: e.value }));
  if (otherValue > 0) {
    lines.push({ label: 'OTHER SHOTS', value: otherValue });
  }
  const total = lines.reduce((sum, l) => sum + l.value, 0);
  return { lines, total };
}

export function bonusEquation(bonus) {
  if (!bonus || bonus.lines.length === 0) return 'NO BONUS EARNED';
  const parts = bonus.lines.map((l) => fmt(l.value)).join(' + ');
  return `${parts} = ${fmt(bonus.total)}`;
}
