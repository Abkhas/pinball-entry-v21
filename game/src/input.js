// Input: keyboard and mouse. Z / left flipper, / or Shift / right flipper,
// Space to plunge (hold to charge), N to nudge, B to buy the chili ride,
// M to mute, P to pause, Enter to confirm. Actions are edge-triggered
// and consumed once per frame; held keys are read every frame.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_BURST = 4;
export const ACTION_MUTE = 8;
export const ACTION_BANK = 16;

export function createInput(canvas) {
  const keys = new Set();
  let actions = 0;

  function down(e) {
    if (e.repeat) return;
    keys.add(e.code);
    if (e.code === 'Enter' || e.code === 'Space') actions |= ACTION_CONFIRM;
    if (e.code === 'KeyP') actions |= ACTION_PAUSE;
    if (e.code === 'KeyB') actions |= ACTION_BURST;
    if (e.code === 'KeyM') actions |= ACTION_MUTE;
    if (e.code === 'KeyC') actions |= ACTION_BANK;
    if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
  }
  function up(e) {
    keys.delete(e.code);
  }
  window.addEventListener('keydown', down);
  window.addEventListener('keyup', up);

  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 900;
    if (x < 450) keys.add('PointerLeft');
    else keys.add('PointerRight');
  });
  canvas.addEventListener('pointerup', () => {
    keys.delete('PointerLeft');
    keys.delete('PointerRight');
  });

  return {
    get held() {
      return {
        left: keys.has('KeyZ') || keys.has('ArrowLeft') || keys.has('PointerLeft'),
        right: keys.has('Slash') || keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('ArrowRight') || keys.has('PointerRight'),
        plunge: keys.has('Space') || keys.has('ArrowDown'),
        burst: keys.has('KeyB'),
        bank: keys.has('KeyC'),
      };
    },
    takeActions() {
      const a = actions;
      actions = 0;
      return a;
    },
    nudgeKey() {
      return keys.has('KeyN');
    },
  };
}
