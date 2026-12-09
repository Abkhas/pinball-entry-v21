// The proof document: a rich ledger, not a number chase. It tells the
// story of how the score was won — named lines, the exact arithmetic with
// an explicit equation tying the lines to the total — and a five-row
// high-score table with YOU chasing a named rival.
import { W, H } from './config.js';
import { label, labelLeft, fmt } from './text.js';
import { bonusEquation } from './bonus.js';

export function drawProof(ctx, s, scores) {
  ctx.fillStyle = '#14102b';
  ctx.fillRect(0, 0, W, H);
  // Paper document.
  ctx.save();
  ctx.fillStyle = '#fff6e0';
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.rect(60, 60, 780, 1280);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  const ink = '#1c1230';
  label(ctx, 'RAMEN ALLEY', 450, 130, 44, ink);
  label(ctx, 'HOW THE SCORE WAS WON', 450, 180, 18, '#8f1d12');
  // Story lines: the bonus breakdown, which sums exactly to the total.
  const bonus = s.bonus ?? { lines: [], total: s.score };
  let y = 250;
  labelLeft(ctx, 'THE NIGHT’S WORK', 110, y, 16, '#8f1d12');
  y += 40;
  for (const line of bonus.lines) {
    labelLeft(ctx, line.label, 110, y, 20, ink);
    ctx.save();
    ctx.fillStyle = ink;
    ctx.font = '700 20px "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(fmt(line.value), 790, y);
    ctx.restore();
    y += 36;
  }
  // Divider.
  ctx.save();
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(110, y + 6);
  ctx.lineTo(790, y + 6);
  ctx.stroke();
  ctx.restore();
  y += 44;
  labelLeft(ctx, 'TOTAL', 110, y, 26, ink);
  ctx.save();
  ctx.fillStyle = '#8f1d12';
  ctx.font = '700 26px "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(fmt(bonus.total), 790, y);
  ctx.restore();
  y += 56;
  // The explicit equation.
  label(ctx, bonusEquation(bonus), 450, y, 17, '#5a341d');
  y += 60;
  labelLeft(ctx, 'THE NIGHT IN NUMBERS', 110, y, 16, '#8f1d12');
  y += 36;
  const facts = [
    `ORDERS FILLED ${s.orders} OF 6 — EACH ONE RAISED THE NEXT PAYOUT`,
    `TOUR STOPS LIT ${s.tourStep} OF 5 — COUNTER TO MASTER'S BOWL`,
    `SPICE BREWED ${s.spice} — FEED x${s.feed} ON EVERY TICKET`,
    `BANKED SAFE ${fmt(s.banked)} — AT RISK FORFEITED ${fmt(s.lastForfeit ?? 0)} ON THE LAST DRAIN`,
    `BALLS PLAYED 3 — THE ORDERS STAYED ON THE COUNTER ACROSS EVERY DRAIN`,
  ];
  for (const f of facts) {
    labelLeft(ctx, f, 110, y, 15, ink);
    y += 30;
  }
  y += 24;
  // High-score table.
  labelLeft(ctx, 'TOP SCORES', 110, y, 16, '#8f1d12');
  y += 36;
  const rows = (scores ?? []).slice(0, 5);
  rows.forEach((row, i) => {
    const you = row.name === 'YOU';
    labelLeft(ctx, `${i + 1}. ${row.name}`, 110, y, 20, you ? '#8f1d12' : ink);
    ctx.save();
    ctx.fillStyle = you ? '#8f1d12' : ink;
    ctx.font = '700 20px "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(fmt(row.score), 790, y);
    ctx.restore();
    y += 34;
  });
  y += 20;
  const youRow = rows.findIndex((r) => r.name === 'YOU');
  if (youRow > 0) {
    label(ctx, `YOU ARE ${fmt(rows[0].score - rows[youRow].score)} BEHIND ${rows[0].name} — ONE MORE BOWL CLOSES THE GAP`, 450, y, 15, '#8f1d12');
  } else {
    label(ctx, 'YOU HOLD THE TOP OF THE ALLEY — DEFEND IT', 450, y, 15, '#8f1d12');
  }
  y += 60;
  label(ctx, 'PRESS ENTER TO PLAY AGAIN', 450, y, 16, '#5a341d');
}
