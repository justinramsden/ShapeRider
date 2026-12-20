# Shape Rider build 120: the repeat rule by jumps

Status: built 20 Dec 2026. **Not yet played by Justin.**

## Why

Justin, 19 Dec 2026: "you can practice the same combo and keep doing over and over, does the point reduction apply to repeating the same tricks as your last jump? can we remember two back, so you need to master at least 3 linked combo tricks to score perfect points fast." On 20 Dec: "The goal is to discourage repetition and encourage players to be a little creative." Claude set out a rule and he said "All sounds good. Go".

## The rule (Tune: `Repeats counted by jumps`, on)

- A jump's combo is its shapes in the order traced, each thumb's apart.
- The same combo as the last jump: its shapes pay a quarter, in points and in the speed they give back.
- The same combo as the jump before that: half.
- Anything else: in full. So three combos in rotation always pay in full, and the same shapes in another order are another combo.
- Inside one jump the same shape again is worth half, then a quarter, and so on. Otherwise one shape traced three times would be a way round.
- A jump with no shape in it is not a combo and is not remembered.
- Spins, rolls, time in the air and the two-hands bonus are never reduced, as before.
- When a combo was cut, the landing banner shows `×½` or `×¼` beside the points, and each shape's worth in it is the reduced one.
- Switch off: the rule of builds 45 to 119 (a shape is worth less each time it is among the last six shapes).

## What stays on the older rule, and why

- **Powers.** FLOW, MEGA and RUSH plan their own tricks against the last six shapes of powers and grinds, and still do. Tried first with powers exempt: every power flight paid about a fifth more and pressing a power became the way round the rule. Kept as it was, a power pays about what it did.
- **Grind tricks** on a rail.

## Measured

- Medal marks (`tests/marks.js`, run with the rule on): the suggested marks are within one step of today's for every course but The Long Afternoon, which was already a step out. The marks are left alone.
- Riders with the rule on: idle, clumsy, random, skilled, `falls 0`.
- **Not measured: what it does to Justin's own points a minute.** A rider who repeats one combo will score much less; his best of 20,000 to 24,000 came under the older rule. The town marks of build 118 (2.5 times) were set from those numbers and may now be too high. That is the first thing to look at.

## Words added

- Tune label: `Repeats counted by jumps`. On the landing banner: `×½`, `×¼`. In Copy settings: `repeats counted by shapes`.

## Tests

The README quick-check list, run on the finished file from a scratch folder, 20 Dec 2026: riders twice each, `falls 0` in every run; bench `all cards pass`; `playX.js` `closed true errors []`; `path1.js` passes (the dotted path's copy of the rules is not touched by this); every other check passes or reports `errors []`, with `build1.js` and `words1.js`. New: `repeat1.js`, nine checks of the rule, all passing. Apart from `repeat1.js`, the scripted checks keep their own settings and so run the older rule; the measurements above were made on a copy with the rule on. The banner's mark was looked at in one picture. Nothing was run on a phone.

## Not yet played

All of it: whether the rule is felt, whether a quarter and a half are the right cuts, whether the mark on the banner is noticed, and whether the town marks still fit.
