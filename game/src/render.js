// The render conductor: one draw call paints the table, the rails, the
// hardware, the balls, the particles and the HUD — or the proof document
// when the game is over. The canvas is the table: 900 by 1400, scaled by
// CSS to fit the window, so a screenshot is always the whole table.
import { W, H } from './config.js';
import { drawTable } from './render-table.js';
import { drawLower } from './render-lower.js';
import { drawRamps } from './render-ramps.js';
import { drawFlippers } from './render-flippers.js';
import { drawBall } from './render-ball.js';
import { drawHud } from './render-hud.js';
import { drawProof } from './render-proof.js';
import { allBalls } from './state.js';
import { label } from './text.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PROOF = 'proof';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = W;
  canvas.height = H;

  function drawTitle(s) {
    drawTable(ctx, s, s.time);
    drawLower(ctx, s, s.time);
    drawRamps(ctx, s);
    drawFlippers(ctx, s);
    ctx.save();
    ctx.fillStyle = 'rgba(14,10,32,0.55)';
    ctx.fillRect(0, 560, 900, 240);
    ctx.restore();
    label(ctx, 'RAMEN ALLEY', 450, 620, 52, '#ffd166');
    label(ctx, 'A LANTERN-LIT NOODLE STREET AT NIGHT', 450, 668, 16, '#f5f0e6');
    label(ctx, 'Z / LEFT FLIPPER      / / RIGHT FLIPPER', 450, 716, 16, '#fff6e0');
    label(ctx, 'SPACE TO PLUNGE — PRESS SPACE TO START', 450, 752, 16, '#ffb347');
  }

  return {
    draw(s, screen, best, scores) {
      ctx.clearRect(0, 0, W, H);
      if (screen === SCREEN_PROOF) {
        drawProof(ctx, s, scores);
        return;
      }
      if (screen === SCREEN_TITLE) {
        drawTitle(s);
        return;
      }
      drawTable(ctx, s, s.time);
      drawLower(ctx, s, s.time);
      drawRamps(ctx, s);
      drawFlippers(ctx, s);
      for (const b of allBalls(s)) drawBall(ctx, b, b.trail);
      for (const p of s.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      drawHud(ctx, s, best);
    },
  };
}
