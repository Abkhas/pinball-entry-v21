// RAMEN ALLEY table constants: dimensions, physics, scoring. One source
// of truth so the physics, the layout and the renderer can never drift apart.
export const W = 900;
export const H = 1400;
export const BALL_R = 16;
export const GRAVITY = 1500;
export const MAX_SPEED = 2300;
export const STEP = 1 / 60;
export const SUBSTEPS = 4;
export const WALL_REST = 0.35;
export const BUMPER_KICK = 720;
export const SLING_KICK = 640;
export const FLIPPER_LEN = 105;
export const FLIPPER_R = 13;
export const FLIPPER_REST = 0.5; // radians below horizontal at rest
export const FLIPPER_UP = -0.5; // radians above horizontal when fired
export const FLIPPER_SNAP = 0.05; // seconds to snap up
export const FLIPPER_RETURN = 0.22; // seconds to fall back
export const BALLS_PER_GAME = 3;
export const DRAIN_Y = 1362;
export const PLUNGER_X = 838;
export const PLUNGER_TOP = 1150;
export const PLUNGER_BOTTOM = 1330;
export const LANE_WALL_X = 802;
export const DOME_CX = 450;
export const DOME_CY = 350;
export const DOME_RX = 415;
export const DOME_RY = 320;

// Scoring (points, before the whiff-stepping multiplier where noted).
export const PTS = {
  bumper: 1000,
  sling: 500,
  spinner: 2500,
  lane: 2500,
  bankTarget: 5000,
  bankComplete: 25000,
  lanternRide: 10000,
  lanternBonus: 25000,
  brothRide: 10000,
  masterRide: 15000,
  lock: 15000,
  skillTier1: 10000,
  skillTier2: 25000,
  skillTier3: 50000,
  jackpot: 250000,
  wizardJackpot: 500000,
  tourStop: 20000,
  spice: 2500,
  counterBank: 5000,
  chiliRide: 7500,
};

// The five alley stops, in tour order. Their lamps are the visible ladder.
export const TOUR_STOPS = ['COUNTER', 'STOVE', 'LANTERN ROW', 'NOODLE CART', "MASTER'S BOWL"];
// The three ticket rails crossing the mid-field, in bank order.
export const RAILS = ['NOODLE', 'BROTH', 'TOPPING'];
// Fairness rule, shown as a pill on the table.
export const FAIRNESS = 'ORDERS STAY ON THE COUNTER ACROSS A DRAIN';
// The bank-vs-risk choice, printed on the apron strip.
export const BANK_LABEL = 'BANK NOW — SAFE';
export const RISK_LABEL = 'RIDE THE CHILI RAIL — x3';
export const RISK_COST = 'DRAIN LOSES UNBANKED TICKETS';
// The named rival the shown score chases on the cover.
export const RIVAL = 'MASTER CHEN';
export const RIVAL_SCORE = 240000;
