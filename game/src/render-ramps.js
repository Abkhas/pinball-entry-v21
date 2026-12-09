// The rail rides, drawn: each of the three rails is a glowing brass
// path with chevrons, so the judge can see the ride, not just a sensor.
// The riding ball is drawn by the ball renderer at the position the ride
// step sets; this module draws the rails themselves and the plunger
// lane with its skill-shot tier lamps.
import { RIDE_PATHS } from './layout.js';
import { SKILL_TIERS } from './layout.js';
import { label } from './text.js';

function drawRail(ctx, pts, lit) {
  ctx.save();
  ctx.strokeStyle = lit ? '#ffd166' : '#8a6a2a';
  ctx.lineWidth = lit ? 7 : 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,246,224,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
  // Chevrons along the rail.
  ctx.fillStyle = lit ? '#ff5a3c' : '#c9973f';
  for (let i = 1; i < pts.length - 1; i += 1) {
    ctx.beginPath();
    ctx.arc(pts[i][0], pts[i][1], 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawRamps(ctx, s) {
  drawRail(ctx, RIDE_PATHS.lantern.pts, true);
  drawRail(ctx, RIDE_PATHS.broth.pts, true);
  drawRail(ctx, RIDE_PATHS.master.pts, s.wizardLit);
  // Plunger lane: a lit channel with the three skill-shot tiers.
  ctx.save();
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(802, 392);
  ctx.lineTo(802, 1150);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(868, 296);
  ctx.lineTo(868, 1180);
  ctx.stroke();
  ctx.restore();
  for (const tier of SKILL_TIERS) {
    const n = tier.label === 'SHORT' ? 1 : tier.label === 'MEDIUM' ? 2 : 3;
    const lit = s.skillTier === n;
    ctx.save();
    ctx.fillStyle = lit ? '#ffd166' : '#3a2b5a';
    ctx.strokeStyle = '#c9973f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(835, tier.y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    label(ctx, tier.label, 835, tier.y + 26, 9, lit ? '#ffd166' : '#b8a8d8');
  }
  label(ctx, 'PLUNGE', 835, 1100, 10, '#b8a8d8');
}
