# RAMEN ALLEY

[![make.fun](https://make.fun/badge/best-pinball-game-20261208-1600.svg)](https://make.fun/c/best-pinball-game-20261208-1600)
[![rank](https://make.fun/badge/best-pinball-game-20261208-1600/Abkhas/pinball-entry-v21/rank.svg)](https://make.fun/c/best-pinball-game-20261208-1600)
[![reward](https://make.fun/badge/best-pinball-game-20261208-1600/Abkhas/pinball-entry-v21/reward.svg)](https://make.fun/c/best-pinball-game-20261208-1600)

A lantern-lit noodle street pinball, built for the
[best pinball game](https://make.fun/c/best-pinball-game-20261208-1600) bounty.

Three order ticket rails (NOODLE, BROTH, TOPPING) cross a dense mid-field,
each a bank of targets that fills an order; every completed order raises the
next payout. The chili spinner brews SPICE, spice multiplies BROTH payouts,
and broth lifts ticket values — the two economies feed each other both ways.
Tickets from the rails light the five-stop alley tour (COUNTER, STOVE,
LANTERN ROW, NOODLE CART, MASTER'S BOWL) along the brass rail, and every
lit stop changes a rule mid-ball. Three rail rides — the LANTERN RAMP, the
BROTH ramp and the MASTER'S rail — each a real ride with state. Lock three
bowls for STEAM multiball, complete all three rails for LANTERN FESTIVAL
multiball, then ride the MASTER'S rail in the MASTER'S BOWL wizard. The
multiplier steps up on aimed shots and down on a whiff, never on a timer.
Orders stay on the counter across a drain.

The choice is printed on the table: BANK NOW — SAFE at the ticket counter,
or RIDE THE CHILI RAIL — x3, where a drain loses the unbanked tickets. The
ORDER LOG between the slingshots receipts every shot that paid.

## Play

`node serve.ts` serves `game/` on http://localhost:8080. Z / left flipper,
/ or Shift / right flipper, Space to plunge (hold to charge), C to bank,
B to ride the chili rail, N to nudge, M to mute, P to pause.

## Shots

`node dev/shots.mjs` takes the four staged screenshots into
`screenshots/`. `node dev/playtest.mjs` plays the game with the autopilot
and reports page errors.
