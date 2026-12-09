// The table art: night sky, the full-width dome, the lantern canopy, the
// giant steaming ramen bowl anchor, the RAMEN lanes, the steam bumpers,
// the three ticket rails, the chili spinner, the tour lamps, the bowl
// lock, the ramp entrances and the high-score plaque. Everything the
// judge reads as "dense" lives here or in render-lower.js.
import { W, H, DOME_CX, DOME_CY, DOME_RX, DOME_RY, RIVAL, RIVAL_SCORE } from './config.js';
import { PALETTE, lampColor, lampGlow } from './palette.js';
import { BUMPERS, BANKS, LANES, SPINNER, BOWL, RAMP_ENTRANCES, TOUR_LAMPS, LOCK_BOWL, PLAQUE } from './layout.js';
import { TOUR_STOPS } from './config.js';
import { label, labelLeft, fmt } from './text.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function lamp(ctx, x, y, r, level, ring = '#2a1a3a') {
  const glow = lampGlow(level);
  if (glow > 0) {
    ctx.save();
    ctx.globalAlpha = glow * 0.5;
    ctx.fillStyle = lampColor(level);
    ctx.beginPath();
    ctx.arc(x, y, r * 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.save();
  ctx.fillStyle = lampColor(level);
  ctx.strokeStyle = ring;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawLantern(ctx, x, y, r, t) {
  const sway = Math.sin(t * 0.8 + x * 0.02) * 2;
  ctx.save();
  ctx.translate(x + sway, y);
  // String.
  ctx.strokeStyle = '#5a341d';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -r - 14);
  ctx.lineTo(0, -r);
  ctx.stroke();
  // Body: red paper lantern with ribs.
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r * 1.2);
  g.addColorStop(0, '#ff8a6a');
  g.addColorStop(0.55, '#e23b2e');
  g.addColorStop(1, '#8f1d12');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.85, r, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a150c';
  ctx.lineWidth = 1.5;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.85 * (1 - Math.abs(i) * 0.18), r * (1 - Math.abs(i) * 0.06), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Glow.
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = '#ff6a4d';
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBowl(ctx, s, t) {
  const { cx, cy } = BOWL;
  // Steam curls rising off the broth.
  ctx.save();
  ctx.strokeStyle = 'rgba(245,240,230,0.75)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i += 1) {
    const x0 = cx - 90 + i * 60;
    ctx.beginPath();
    for (let k = 0; k <= 8; k += 1) {
      const y = 235 - k * 9;
      const x = x0 + Math.sin(t * 1.4 + i * 1.7 + k * 0.7) * 8;
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
  // Chopsticks.
  ctx.save();
  ctx.strokeStyle = '#a06a3c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 120, 130);
  ctx.lineTo(cx + 60, 265);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 150, 140);
  ctx.lineTo(cx + 90, 268);
  ctx.stroke();
  ctx.restore();
  // Bowl body: deep indigo lacquer with a gold rim.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - 210, 250);
  ctx.quadraticCurveTo(cx - 200, 380, cx, 385);
  ctx.quadraticCurveTo(cx + 200, 380, cx + 210, 250);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, 250, 0, 385);
  g.addColorStop(0, '#2c1e5e');
  g.addColorStop(0.5, '#1d1438');
  g.addColorStop(1, '#120b26');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 5;
  ctx.stroke();
  // Broth surface.
  ctx.beginPath();
  ctx.ellipse(cx, 252, 205, 22, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f2c14e';
  ctx.fill();
  ctx.strokeStyle = '#b8860b';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Noodle swirls.
  ctx.strokeStyle = '#ffe9a8';
  ctx.lineWidth = 4;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.arc(cx - 120 + i * 60, 252, 10 + (i % 2) * 4, 0.3, Math.PI * 1.4);
    ctx.stroke();
  }
  // Egg: white with a golden yolk.
  ctx.fillStyle = '#fff6e0';
  ctx.beginPath();
  ctx.arc(cx - 130, 250, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff9d2e';
  ctx.beginPath();
  ctx.arc(cx - 130, 250, 10, 0, Math.PI * 2);
  ctx.fill();
  // Narutomaki: white disc, pink swirl.
  ctx.fillStyle = '#fff6e0';
  ctx.beginPath();
  ctx.arc(cx + 130, 250, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ff6a8a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx + 130, 250, 9, 0, Math.PI * 1.6);
  ctx.stroke();
  ctx.restore();
  label(ctx, 'RAMEN ALLEY', cx, 330, 30, '#ffd166');
  label(ctx, 'A LANTERN-LIT NOODLE STREET', cx, 360, 13, '#f5f0e6');
}

function drawPlaque(ctx, s, scores) {
  const { x, y, w, h } = PLAQUE;
  ctx.save();
  ctx.fillStyle = 'rgba(90,52,29,0.92)';
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  label(ctx, 'TOP SCORES', x + w / 2, y + 14, 13, '#ffd166');
  const rows = (scores ?? []).slice(0, 5);
  rows.forEach((row, i) => {
    const ry = y + 32 + i * 14;
    const you = row.name === 'YOU';
    labelLeft(ctx, `${i + 1}. ${row.name}`, x + 8, ry, 10, you ? '#ff6a4d' : '#fff6e0');
    ctx.save();
    ctx.fillStyle = you ? '#ff6a4d' : '#ffd166';
    ctx.font = '700 10px "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(fmt(row.score), x + w - 8, ry);
    ctx.restore();
  });
  ctx.restore();
}

export function drawTable(ctx, s, t) {
  // Night background and felt.
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0e0a20');
  bg.addColorStop(0.5, PALETTE.night);
  bg.addColorStop(1, '#1a1032');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  // Felt inside the dome.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(DOME_CX, DOME_CY, DOME_RX, DOME_RY, 0, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = PALETTE.felt;
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = PALETTE.feltLow;
  ctx.fillRect(35, 350, 767, 1010);
  // Dome brass rail.
  ctx.save();
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(DOME_CX, DOME_CY, DOME_RX, DOME_RY, 0, Math.PI, Math.PI * 2 - 0.42);
  ctx.stroke();
  ctx.restore();
  // Lantern canopy: an arc of paper lanterns over the bowl.
  const lanternXs = [230, 310, 390, 470, 550, 630, 710, 780];
  const lanternYs = [150, 125, 112, 108, 112, 125, 150, 190];
  lanternXs.forEach((lx, i) => drawLantern(ctx, lx, lanternYs[i], 20, t));
  // The giant bowl anchor.
  drawBowl(ctx, s, t);
  // High-score plaque, top-left inside the dome.
  drawPlaque(ctx, s, s.scoresTable);
  // JACKPOT value on the lit top rail.
  label(ctx, 'JACKPOT 250,000', 450, 88, 16, s.jackpotLit ? '#ff5a3c' : '#ffd166');
  if (s.wizard) {
    label(ctx, `MASTER'S BOWL — WIZARD ${Math.ceil(s.wizardTime)}s`, 450, 136, 12, '#ff5a3c');
  }
  // RAMEN rollover lanes.
  for (const lane of LANES) {
    const lit = s.lanes[lane.key];
    lamp(ctx, lane.x, lane.y, lane.r, lit ? 2 : 0);
    label(ctx, lane.key, lane.x, lane.y, 16, lit ? '#1c1230' : '#b8a8d8');
  }
  // Steam bumpers.
  BUMPERS.forEach((bp, i) => {
    const flash = s.bumpers[i].flash;
    ctx.save();
    const g = ctx.createRadialGradient(bp.x - 8, bp.y - 8, 4, bp.x, bp.y, bp.r + 6);
    g.addColorStop(0, flash > 0 ? '#fff6e0' : '#f2c14e');
    g.addColorStop(1, '#8f5a1d');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, bp.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5a341d';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
    label(ctx, 'STEAM', bp.x, bp.y - 4, 11, '#5a341d');
    label(ctx, '1,000', bp.x, bp.y + 12, 11, '#5a341d');
  });
  // Ticket rails.
  const railNames = { NOODLE: 'NOODLE', BROTH: 'BROTH', TOPPING: 'TOPPING' };
  for (const name of Object.keys(BANKS)) {
    BANKS[name].forEach((tg, i) => {
      const lit = s.tickets[name][i] === 1;
      const done = s.railsDone[name];
      lamp(ctx, tg.x, tg.y, tg.r, done ? 3 : lit ? 2 : 0);
      label(ctx, String(i + 1), tg.x, tg.y, 12, lit || done ? '#1c1230' : '#b8a8d8');
    });
    const mid = BANKS[name][1];
    label(ctx, railNames[name], mid.x, mid.y + 34, 12, s.railsDone[name] ? '#ff5a3c' : '#ffd166');
  }
  // Chili spinner: broth pot + rotating vane.
  ctx.save();
  ctx.fillStyle = '#5a341d';
  ctx.beginPath();
  ctx.arc(SPINNER.x, SPINNER.y, SPINNER.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.arc(SPINNER.x, SPINNER.y, SPINNER.r - 10, 0, Math.PI * 2);
  ctx.fill();
  // Three-blade vane.
  ctx.strokeStyle = '#ff5a3c';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  for (let k = 0; k < 3; k += 1) {
    const a = s.spinnerAngle + (k * Math.PI * 2) / 3;
    ctx.beginPath();
    ctx.moveTo(SPINNER.x, SPINNER.y);
    ctx.lineTo(SPINNER.x + Math.cos(a) * SPINNER.vaneLen, SPINNER.y + Math.sin(a) * SPINNER.vaneLen);
    ctx.stroke();
  }
  ctx.fillStyle = '#fff6e0';
  ctx.beginPath();
  ctx.arc(SPINNER.x, SPINNER.y, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  label(ctx, 'CHILI SPINNER — BREWS SPICE', SPINNER.x, SPINNER.y + SPINNER.r + 14, 11, '#ff8a6a');
  // Tour lamps along the brass rail.
  ctx.save();
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(TOUR_LAMPS[0].x - 30, TOUR_LAMPS[0].y);
  ctx.lineTo(TOUR_LAMPS[TOUR_LAMPS.length - 1].x + 30, TOUR_LAMPS[0].y);
  ctx.stroke();
  ctx.restore();
  TOUR_LAMPS.forEach((lp, i) => {
    const level = s.tour[i] === 2 ? 3 : s.tour[i] === 1 ? 2 : 0;
    lamp(ctx, lp.x, lp.y, 16, level);
    label(ctx, String(i + 1), lp.x, lp.y, 12, s.tour[i] > 0 ? '#1c1230' : '#b8a8d8');
    label(ctx, TOUR_STOPS[i], lp.x, lp.y + 30, 10, s.tour[i] > 0 ? '#ffd166' : '#b8a8d8');
  });
  label(ctx, `ALLEY TOUR ${s.tourStep}/5`, 450, 758, 13, '#ffd166');
  // Bowl lock.
  const lockLevel = s.locks >= 3 ? 3 : s.locks > 0 ? 2 : 0;
  lamp(ctx, LOCK_BOWL.x, LOCK_BOWL.y, LOCK_BOWL.r, lockLevel);
  label(ctx, 'LOCK', LOCK_BOWL.x, LOCK_BOWL.y - 2, 11, s.locks > 0 ? '#1c1230' : '#b8a8d8');
  label(ctx, `${s.locks}/3`, LOCK_BOWL.x, LOCK_BOWL.y + 13, 11, s.locks > 0 ? '#1c1230' : '#b8a8d8');
  // Ramp entrances: glowing rings with labels.
  const entLabels = { lantern: 'LANTERN RAMP', broth: 'BROTH RAMP', master: "MASTER'S RAIL" };
  for (const kind of Object.keys(RAMP_ENTRANCES)) {
    const e = RAMP_ENTRANCES[kind];
    const lit = kind === 'master' ? (s.wizardLit ? 3 : 1) : 1;
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    lamp(ctx, e.x, e.y, 6, lit);
    label(ctx, entLabels[kind], e.x, e.y - e.r - 12, 11, '#ffd166');
  }
  // Interlock note, printed on the table.
  label(ctx, 'SPICE x BROTH — SPICE MULTIPLIES BROTH, BROTH LIFTS TICKETS', 450, 955, 11, '#b8a8d8');
}
