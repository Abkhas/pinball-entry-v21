// Particles: steam puffs from the bumpers and the bowl, sparks from the
// chili spinner, and the ball's fading trail. All of it is cosmetic —
// nothing here touches the score.
export function spawnSteam(s, x, y, n = 6) {
  for (let i = 0; i < n; i += 1) {
    s.particles.push({
      x: x + (s.rng() - 0.5) * 30,
      y: y + (s.rng() - 0.5) * 12,
      vx: (s.rng() - 0.5) * 40,
      vy: -30 - s.rng() * 50,
      r: 3 + s.rng() * 5,
      life: 0.9 + s.rng() * 0.5,
      color: '#f5f0e6',
    });
  }
}

export function spawnSparks(s, x, y, n = 8) {
  for (let i = 0; i < n; i += 1) {
    const a = s.rng() * Math.PI * 2;
    s.particles.push({
      x,
      y,
      vx: Math.cos(a) * 180,
      vy: Math.sin(a) * 180,
      r: 2 + s.rng() * 3,
      life: 0.4 + s.rng() * 0.3,
      color: '#ff5a3c',
    });
  }
}

export function particleStep(s, dt) {
  for (const p of s.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy -= 20 * dt;
    p.life -= dt;
  }
  s.particles = s.particles.filter((p) => p.life > 0);
  // Popups age out on their own clock.
  s.popups = s.popups.filter((p) => p.until > s.time);
}
