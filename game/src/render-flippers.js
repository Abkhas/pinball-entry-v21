// Flippers and slingshots: thick outlined capsules with a visible snap,
// and rounded 3D slingshot hardware with posts and a lamp glow — never
// flat wedges. The flipper angle comes from the physics step, so the
// drawing always matches the collision capsule.
import { FLIPPER_LEN, FLIPPER_R } from './config.js';
import { SLING_L, SLING_R } from './layout.js';
import { flipperTip } from './flippers.js';
import { lampColor, lampGlow } from './palette.js';

function drawFlipper(ctx, f, color) {
  const tip = flipperTip(f);
  ctx.save();
  ctx.strokeStyle = '#1c1230';
  ctx.lineWidth = FLIPPER_R * 2 + 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(f.px, f.py);
  ctx.lineTo(tip.x, tip.y);
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = FLIPPER_R * 2;
  ctx.beginPath();
  ctx.moveTo(f.px, f.py);
  ctx.lineTo(tip.x, tip.y);
  ctx.stroke();
  // Pivot cap.
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(f.px, f.py, FLIPPER_R * 0.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSling(ctx, sling, flash) {
  const pts = sling.pts;
  ctx.save();
  // Body: a rounded 3D wedge with a brass edge and a red face.
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  const g = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[2][0], pts[2][1]);
  g.addColorStop(0, flash > 0 ? '#ff8a6a' : '#c22a1e');
  g.addColorStop(1, '#7a150c');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.stroke();
  // Inner face line for depth.
  ctx.strokeStyle = 'rgba(255,246,224,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pts[0][0] + 8, pts[0][1] + 8);
  ctx.lineTo(pts[1][0] - 8, pts[1][1] - 8);
  ctx.stroke();
  // Post.
  ctx.fillStyle = '#c9973f';
  ctx.beginPath();
  ctx.arc(sling.post.x, sling.post.y, sling.post.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5a341d';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Lamp glow.
  const glow = lampGlow(flash > 0 ? 3 : 2);
  ctx.globalAlpha = glow;
  ctx.fillStyle = lampColor(flash > 0 ? 3 : 2);
  ctx.beginPath();
  ctx.arc(sling.lamp.x, sling.lamp.y, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = lampColor(flash > 0 ? 3 : 2);
  ctx.beginPath();
  ctx.arc(sling.lamp.x, sling.lamp.y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawFlippers(ctx, s) {
  drawSling(ctx, SLING_L, s.slingL.flash);
  drawSling(ctx, SLING_R, s.slingR.flash);
  drawFlipper(ctx, s.flipperL, '#e23b2e');
  drawFlipper(ctx, s.flipperR, '#e23b2e');
}
