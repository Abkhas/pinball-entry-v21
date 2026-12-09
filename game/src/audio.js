// Sound: a small synth with a distinct voice per scored event, so the
// ear can tell a bumper from a ramp from a lock. Voices:
//   bumper  — low square blip, 220 Hz
//   sling   — short triangle snap, 330 Hz
//   lane    — clear sine ping, 523 Hz
//   bank    — triangle chime, 660 + 110 per target
//   spinner — sawtooth sizzle, 440 Hz wobble
//   ramp    — rising arpeggio, 880 -> 1320 Hz
//   lock    — low two-note chord, 196 + 262 Hz
//   jackpot — major chord arpeggio, 523/659/784/1046 Hz
//   banked  — cash-register two-tone, 880 then 1174 Hz
//   wizard  — fast high arpeggio, 1046 -> 1568 Hz
//   drain   — descending sigh, 392 -> 196 Hz
// All voices share one AudioContext, created lazily on first use, and a
// mute toggle. No audio runs during staged screenshots (no user gesture).
let ctx = null;
let muted = false;

function ac() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function blip(freq, dur = 0.08, type = 'square', vol = 0.05) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(vol, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
  o.connect(g).connect(c.destination);
  o.start();
  o.stop(c.currentTime + dur);
}

export function chord(freqs, dur = 0.18, type = 'triangle', vol = 0.05) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  freqs.forEach((f, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.value = f;
    const t0 = c.currentTime + i * 0.06;
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur);
  });
}

export const voice = {
  bumper: () => blip(220, 0.06, 'square', 0.04),
  sling: () => blip(330, 0.05, 'triangle', 0.05),
  lane: () => blip(523, 0.09, 'sine', 0.06),
  bank: (i) => blip(660 + i * 110, 0.1, 'triangle', 0.06),
  spinner: () => blip(440, 0.12, 'sawtooth', 0.03),
  ramp: () => chord([880, 1108, 1318], 0.12, 'triangle', 0.05),
  lock: () => chord([196, 262], 0.2, 'triangle', 0.06),
  jackpot: () => chord([523, 659, 784, 1046], 0.22, 'triangle', 0.06),
  banked: () => { blip(880, 0.09, 'sine', 0.06); setTimeout(() => blip(1174, 0.12, 'sine', 0.06), 90); },
  wizard: () => chord([1046, 1318, 1568, 2093], 0.16, 'sine', 0.05),
  drain: () => chord([392, 262, 196], 0.25, 'sine', 0.04),
};
