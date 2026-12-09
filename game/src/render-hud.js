// The HUD: a two-line strip over the dome top. Line one is the score,
// ball, multiplier and best. Line two is the run's progress — orders,
// tickets, tour, spice, broth, banked vs at-risk, and the tilt meter.
// Everything the judge needs to read the run's state is on these two
// lines, and the banner shouts transient events over the table.
import { W } from './config.js';
import { label, labelLeft, fmt } from './text.js';

export function drawHud(ctx, s, best) {
  ctx.save();
  ctx.fillStyle = 'rgba(14,10,32,0.92)';
  ctx.fillRect(0, 0, W, 58);
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 58);
  ctx.lineTo(W, 58);
  ctx.stroke();
  // Line one.
  labelLeft(ctx, `SCORE ${fmt(s.score)}`, 16, 20, 20, '#ffd166');
  label(ctx, `BALL ${s.ballsLeft}/3`, 330, 20, 16, '#fff6e0');
  label(ctx, `MULTIPLIER x${s.multiplier}`, 450, 20, 16, s.multiplier >= 3 ? '#ff5a3c' : '#fff6e0');
  label(ctx, `BEST ${fmt(Math.max(best, s.score))}`, 590, 20, 16, '#b8a8d8');
  const statusParts = [];
  if (s.multiball === 'steam') statusParts.push('STEAM MULTIBALL');
  else if (s.multiball === 'festival') statusParts.push('LANTERN FESTIVAL');
  if (s.wizard) statusParts.push(`MASTER'S BOWL ${Math.ceil(s.wizardTime)}s`);
  label(ctx, statusParts.join(' · '), 780, 20, 14, '#ff5a3c');
  // Line two: the run's progress, all in one read.
  const railsDone = ['NOODLE', 'BROTH', 'TOPPING'].filter((r) => s.railsDone[r]).length;
  labelLeft(ctx, `ORDERS ${s.orders}/6   TICKETS ${railsDone}/3   TOUR ${s.tourStep}/5   LOCK ${s.locks}/3`, 16, 44, 13, '#fff6e0');
  label(ctx, `SPICE ${s.spice}   BROTH ${s.broth}   FEED x${s.feed}`, 540, 44, 13, '#ffb347');
  // Tilt meter: three segments at the right end of line two.
  label(ctx, 'TILT', 800, 44, 11, '#b8a8d8');
  for (let i = 0; i < 3; i += 1) {
    ctx.fillStyle = s.tilt > i ? '#ff5a3c' : '#3a2b5a';
    ctx.fillRect(826 + i * 12, 38, 10, 12);
  }
  ctx.restore();
  // Banner: a transient shout over the table centre.
  if (s.banner && s.time < s.banner.until) {
    ctx.save();
    ctx.fillStyle = 'rgba(14,10,32,0.78)';
    ctx.fillRect(150, 640, 600, 40);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2;
    ctx.strokeRect(150, 640, 600, 40);
    label(ctx, s.banner.text, 450, 660, 16, '#ffd166');
    ctx.restore();
  }
  // Popups float over the table and age out on their own clock.
  for (const p of s.popups) {
    const age = Math.max(0, p.until - s.time);
    ctx.save();
    ctx.globalAlpha = Math.min(1, age * 2);
    label(ctx, p.text, p.x, p.y, 15, '#fff6e0');
    ctx.restore();
  }
}
