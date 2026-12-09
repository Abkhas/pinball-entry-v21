// The table's walls: the full-width ellipse dome, the side walls, the
// plunger lane, the outlane guides and the flipper gap. The dome is one
// ellipse spanning the whole width, so the plunger lane is part of the
// orbit, and no wall ever crosses the plunger lane.
import { DOME_CX, DOME_CY, DOME_RX, DOME_RY, LANE_WALL_X } from './config.js';

function ellipseSegments(cx, cy, rx, ry, a0, a1, n) {
  const segs = [];
  let px = cx + rx * Math.cos(a0);
  let py = cy + ry * Math.sin(a0);
  for (let i = 1; i <= n; i += 1) {
    const a = a0 + ((a1 - a0) * i) / n;
    const x = cx + rx * Math.cos(a);
    const y = cy + ry * Math.sin(a);
    segs.push({ x1: px, y1: py, x2: x, y2: y, oneWay: false });
    px = x;
    py = y;
  }
  return segs;
}

export function buildWalls() {
  const walls = [];
  // Dome: from the left side, over the top, to the lane mouth on the right.
  // Angles in screen space (y down): PI is left, 3PI/2 is top, 2PI is
  // right. The arc runs PI -> 2PI-0.42, over the top, never the bottom.
  walls.push(...ellipseSegments(DOME_CX, DOME_CY, DOME_RX, DOME_RY, Math.PI, Math.PI * 2 - 0.42, 30));
  // Lane ceiling: the launched ball rises up the lane, meets this ceiling
  // and is deflected left over the dome into the orbit.
  walls.push({ x1: 868, y1: 250, x2: 770, y2: 140, oneWay: false });
  // Lane mouth deflector: keeps orbit balls out of the lane. One-way by
  // position: solid only for a ball on the playfield side (x < 802); a
  // ball rising in the lane passes through it.
  walls.push({ x1: 800, y1: 392, x2: 852, y2: 296, oneWay: true, oneWayX: 802 });
  // Left outer wall, dome down to the outlane.
  walls.push({ x1: 35, y1: 350, x2: 35, y2: 1080, oneWay: false });
  // Right playfield wall (left side of the plunger lane) down to the flipper.
  walls.push({ x1: LANE_WALL_X, y1: 392, x2: LANE_WALL_X, y2: 1150, oneWay: false });
  // Plunger lane outer wall.
  walls.push({ x1: 868, y1: 296, x2: 868, y2: 1180, oneWay: false });
  // Lane floor.
  walls.push({ x1: 802, y1: 1330, x2: 868, y2: 1330, oneWay: false });
  // Left outlane divider and guide down to the left flipper.
  walls.push({ x1: 128, y1: 1080, x2: 128, y2: 1180, oneWay: false });
  walls.push({ x1: 128, y1: 1180, x2: 268, y2: 1238, oneWay: false });
  // Right inlane guide down to the right flipper.
  walls.push({ x1: 700, y1: 1180, x2: 632, y2: 1238, oneWay: false });
  walls.push({ x1: 802, y1: 1150, x2: 760, y2: 1180, oneWay: false });
  // Lower side walls below the flippers, funnelling to the drain gap. The
  // right funnel starts at the lane floor's corner (868,1330), never above
  // it, so it never cuts across the lane and slides a served ball to drain.
  walls.push({ x1: 35, y1: 1150, x2: 35, y2: 1300, oneWay: false });
  walls.push({ x1: 868, y1: 1180, x2: 868, y2: 1330, oneWay: false });
  walls.push({ x1: 35, y1: 1300, x2: 300, y2: 1360, oneWay: false });
  walls.push({ x1: 868, y1: 1330, x2: 600, y2: 1360, oneWay: false });
  return walls;
}

// Fixed round posts the ball bounces off: lane pegs and flipper pivots.
export const POSTS = [
  { x: 210, y: 300, r: 10 },
  { x: 690, y: 300, r: 10 },
  { x: 120, y: 980, r: 9 },
  { x: 780, y: 980, r: 9 },
  { x: 268, y: 1238, r: 9 },
  { x: 632, y: 1238, r: 9 },
];
