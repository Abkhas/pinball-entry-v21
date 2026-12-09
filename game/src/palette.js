// RAMEN ALLEY palette: warm red lantern + amber wood + steam white over
// deep indigo night. Light levels 0..3 so every lamp reads consistently:
// 0 off, 1 dim, 2 lit, 3 jackpot.
export const PALETTE = {
  night: '#14102b',
  felt: '#221640',
  feltLow: '#1a1032',
  wood: '#7a4a2b',
  woodDark: '#5a341d',
  woodLight: '#a06a3c',
  lantern: '#e23b2e',
  lanternGlow: '#ff6a4d',
  amber: '#ffb347',
  gold: '#ffd166',
  steam: '#f5f0e6',
  broth: '#f2c14e',
  chili: '#ff5a3c',
  jade: '#3ec98f',
  ink: '#1c1230',
  paper: '#fff6e0',
  muted: '#b8a8d8',
};

const LAMP_COLORS = ['#3a2b5a', '#8a6a2a', '#ffd166', '#ff5a3c'];

// Light level 0..3 to a lamp fill colour. Level 3 is the jackpot flare.
export function lampColor(level) {
  const i = Math.max(0, Math.min(3, level | 0));
  return LAMP_COLORS[i];
}

// Glow halo alpha for a lit lamp, by level.
export function lampGlow(level) {
  if (level <= 0) return 0;
  if (level === 1) return 0.18;
  if (level === 2) return 0.45;
  return 0.8;
}
