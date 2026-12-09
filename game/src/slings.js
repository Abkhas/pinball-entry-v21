// Slingshots: the rounded hardware above each flipper. A ball touching
// the face gets kicked away and the sling flashes; a short cooldown stops
// the ball farming the same sling while it rests on the face.
import { PTS, SLING_KICK } from './config.js';
import { SLING_L, SLING_R } from './layout.js';
import { closestOnSegment } from './vec.js';
import { addScore } from './scoring.js';

function slingHit(s, face, side, b, dt) {
  const sl = side === 'L' ? s.slingL : s.slingR;
  if (sl.cool > 0) return;
  const c = closestOnSegment(b.x, b.y, face.x1, face.y1, face.x2, face.y2);
  const d = Math.hypot(b.x - c.x, b.y - c.y);
  if (d > b.r + 6) return;
  // Kick away from the face, inward and down.
  const nx = face.x2 - face.x1;
  const ny = face.y2 - face.y1;
  const len = Math.hypot(nx, ny) || 1;
  // Face normal pointing into the playfield.
  let px = -ny / len;
  let py = nx / len;
  if (side === 'L' && px < 0) { px = -px; py = -py; }
  if (side === 'R' && px > 0) { px = -px; py = -py; }
  b.vx = px * SLING_KICK + b.vx * 0.2;
  b.vy = Math.abs(py) * SLING_KICK * 0.6 + 120;
  sl.cool = 0.15;
  sl.flash = 1;
  const pts = PTS.sling * s.multiplier;
  addScore(s, pts, 'sling', `SLING +${pts.toLocaleString('en-US')}`);
  s.systemsTouched.sling = (s.systemsTouched.sling ?? 0) + pts;
}

export function slingStep(s, b, dt) {
  slingHit(s, SLING_L.face, 'L', b, dt);
  slingHit(s, SLING_R.face, 'R', b, dt);
  s.slingL.flash = Math.max(0, s.slingL.flash - dt * 3);
  s.slingR.flash = Math.max(0, s.slingR.flash - dt * 3);
}
