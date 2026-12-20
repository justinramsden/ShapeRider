# Shape Rider build 121: time in town costs, and the older repeat rule again

Status: built 20 Dec 2026. **Not yet played by Justin.**

## Why

Justin played build 120 (best 34,148 a minute; all nine towns and nine golds in 24 minutes; one boss) and said, 20 Dec 2026:

- "I think the town marks are good where they are. I tried a bit harder than usual and remember I am practically an expert at this game now." The marks are left alone.
- "the score repeat isn't really working as expected, if I try to do just the same move as fast as I can it often reads as a slight variation and doesn't lose percentage." Then: "maybe the repeat rule was better before we recently changed it?"
- "while at the Peddler I did this and got my now over 70,000, do we pause cool downs during shops? I don't think we should, spending time in town or paused should cost Now and momentum and upgrades." And: "let the bought levels continue to slowly wear off."

## 1. The older repeat rule is the default again

- `Repeats counted by jumps` is off. The rule of builds 45 to 119 is back: a shape is worth less each time it is among the last six shapes traced. A misread shape still counts against itself there, which the rule by jumps could not do.
- The rule by jumps is still in the file behind its switch, to compare.

## 2. Time in town costs (Tune: `Time in town costs`, on)

- Checked first: until now, while a panel held the rider, the Now's minute stood still and bought levels did not wear. Points scored at a stop piled up with nothing draining, which is how the Now passed 70,000 at the Pedlar's.
- Now, while a shop or any other panel holds the rider: the Now's minute keeps running; momentum eases toward ×1 (×1.60 falls to ×1.19 in 70 seconds); bought levels go on wearing off at their usual rate.
- Not changed: how fast the powers recharge. Nothing is taken at once on entering a town; it is all by time spent.
- Switch off: builds 106 to 120.

## Asked for and not in this build

Bosses throughout the game, longer between towns, more hazards (about two crawlers, two bushes and two webs in 24 minutes), more track variety. These share the Director's schedule and come together in the next build.

## Words added

- Tune label: `Time in town costs`. In Copy settings: `time in town is free`, `repeats counted by jumps`.

## Tests

The README quick-check list, run on the finished file from a scratch folder, 20 Dec 2026: riders twice each, `falls 0` in every run; bench `all cards pass`; `playX.js` `closed true errors []`; every other check passes or reports `errors []`, with `build1.js` and `words1.js`. New: `cost1.js` (a rider held for 70 seconds: the Now 6,000 to 0, momentum ×1.60 to ×1.19, a bought level's life 1.00 to 0.74; with the switch off none of them falls). `repeat1.js` still passes for the rule behind its switch. The other scripted checks keep their own settings, so they run with time in town free. Nothing was run on a phone.

## Not yet played

All of it: whether the cost in town is felt as fair, and whether it makes shopping feel rushed.
