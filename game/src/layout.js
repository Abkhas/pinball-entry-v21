// Where everything on the table sits: bumpers, slingshots, ticket rails,
// rollover lanes, the chili spinner, the three ramp entrances, the bowl
// lock, and the parametric paths the three rail rides follow.
export const BUMPERS = [
  { x: 300, y: 520, r: 34 },
  { x: 450, y: 475, r: 34 },
  { x: 600, y: 520, r: 34 },
];

// Slingshots: rounded 3D hardware above each flipper. `face` is the segment
// the ball bounces off; `pts` is the drawn body; `lamp` is the glow lamp.
export const SLING_L = {
  face: { x1: 176, y1: 1012, x2: 268, y2: 1088, oneWay: false },
  pts: [[168, 1000], [276, 1080], [252, 1120], [150, 1040]],
  lamp: { x: 214, y: 1052 },
  post: { x: 150, y: 1006, r: 9 },
};
export const SLING_R = {
  face: { x1: 724, y1: 1012, x2: 632, y2: 1088, oneWay: false },
  pts: [[732, 1000], [624, 1080], [648, 1120], [750, 1040]],
  lamp: { x: 686, y: 1052 },
  post: { x: 750, y: 1006, r: 9 },
};

// Ticket rails: three targets each, laid along the rail that crosses the
// mid-field. Hitting all three completes the rail and fills an order.
export const BANKS = {
  NOODLE: [
    { x: 185, y: 610, r: 15 },
    { x: 300, y: 670, r: 15 },
    { x: 405, y: 725, r: 15 },
  ],
  BROTH: [
    { x: 715, y: 610, r: 15 },
    { x: 600, y: 670, r: 15 },
    { x: 495, y: 725, r: 15 },
  ],
  TOPPING: [
    { x: 205, y: 880, r: 15 },
    { x: 450, y: 910, r: 15 },
    { x: 695, y: 880, r: 15 },
  ],
};

// Rollover lanes spelling RAMEN in an arc under the ramen bowl.
export const LANES = [
  { key: 'R', x: 255, y: 420, r: 17 },
  { key: 'A', x: 330, y: 398, r: 17 },
  { key: 'M', x: 450, y: 390, r: 17 },
  { key: 'E', x: 570, y: 398, r: 17 },
  { key: 'N', x: 645, y: 420, r: 17 },
];

// The chili spinner, spinning on the broth pot at the table's centre.
export const SPINNER = { x: 450, y: 630, r: 56, vaneLen: 70 };

// The giant ramen bowl anchor under the lantern canopy.
export const BOWL = { cx: 450, cy: 300, rimTop: 245, rimBottom: 385, left: 240, right: 660 };

// Ramp entrances: a ball arriving here moving up fast enough is captured
// onto the rail and rides it. Each ride ends by dropping the ball back
// into play at its exit with a push.
export const RAMP_ENTRANCES = {
  lantern: { x: 170, y: 360, r: 32, path: 'lantern' },
  broth: { x: 730, y: 360, r: 32, path: 'broth' },
  master: { x: 450, y: 210, r: 28, path: 'master' },
};

// Rail paths: arrays of [x, y] the riding ball follows, then the exit push.
export const RIDE_PATHS = {
  lantern: {
    pts: [[170, 360], [240, 220], [450, 130], [660, 220], [730, 360]],
    exit: { x: 700, y: 400, vx: 220, vy: 420 },
    seconds: 1.15,
  },
  broth: {
    pts: [[730, 360], [660, 220], [450, 130], [240, 220], [170, 360]],
    exit: { x: 200, y: 400, vx: -220, vy: 420 },
    seconds: 1.15,
  },
  master: {
    pts: [[450, 210], [350, 150], [260, 200], [280, 330], [300, 420]],
    exit: { x: 300, y: 430, vx: -120, vy: 460 },
    seconds: 0.95,
  },
};

// The bowl lock, where a locked ball waits for STEAM multiball.
export const LOCK_BOWL = { x: 112, y: 940, r: 24 };

// Lower-half targets: the ticket counter (bank, safe) and the chili rail
// (ride, risky), both in the flipper zone.
export const COUNTER_TARGET = { x: 140, y: 1165, r: 18 };
export const CHILI_TARGET = { x: 760, y: 1165, r: 18 };

// The five tour stops, drawn as lamps along the brass rail at y 800.
export const TOUR_LAMPS = [
  { x: 170, y: 800 },
  { x: 310, y: 800 },
  { x: 450, y: 800 },
  { x: 590, y: 800 },
  { x: 730, y: 800 },
];

// Skill-shot tier lamps on the plunger lane wall.
export const SKILL_TIERS = [
  { label: 'SHORT', y: 1290 },
  { label: 'MEDIUM', y: 1220 },
  { label: 'FULL', y: 1150 },
];

// The high-score plaque hanging inside the dome, top-left.
export const PLAQUE = { x: 60, y: 190, w: 175, h: 100 };
