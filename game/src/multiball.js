// The two multiballs. STEAM: lock 3 bowls in the bowl lock, then 3 balls
// with a 250,000 JACKPOT on the main stage. LANTERN FESTIVAL: complete
// all three ticket rails at once — a second, distinct multiball with its
// own jackpot lane and lighting. Both end when the extra balls drain.
import { PTS } from './config.js';
import { freshBall } from './state.js';
import { addScore, setBanner } from './scoring.js';

export function addLock(s) {
  s.locks += 1;
  const pts = PTS.lock * s.multiplier;
  addScore(s, pts, 'lock', `BOWL LOCK ${s.locks}/3 +${pts.toLocaleString('en-US')}`);
  if (s.locks >= 3) {
    s.locks = 0;
    startSteam(s);
  }
}

export function startSteam(s) {
  s.multiball = 'steam';
  s.jackpotLit = true;
  spawnExtraBalls(s, 2);
  setBanner(s, 'STEAM MULTIBALL — JACKPOT 250,000 LIT');
  s.systemsTouched.multiball = (s.systemsTouched.multiball ?? 0) + 1;
}

export function startFestival(s) {
  if (s.multiball) return;
  s.multiball = 'festival';
  s.jackpotLit = true;
  spawnExtraBalls(s, 2);
  setBanner(s, 'LANTERN FESTIVAL — EVERY LANTERN LIT');
  s.systemsTouched.multiball = (s.systemsTouched.multiball ?? 0) + 1;
}

function spawnExtraBalls(s, n) {
  for (let i = 0; i < n; i += 1) {
    const b = freshBall(450 + (i === 0 ? -60 : 60), 500);
    b.vx = i === 0 ? -160 : 160;
    b.vy = 200;
    s.balls.push(b);
  }
}

export function awardJackpot(s) {
  if (!s.jackpotLit) return false;
  s.jackpotLit = false;
  const pts = PTS.jackpot * s.multiplier;
  addScore(s, pts, 'jackpot', `JACKPOT +${pts.toLocaleString('en-US')}`);
  setBanner(s, 'JACKPOT 250,000');
  return true;
}

export function checkMultiballEnd(s) {
  if (s.multiball && s.balls.length === 0) {
    s.multiball = null;
    s.jackpotLit = false;
    setBanner(s, 'MULTIBALL OVER — BACK TO THE ALLEY');
  }
}
