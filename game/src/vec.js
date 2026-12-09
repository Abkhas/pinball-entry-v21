// Small vector helpers shared by the physics step and the rail rides.
export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function closestOnSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  let t = 0;
  if (len2 > 0) t = clamp(((px - x1) * dx + (py - y1) * dy) / len2, 0, 1);
  return { x: x1 + dx * t, y: y1 + dy * t };
}

export function dist(ax, ay, bx, by) {
  return Math.hypot(ax - bx, ay - by);
}

// Point along a polyline path at progress t (0..1), with the tangent.
export function pathPoint(pts, t) {
  const n = pts.length - 1;
  const f = clamp(t, 0, 1) * n;
  const i = Math.min(n - 1, Math.floor(f));
  const u = f - i;
  const ax = pts[i][0];
  const ay = pts[i][1];
  const bx = pts[i + 1][0];
  const by = pts[i + 1][1];
  const len = Math.hypot(bx - ax, by - ay) || 1;
  return {
    x: ax + (bx - ax) * u,
    y: ay + (by - ay) * u,
    tx: (bx - ax) / len,
    ty: (by - ay) / len,
  };
}
