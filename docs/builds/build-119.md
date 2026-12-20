# Shape Rider build 119: the progress line in shops

Status: built 20 Dec 2026. **Not yet played by Justin.** He confirmed on 20 Dec that the side bars are black in build 118.

## Why

Justin, 18 Dec 2026: "We need the game to show your progress and make it seem important. Some very brief progress bar showing how many courses/towns you've defeated and how many remain. It should be very brief, not interfere with action at all. Just show it during shops. Away from the shop buttons and thumb control areas." And: "beaten at gold only, part-filled for lesser medals".

## What changed

- While a shop is open, nine beads on a short line sit under the coins at the top left, one for each town in order. No words.
- Faint and hollow: not reached. Dark ring: reached. A third or two thirds full: bronze or silver on that town's course. Solid gold: beaten. The town being visited has a second ring.
- It is drawn only while the shop panel is up, clear of the panel, the power buttons and both thumbs (checked at 712 by 375).
- Tune: `Progress line in shops`, on.
- Not built from the proposal in `docs/game-design.md` 18.9: the flash and sound when a bead fills, and any pulse.

## Still not built from the plan (19.10)

Showing a town's mark more clearly, speakers only in towns, and the repeat rule by jumps. The repeat rule changes every score, so it gets its own build with the marks measured again.

## Words added

- Tune label: `Progress line in shops`. In Copy settings: `no progress line`.

## Tests

The README quick-check list, run on the finished file from a scratch folder, 20 Dec 2026: riders twice each, `falls 0` in every run; bench `all cards pass`; `playX.js` `closed true errors []`; every other check on the list passes or reports `errors []`, with `build1.js` and `words1.js`. The beads were looked at in one picture of a shop at 712 by 375, with a gold, a silver and a bronze set by hand. No check reads the beads. Nothing was run on a phone.

## Not yet played

Whether the beads read as progress at a glance without words, whether they feel important enough, and whether the higher town marks of build 118 are the right height.
