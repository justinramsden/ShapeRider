# Shape Rider build 125: the dragon; the Seven is taken out

Status: built 21 Dec 2026. **Not yet played by Justin.** Every number in it is Claude's guess.

## Why

Justin, 21 Dec 2026, after playing build 124: "The Sevin needs some work. The runner is too small, and I didn't understand the bead part. The problem may have been that my momentum was over 1.5 so it was zoomed out far. Let's reimagine this boss." He asked for "a dragon with human arms", inspired by a well-known cartoon dragon. Then: "let's separate the Seven and this new dragon boss. Can we make a dragon boss breath a bed of fire after a deliberate ramp so you naturally jump over the fire and do tricks. Then maybe do an imitation thing with the dragons arms, or maybe like the mirror... Make it harder than the mirror." Offered two rules, he chose the second ("B sounds good"), three rounds ("try 3"), and: "Remove the seven for now, I still like the idea of the boss becoming a ramp, but nothing else from its".

## The dragon

"THE DRAGON" is a working name. It follows the Mirror in the round of bosses (Knot, Mirror, dragon). The drawing is the game's own, in ink and paper with only the fire red; it is not a copy of any other dragon.

- **The rule is the Mirror's turned round.** The Mirror says: do what I show. The dragon has learned your last jump, and only a shape it has not seen hurts it.
- **The loop.** It flies ahead, lays a ramp, stands past it and breathes a bed of fire back along the Line. Jump the fire off the ramp. Your landing is your answer.
- **What it wants.** One shape that was not in your last answer in the first round, two in the second, three in the third. A shape counts once in a jump. After two failures in a round it wants one fewer.
- **What you see.** A dark strip at the top: the shapes of your last answer, struck through, and a gold ring for each new shape wanted.
- **What it learns.** Whatever shapes you land over the fire, pass or fail, are what it knows next. A jump with no shape in it teaches it nothing.
- **The fire.** It reaches part of the way (45%, 60%, 75% by round) to where a half-charged jump at the speed you are bringing would come down. A real jump clears it; rolling off the lip does not. Riding or landing in it is a collision (minimum speed, momentum lost as for any hit) and no answer.
- **The ramp it lays** is lower than the Mirror's last ramp and lower still for a slow rider, so speed is kept and the jump is long.
- **The end.** Three blows. A sword doubles a blow and is worn by it, as with the Mirror. Then it falls ahead along the Line and its back is a ramp that throws the rider high.
- **Unbeaten,** it flies off after 110 seconds. No missile: that was the Seven's.
- **Size.** It is drawn larger as the view widens with momentum (up to 2.3 times), so it is about the same size on the screen at any speed. The page now tells any boss how wide the view is.
- Nothing in it is chosen by chance.

## The Seven

Taken out whole: its code, its card, its words and `tests/seven1.js`. It is in the repository's history at build 124. What is kept from it is the fallen boss as a ramp. The Ark is still behind Tune `The Ark (older boss)`, off; with it on, the Ark follows the Mirror in place of the dragon.

## Flagged: try these first

- **Whether the strip can be read.** Struck-through shapes and gold rings is the whole explanation on screen. The Herald's line at a stop says it in words, and is placeholder.
- **The reader of shapes.** You said a fast repeat "often reads as a slight variation". Here that helps you: a variation counts as a new shape. If it lets you through too easily, say so.
- **The fire may be too easy to clear at your speed.** It is set from a half-charged jump; the scripts landed at 1.3 to 3 fire lengths with momentum held at ×1.5 and ×2. It is meant to make you jump, and to punish not jumping.
- **Slow riders.** After a burn the rider is at minimum speed; the next ramp is lower and its fire shorter. Scripts were burnt once in 71 plain jumps.
- **The arms only wave.** They do not trace your shapes yet. That is drawing work for a later build if the fight is right.

## Words added and removed

All placeholder, in `docs/words-book.md`. Added: `THE DRAGON`, the Herald's two lines, `BURNT`, `NEW TO IT`, `NOTHING NEW`, `THE DRAGON FALLS`, `THE DRAGON STAYS DOWN`, `IT FLEW OFF`. Removed: every word of the Seven.

## Tests

The README quick-check list, run on the finished file from a scratch folder, 21 Dec 2026: every check passed (`falls 0` for every rider on both passes and with the build 122 switches on, `all cards pass`, `errors []`). New: `dragon1.js` (a jump with no shape never hurts it and it flies off; the same shape every time lands one blow and never another; new shapes every time beat it in three ramps, wanting one, two, three; with momentum held at ×1.5 and ×2 it is still cleared and beaten; landing in the fire is a collision and no answer; with the sword two answers end it). `boss5.js` covers it. Pictures were taken on the page in a headless browser at 712 by 375 (flying, fire and strip, fallen). Nothing was run on a phone.

## Not yet played

All of it.
