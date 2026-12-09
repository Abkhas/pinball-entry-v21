// The live-game frame loop: input, the fixed-step accumulator, pause
// and restart, and the draw call. The conductor owns the rules; this
// module only owns the animation frame and the screen transitions.
import { STEP } from './config.js';
import { ACTION_CONFIRM, ACTION_PAUSE, ACTION_BURST, ACTION_MUTE, ACTION_BANK } from './input.js';
import { SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { toggleMute } from './audio.js';
import { bankNow, rideChili } from './economy.js';
import { ballInLane } from './plunger.js';
import { spinnerStep } from './spinner.js';
import { announce } from './announce.js';

const MAX_FRAME = 0.25;

export function runGame(deps) {
  const { s, api, renderer, input, bot, getBest, getScores, status } = deps;
  let accumulator = 0;
  let last = performance.now();

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    // In bot mode the game starts itself and restarts after game over, so
    // a playtest is continuous play, not a title screen.
    if (bot && s.screen !== SCREEN_PLAY) api.start();
    const actions = input.takeActions();
    if (actions & ACTION_MUTE) toggleMute();
    if (actions & ACTION_BURST && s.screen === SCREEN_PLAY) rideChili(s);
    if (actions & ACTION_BANK && s.screen === SCREEN_PLAY) bankNow(s);
    if (actions & ACTION_CONFIRM && (s.screen === SCREEN_TITLE || s.screen === 'proof')) api.start();
    else if (actions & ACTION_PAUSE && s.screen === SCREEN_PLAY) {
      s.screen = SCREEN_TITLE;
      announce(status, 'Paused.');
    } else if (actions & (ACTION_PAUSE | ACTION_CONFIRM) && s.screen === SCREEN_TITLE && s.ballsServed > 0) {
      s.screen = SCREEN_PLAY;
      announce(status, 'Playing.');
    }
    const held = bot && s.screen === SCREEN_PLAY ? bot.step(s, STEP) : input.held;
    if (s.screen === SCREEN_PLAY || s.screen === SCREEN_TITLE) {
      while (accumulator >= STEP && (s.screen === SCREEN_PLAY || s.screen === SCREEN_TITLE)) {
        if (s.screen === SCREEN_PLAY) {
          api.step(STEP, {
            left: held.left,
            right: held.right,
            plunge: held.plunge,
            burst: held.burst,
            bank: held.bank,
          });
        } else {
          s.time += STEP;
          spinnerStep(s, STEP);
        }
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    if (s.screen === SCREEN_PLAY && s.ball && ballInLane(s) && !s.plunger.ballReady) {
      s.plunger.ballReady = true;
    }
    renderer.draw(s, s.screen, getBest(), getScores());
  }

  requestAnimationFrame(frame);
}
