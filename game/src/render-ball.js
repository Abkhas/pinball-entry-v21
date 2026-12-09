// The dumpling ball: a glowing white ball with a light trail, a shadow
// and a frozen +value popup beside it — the brightest object on the
// table, big and findable in under a second at thumbnail size in every
// shot. The trail is a 3-segment curve behind the ball's motion.
import { PALETTE } from './palette.js';

export function drawBall(ctx, b, trail) {
  // Shadow on the felt below the ball.
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.ellipse(b.x + 4, b.y + b.r + 4, b.r * 0.9, b.r * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Trail: three fading segments behind the ball.
  if (trail && trail.length > 1) {
    for (let i = 0; i < trail.length; i += 1) {
      const p = trail[i];
      const f = 1 - i / trail.length;
      ctx.save();
      ctx.globalAlpha = 0.45 * f;
      ctx.fillStyle = '#fff6e0';
      ctx.beginPath();
      ctx.arc(p.x, p.y, b.r * (0.5 + 0.5 * f), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  // The ball itself: a bright white dumpling with a hot core.
  const g = ctx.createRadialGradient(b.x - 5, b.y - 6, 2, b.x, b.y, b.r + 2);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.55, '#fff6e0');
  g.addColorStop(1, '#e8c98a');
  ctx.save();
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Dumpling pleat: a small crescent on the ball.
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(b.x, b.y - 2, b.r * 0.55, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.restore();
}
