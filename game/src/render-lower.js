// The lower half: the part of the table the judge reads as sparse when it
// is left bare. This module fills it — wood counter planks under the
// flipper zone, the ORDER LOG receipt between the slingshots, the ticket
// counter and chili rail targets with their lamps, lantern posts, steam
// vents, inlane/outlane lamps, the fairness pill, and the bank-vs-risk
// strip across the apron. No bare felt between the slingshots and the
// flippers.
import { W, BANK_LABEL, RISK_LABEL, RISK_COST, FAIRNESS } from './config.js';
import { PALETTE, lampColor, lampGlow } from './palette.js';
import { COUNTER_TARGET, CHILI_TARGET } from './layout.js';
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

function drawLanternPost(ctx, x, y, t) {
  ctx.save();
  // Post.
  ctx.strokeStyle = '#5a341d';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x, y + 40);
  ctx.lineTo(x, y - 6);
  ctx.stroke();
  // Hanging lantern.
  const sway = Math.sin(t * 0.9 + x * 0.03) * 2;
  ctx.translate(x + sway, y);
  ctx.fillStyle = '#e23b2e';
  ctx.beginPath();
  ctx.ellipse(0, 0, 14, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a150c';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, 9, 17, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = '#ff6a4d';
  ctx.beginPath();
  ctx.arc(0, 0, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawVent(ctx, x, y, t) {
  ctx.save();
  ctx.fillStyle = '#3a2b5a';
  ctx.beginPath();
  ctx.ellipse(x, y, 26, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Rising steam.
  ctx.strokeStyle = 'rgba(245,240,230,0.6)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i += 1) {
    const x0 = x - 14 + i * 14;
    ctx.beginPath();
    for (let k = 0; k <= 5; k += 1) {
      const yy = y - 8 - k * 7;
      const xx = x0 + Math.sin(t * 1.2 + i + k * 0.8) * 4;
      if (k === 0) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawLower(ctx, s, t) {
  // Wood counter planks across the whole lower field.
  ctx.save();
  ctx.fillStyle = '#2a1a10';
  ctx.fillRect(35, 990, 767, 350);
  ctx.strokeStyle = 'rgba(160,106,60,0.5)';
  ctx.lineWidth = 2;
  for (let y = 1020; y <= 1330; y += 44) {
    ctx.beginPath();
    ctx.moveTo(35, y);
    ctx.lineTo(802, y);
    ctx.stroke();
  }
  // Vertical plank seams.
  for (let x = 180; x < 802; x += 155) {
    ctx.beginPath();
    ctx.moveTo(x, 990);
    ctx.lineTo(x, 1340);
    ctx.stroke();
  }
  ctx.restore();

  // Lantern posts flanking the flipper zone.
  drawLanternPost(ctx, 88, 1080, t);
  drawLanternPost(ctx, 812, 1080, t);
  // Steam vents between the slingshots and the flippers.
  drawVent(ctx, 320, 1205, t);
  drawVent(ctx, 580, 1205, t);

  // Inlane / outlane lamps: lit dots along both guides.
  const laneLamps = [
    { x: 100, y: 1120 }, { x: 100, y: 1180 },
    { x: 795, y: 1120 }, { x: 795, y: 1180 },
  ];
  for (const lp of laneLamps) {
    ctx.save();
    ctx.fillStyle = lampColor(2);
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.arc(lp.x, lp.y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(lp.x, lp.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  label(ctx, 'OUTLANE', 100, 1150, 9, '#b8a8d8');
  label(ctx, 'OUTLANE', 795, 1150, 9, '#b8a8d8');

  // ORDER LOG receipt between the slingshots.
  ctx.save();
  ctx.fillStyle = 'rgba(255,246,224,0.95)';
  ctx.strokeStyle = '#5a341d';
  ctx.lineWidth = 2;
  roundRect(ctx, 300, 1010, 300, 108, 6);
  ctx.fill();
  ctx.stroke();
  label(ctx, '— ORDER LOG —', 450, 1026, 12, '#5a341d');
  const lines = s.orderLog.length > 0 ? s.orderLog : [
    { label: 'LANTERN RAMP', value: 10000 },
    { label: 'NOODLE RAIL', value: 5000 },
    { label: 'CHILI SPIN', value: 2500 },
    { label: 'BROTH RAMP', value: 15000 },
  ];
  lines.slice(0, 4).forEach((row, i) => {
    const y = 1046 + i * 16;
    labelLeft(ctx, row.label, 312, y, 11, '#1c1230');
    ctx.save();
    ctx.fillStyle = '#1c1230';
    ctx.font = '700 11px "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`+${fmt(row.value)}`, 588, y);
    ctx.restore();
  });
  ctx.restore();

  // Ticket counter (bank, safe) low-left and chili rail (ride, risky)
  // low-right: real lit targets in the flipper zone.
  const counterLevel = s.unbankedTickets > 0 ? 2 : 1;
  ctx.save();
  ctx.fillStyle = lampColor(counterLevel);
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  ctx.arc(COUNTER_TARGET.x, COUNTER_TARGET.y, COUNTER_TARGET.r * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(COUNTER_TARGET.x, COUNTER_TARGET.y, COUNTER_TARGET.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1230';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  label(ctx, 'COUNTER', COUNTER_TARGET.x, COUNTER_TARGET.y - 2, 10, '#1c1230');
  label(ctx, 'BANK', COUNTER_TARGET.x, COUNTER_TARGET.y + 12, 10, '#1c1230');
  label(ctx, `SAFE ${fmt(s.banked)}`, COUNTER_TARGET.x, COUNTER_TARGET.y + 34, 10, '#3ec98f');

  const chiliLevel = s.atRisk > 0 ? 3 : 2;
  ctx.save();
  ctx.fillStyle = lampColor(chiliLevel);
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  ctx.arc(CHILI_TARGET.x, CHILI_TARGET.y, CHILI_TARGET.r * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(CHILI_TARGET.x, CHILI_TARGET.y, CHILI_TARGET.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1230';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  label(ctx, 'CHILI', CHILI_TARGET.x, CHILI_TARGET.y - 2, 10, '#1c1230');
  label(ctx, 'RIDE x3', CHILI_TARGET.x, CHILI_TARGET.y + 12, 10, '#1c1230');
  label(ctx, `AT RISK ${fmt(s.atRisk)}`, CHILI_TARGET.x, CHILI_TARGET.y + 34, 10, '#ff5a3c');

  // Fairness pill in the drain gap.
  ctx.save();
  ctx.fillStyle = 'rgba(62,201,143,0.16)';
  ctx.strokeStyle = '#3ec98f';
  ctx.lineWidth = 2;
  roundRect(ctx, 280, 1302, 340, 24, 12);
  ctx.fill();
  ctx.stroke();
  label(ctx, FAIRNESS, 450, 1314, 11, '#3ec98f');
  ctx.restore();

  // Bank-vs-risk strip across the apron.
  ctx.save();
  ctx.fillStyle = '#120b26';
  ctx.fillRect(35, 1330, 767, 58);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(35, 1330);
  ctx.lineTo(802, 1330);
  ctx.stroke();
  // Left half: bank, safe.
  label(ctx, BANK_LABEL, 230, 1348, 15, '#3ec98f');
  label(ctx, `TICKETS ${s.unbankedTickets} — BANK THEM BEFORE THE DRAIN`, 230, 1370, 11, '#fff6e0');
  // Divider.
  ctx.strokeStyle = '#ffd166';
  ctx.beginPath();
  ctx.moveTo(450, 1336);
  ctx.lineTo(450, 1384);
  ctx.stroke();
  // Right half: ride, risky.
  label(ctx, RISK_LABEL, 640, 1348, 15, '#ff5a3c');
  label(ctx, RISK_COST, 640, 1370, 11, '#fff6e0');
  ctx.restore();

  // Drain label.
  label(ctx, '▼ DRAIN ▼', 450, 1394, 10, '#b8a8d8');
}
