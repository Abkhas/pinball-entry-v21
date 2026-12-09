// The wizard above both multiballs: MASTER'S BOWL. It unlocks when the
// tour is complete and all rails are lit — a timed wizard with a large
// jackpot on the master's rail. The wizard clock ticks only while the
// ball is in play.
import { PTS } from './config.js';
import { addScore, setBanner } from './scoring.js';

export function wizardReady(s) {
  return !s.wizard && s.wizardLit && s.tourStep >= 5;
}

export function tryStartWizard(s) {
  if (!wizardReady(s)) return false;
  s.wizard = true;
  s.wizardTime = 30;
  setBanner(s, "MASTER'S BOWL — 30 SECONDS, WIZARD JACKPOT LIT");
  return true;
}

export function tickWizard(s, dt) {
  if (!s.wizard) return;
  s.wizardTime -= dt;
  if (s.wizardTime <= 0) {
    s.wizard = false;
    s.wizardTime = 0;
    s.wizardLit = false;
    setBanner(s, "MASTER'S BOWL CLOSED");
  }
}

export function awardWizardJackpot(s) {
  if (!s.wizard) return false;
  const pts = PTS.wizardJackpot * s.multiplier;
  addScore(s, pts, 'wizard', `MASTER'S BOWL +${pts.toLocaleString('en-US')}`);
  setBanner(s, "MASTER'S BOWL JACKPOT 500,000");
  s.wizard = false;
  s.wizardTime = 0;
  return true;
}
