# Shape Rider build 128: the Knot can be caught at full speed

Status: built 1 Jan 2027. **Not yet played by Justin.** The numbers are Claude's guess.

## Why

Justin, with a picture of the Knot ahead of him at momentum ×1.86: "this boss if you encounter it while already going fast is seemingly impossible to catch".

## The cause

The Knot keeps its distance by the speed you were riding when it appeared: ride about that speed and it stays ahead, ride faster and it comes back to you. A rider already near full speed has no faster to ride, so it stayed out of reach for its whole minute.

## What changed

It tires. For the first six seconds it is as before. Then the speed you must beat falls steadily, to 55% of what it was by twenty-two seconds. A rider who only holds the speed they met it at comes under it in about 12 to 20 seconds; riding faster still brings it sooner.

## Flagged

- At low speed it may now be too easy to reach. Say if so.
- The other bosses were not checked for the same fault. The Mirror and the dragon set themselves from your own scoring, not your speed, so I do not expect it there; that is reasoning, not a test.

## Tests

Run from a scratch folder, 1 Jan 2027, a part of the README list and not all of it (the change is one line in the Knot): `build1`, `words1`, `knot1`, `dragon1`, `boss5`, `turn1`, `tune1`, `far1`, `path1`, `playTalk`, `playX` (`errors []`), the bench (`all cards pass`) and the four riders twice (`falls 0`). New: `knot1.js` (a script that never rides faster than when the Knot appeared, at momentum ×1, ×1.5 and ×1.9, comes under it in 12 to 19 seconds; before the change the Knot never came nearer than where it appeared).

## Not yet played

This, and the dragon of build 127.
