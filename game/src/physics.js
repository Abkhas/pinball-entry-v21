// Ball motion: gravity, wall and post bounces, flipper capsules, slings,
// bumpers, the spinner, banks, lanes and ramp captures. One fixed step, run
// in substeps, with the ball speed capped so it can never tunnel a flipper.
import {
  BALL_R, FLIPPER_LEN, FLIPPER_R, FLIPPER_REST, FLIPPER_UP, FLIPPER_SNAP,
  FLIPPER_RETURN, GRAVITY, MAX_SPEED, SUBSTEPS, WALL_REST, BUMPER_KICK,
  DRAIN_Y,
} from './config.js';
import { closestOnSegment } from './vec.js';
import { buildWalls, POSTS } from './walls.js';
import { BUMPERS, SLING_L, SLING_R } from './layout.js';
import { allBalls } from './state.js';

const WALLS = buildWalls();

function reflect(b, nx, ny, rest) {
  const vn = b.vx * nx + b.vy * ny;
  if (vn >= 0) return;
  b.vx -= (1 + rest) * vn * nx;
  b.vy -= (1 + rest) * vn * ny;
}

function collideSegment(b, s) {
  const c = closestOnSegment(b.x, b.y, s.x1, s.y1, s.x2, s.y2);
  let dx = b.x - c.x;
  let dy = b.y - c.y;
  let d = Math.hypot(dx, dy);
  if (d >= b.r) return false;
  if (d < 0.001) { dx = 0; dy = -1; d = 1; }
  const nx = dx / d;
  const ny = dy / d;
  if (s.oneWay) {
    // One-way mouth: solid only for a ball on the playfield side of the
    // lane wall (x < oneWayX); a ball rising in the lane passes through.
    if (b.x >= (s.oneWayX ?? 0)) return false;
  }
  b.x += nx * (b.r - d);
  b.y += ny * (b.r - d);
  reflect(b, nx, ny, WALL_REST);
  return true;
}

function collideCircle(b, cx, cy, r, kick, hooks, kind, index) {
  const dx = b.x - cx;
  const dy = b.y - cy;
  const d = Math.hypot(dx, dy);
  const min = b.r + r;
  if (d >= min || d < 0.001) return false;
  const nx = dx / d;
  const ny = dy / d;
  b.x = cx + nx * min;
  b.y = cy + ny * min;
  if (kick > 0) {
    b.vx = nx * kick + b.vx * 0.2;
    b.vy = ny * kick + b.vy * 0.2;
  } else {
    reflect(b, nx, ny, 0.5);
  }
  if (hooks) hooks.hit(kind, index, b);
  return true;
}

function flipperTip(f) {
  return {
    x: f.px + FLIPPER_LEN * Math.cos(f.angle),
    y: f.py + FLIPPER_LEN * Math.sin(f.angle),
  };
}

function stepFlipper(f, dt, left) {
  const rest = left ? FLIPPER_REST : Math.PI - FLIPPER_REST;
  const up = left ? FLIPPER_UP : Math.PI - FLIPPER_UP;
  const target = f.held ? up : rest;
  const span = Math.abs(up - rest);
  const rate = span / (f.held ? FLIPPER_SNAP : FLIPPER_RETURN);
  const prev = f.angle;
  if (f.angle > target) f.angle = Math.max(target, f.angle - rate * dt);
  else f.angle = Math.min(target, f.angle + rate * dt);
  f.angVel = (f.angle - prev) / Math.max(dt, 1e-6);
}

function collideFlipper(b, f, left, hooks) {
  const tip = flipperTip(f);
  const c = closestOnSegment(b.x, b.y, f.px, f.py, tip.x, tip.y);
  const dx = b.x - c.x;
  const dy = b.y - c.y;
  const d = Math.hypot(dx, dy);
  const min = b.r + FLIPPER_R;
  if (d >= min || d < 0.001) return;
  const nx = dx / d;
  const ny = dy / d;
  b.x += nx * (min - d);
  b.y += ny * (min - d);
  // Surface speed at the contact point from the flipper's swing.
  const rx = c.x - f.px;
  const ry = c.y - f.py;
  const svx = -f.angVel * ry;
  const svy = f.angVel * rx;
  const rvx = b.vx - svx;
  const rvy = b.vy - svy;
  const vn = rvx * nx + rvy * ny;
  if (vn < 0) {
    b.vx -= 1.4 * vn * nx;
    b.vy -= 1.4 * vn * ny;
  }
  if (hooks) hooks.flipperTouch(left, b);
}

export function stepPhysics(s, dt, hooks) {
  const sub = dt / SUBSTEPS;
  for (let k = 0; k < SUBSTEPS; k += 1) {
    stepFlipper(s.flipperL, sub, true);
    stepFlipper(s.flipperR, sub, false);
    for (const b of allBalls(s)) {
      if (s.ride && b === (s.rideBall ?? s.ball)) continue; // a riding ball follows its rail
      b.vy += GRAVITY * sub;
      b.x += b.vx * sub;
      b.y += b.vy * sub;
      const sp = Math.hypot(b.vx, b.vy);
      if (sp > MAX_SPEED) {
        b.vx = (b.vx / sp) * MAX_SPEED;
        b.vy = (b.vy / sp) * MAX_SPEED;
      }
      for (const w of WALLS) collideSegment(b, w);
      for (const p of POSTS) collideCircle(b, p.x, p.y, p.r, 0, null);
      for (let i = 0; i < BUMPERS.length; i += 1) {
        const bp = BUMPERS[i];
        if (s.bumpers[i].cool > 0) continue;
        if (collideCircle(b, bp.x, bp.y, bp.r, BUMPER_KICK, hooks, 'bumper', i)) {
          s.bumpers[i].cool = 0.12;
        }
      }
      collideFlipper(b, s.flipperL, true, hooks);
      collideFlipper(b, s.flipperR, false, hooks);
      collideSegment(b, SLING_L.face);
      collideSegment(b, SLING_R.face);
      if (hooks) hooks.afterBall(b, sub);
    }
  }
  // Cooldowns tick down once per frame, not per substep.
  for (const bp of s.bumpers) bp.cool = Math.max(0, (bp.cool ?? 0) - dt);
  if (s.slingL.cool > 0) s.slingL.cool -= dt;
  if (s.slingR.cool > 0) s.slingR.cool -= dt;
}

export function ballDrained(b) {
  return b.y - b.r > DRAIN_Y;
}
