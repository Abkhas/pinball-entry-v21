// Per-ball contact checks: everything the ball can touch that is not a
// wall, a bumper or a flipper. The conductor calls this once per ball per
// substep; each check carries its own cooldown so a resting ball cannot
// farm the same target.
import { BANKS, RAMP_ENTRANCES, LOCK_BOWL, COUNTER_TARGET, CHILI_TARGET } from './layout.js';
import { ballThroughSpinner } from './spinner.js';
import { laneStep } from './lanes.js';
import { hitBankTarget } from './banks.js';
import { tryCapture } from './ramps.js';
import { addLock, awardJackpot, checkMultiballEnd } from './multiball.js';
import { awardWizardJackpot } from './wizard.js';
import { awardSkillShot } from './skillshot.js';
import { bankNow, rideChili } from './economy.js';
import { onDrain } from './drain.js';
import { ballDrained } from './physics.js';
import { voice } from './audio.js';
import { announce } from './announce.js';

export function handleContacts(s, b, serveBall, endGame, status) {
  // Chili spinner on the broth pot.
  ballThroughSpinner(s, b);
  // Rollover lanes.
  laneStep(s, b);
  // Ticket rails.
  for (const name of ['NOODLE', 'BROTH', 'TOPPING']) {
    for (let i = 0; i < 3; i += 1) {
      const t = BANKS[name][i];
      if (s.tickets[name][i]) continue;
      if (Math.hypot(b.x - t.x, b.y - t.y) > t.r + b.r) continue;
      if ((s.bankCool[`${name}:${i}`] ?? 0) > s.time) continue;
      s.bankCool[`${name}:${i}`] = s.time + 0.25;
      if (hitBankTarget(s, name, i)) voice.bank(i);
    }
  }
  // Ramp captures: the ball must be travelling up the rail.
  for (const kind of ['lantern', 'broth', 'master']) {
    const e = RAMP_ENTRANCES[kind];
    if (Math.hypot(b.x - e.x, b.y - e.y) < e.r && b.vy < -200) {
      if (tryCapture(s, kind, b)) {
        voice.ramp();
        break;
      }
    }
  }
  // Bowl lock.
  if (Math.hypot(b.x - LOCK_BOWL.x, b.y - LOCK_BOWL.y) < LOCK_BOWL.r + b.r) {
    if ((s.bankCool.lock ?? 0) <= s.time) {
      s.bankCool.lock = s.time + 0.5;
      addLock(s);
      voice.lock();
      b.vx = 220;
      b.vy = 260;
    }
  }
  // Lower-half targets: the ticket counter (bank) and the chili rail (ride).
  if (Math.hypot(b.x - COUNTER_TARGET.x, b.y - COUNTER_TARGET.y) < COUNTER_TARGET.r + b.r) {
    if ((s.bankCool.counter ?? 0) <= s.time && s.atRisk > 0) {
      s.bankCool.counter = s.time + 0.5;
      bankNow(s);
      voice.banked();
    }
  }
  if (Math.hypot(b.x - CHILI_TARGET.x, b.y - CHILI_TARGET.y) < CHILI_TARGET.r + b.r) {
    if ((s.bankCool.chili ?? 0) <= s.time && s.atRisk > 0) {
      s.bankCool.chili = s.time + 0.5;
      rideChili(s);
      voice.jackpot();
    }
  }
  // Wizard jackpot on the master's rail while the wizard is running.
  if (s.wizard && Math.hypot(b.x - RAMP_ENTRANCES.master.x, b.y - RAMP_ENTRANCES.master.y) < 40) {
    if (awardWizardJackpot(s)) voice.wizard();
  }
  // Multiball jackpot on the main stage.
  if (s.jackpotLit && s.multiball && b.y > 700 && b.y < 900 && Math.abs(b.x - 450) < 120) {
    if (awardJackpot(s)) voice.jackpot();
  }
  // Skill shot: first crossing of the rollover line after launch.
  if (s.launched && !s.skillAwarded && b.vy > 0 && b.y > 400) {
    if (awardSkillShot(s)) voice.ramp();
  }
  // The drain.
  if (ballDrained(b)) {
    if (b === s.ball) {
      const res = onDrain(s, serveBall);
      voice.drain();
      if (res.over) endGame();
      else announce(status, `Ball drained. Bonus ${res.bonus.total}. ${s.ballsLeft} balls left.`);
    } else {
      s.balls.splice(s.balls.indexOf(b), 1);
      checkMultiballEnd(s);
    }
  }
}
