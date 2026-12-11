# Shape Rider build 103: the field, and the world retold as time and gravity

Status: built 11 Dec 2026. **Not yet played by Justin.** Every line of new wording is Claude's first pass.

Justin: "I want to use the new artistic concept instead of the older visions for the game world. Those background images you made are very cool, let's begin adding backgrounds in those styles and updating all the game text to be related to the new ideas of presenting an alternative understanding of time and gravity. Have the characters present my theory ideas in a 'lore friendly' way."

## What changed

### The background (drawn only; the simulation is untouched)

- The far Lines, their riders, the giant trick shapes and the motes are replaced by **the field**. The Line's tick marks grow tall and fill the screen. They stand straight where nothing is heavy and bend in toward the rider's weight. Rings fall in toward the rider. Small pendulums take the place of the motes.
- **Weight runs every clock.** The field moves at the weight the rider feels:
  - At the top of a jump, nothing. The colour drains, the ticks stand straight, the pendulums stop mid-swing. The view still slides past.
  - On the Line, steady. More at the bottom of a dip than over a crest, read from the Line's own curve.
  - Heavy, strong: it deepens to indigo and pulls in tight.
  - In a low gravity zone, slower.
  - Riding under the Line, every pendulum swings over to hang the other way.
- **Quiet to loud.** At rest it is thin lines on the region's paper. It grows loud (bands of colour, broad rings) with clean landings, spins, FLOW, MEGA and RUSH, and fades over about fifteen seconds.
- **A collision drains it** flat and pale at once. It comes back as the red fleck shakes loose.
- In a course the whole picture is swapped light for dark as before, field included.

Tune:

- **Background**: Field (default), or Lines (the build 63 look), to compare.
- **Field at rest** (0 to 1, default 0.15): how loud it is before any tricks. 1 is fully loud all the time.
- **Field grows with tricks** (default on).
- **Weight runs the clocks** (default on). Off, the field runs steadily, to judge whether the stillness in the air is worth having.
- **Scenery** off still removes all of it.

### The words

Nobody explains the theory. The Wayfarer states it plainly. The townsfolk believe the opposite: every town keeps a moment and says it is still there below. See the table in `docs/world-concept.md`.

The Wayfarer's opening: "A round one, and rolling already. Left thumb leans you heavy. Right thumb leaps. Mind your weight: out here it is the only clock there is."

The Wayfarer's lines, in the order they come (one every six to eight minutes, so most of them take a long ride to reach):

1. They say the Line was drawn in one stroke, and whoever drew it never lifted the pen. One Line. All the rest is folds.
2. Folk here talk about time. I went looking for it. All I ever found was weight, and things moving because of it.
3. The gold? Figments. Where weight is busy, folk imagine time, and this is what it sheds. Spend it quick: nothing bought lasts, because nothing does.
4. At the top of a leap you weigh nothing. Watch the world then. Nothing happens in it until you come down.
5. There is a rider out here who copies anyone it meets. Never show it the same trick twice. (unchanged)
6. Keep rolling. What stops has no weight to spend, so nothing ever happens to it again. That is all the red is.
7. The towns say their best moments are kept below. Nothing is kept. They carry them, and carrying is heavy.
8. Somewhere ahead the Line ties itself in a Knot. Things live in knots. (unchanged)
9. Do not look back for where you have been. The Line lets go of it. There is only here, and you on it.
10. Every town keeps its own shop, and its own keeper. The Pedlar keeps the road between. Do not haggle. (unchanged)
11. Some say the Line has an end. I say there is no later for it to end in.

What the Wayfarer tells at each town, once:

- First Bead: The first of them to leap said that at the top she weighed nothing, and nothing happened at all. They keep that leap. Take the low road and weigh it yourself.
- The Decree: A king ordered one good afternoon never to end. It ended. The town carries it about and calls it kept. Ride it well enough and they can put it down.
- Long Bowl: A warrior swore to hold this bowl until relieved. They say he swings there yet. A weight, swinging: that is every clock there ever was.
- Stair: The wizard climbed the stair to look at tomorrow. At the top there was no next step. There never is one, until a foot is on it.
- Metronome: This town counts every beat so that none go missing. A beat is only a weight coming down. Stop the weight and see what is left to count.
- The Remembering: Someone here stood where the road split, chose, and wished they had not. There is no other road where they chose well. There is only the one they are on.
- Hush: Something was about to happen here, and everyone breathed in. They are waiting for what comes next. Nothing comes next. You go and meet it.
- Thin Place: A red thing came within a tick of this town, and missed. It is long gone. The flinch is still here, and the flinch is what they keep.
- Lull: Nothing went wrong here once, for as long as a weight takes to fall. They call that an hour and say they kept it. All they kept is the telling.

Keepers' greetings that changed (each keeper has two; the other one, and every line said after a guard is killed, is as it was):

- The Threader: One Line, and all of us threaded on it. Spend your gold here.
- The Day Clerk: By decree it is still that afternoon. Do not ask which.
- The Relief: We tell the hours by his swinging. It is the only clock I trust.
- The Apprentice: He climbed to look at tomorrow. Everything must go.
- The Counter: I count the beats. Somebody must, or where would they go?
- Maybe: Somewhere another you bought the other one. I like to think so.
- The Whisperer: shh. the stock won't keep. nothing does.
- The Pedlar: Buy it now. There's no later to buy it in.
- After a purchase, any keeper may now say: It will not last. Nothing does.

The Herald:

- A rumoured town now "is only there for those carrying N coins or more" (it read "only shows itself to").
- The Ark: "A ship hangs above the Line where nothing weighs, cannons lit." The Mirror: "It is only what was done, wearing a shape. Watch it, then do better." The Knot: "The Line has knotted itself ahead, and something sits in the fold." What to do in each fight is worded as before.

Labels: a town's course is now shown as **Keeps: The First Leap** in the shop header and after the shop. It read "Below:".

Left as they were: trick names, button labels, the arcade call-outs (STOMP, hard landing and so on), course names and their one-line descriptions, shop prices and item descriptions.

### Documents

- `docs/world-concept.md` is rewritten around the new concept. The earlier story is summarised at its end.
- `CLAUDE.md` has a new section, Design strategy.
- `docs/time-and-gravity.md` marks what is built.
- `docs/ideas-bank.md` carries a warning that its ideas were written for the old story, and takes the unbuilt hazard ideas that were in the world concept.

## What to watch when playing (test these first)

- **Comfort.** Play a bumpy stretch and a fast stretch with Field at rest at 1. If the moving bands or the bleaching in the air are tiring or feel like flashing, say so at once. Brightness changes are eased over a third of a second and the bands keep one lightness, but only your eyes can pass this.
- **Does the stillness in the air read as the idea, or as the game hitching?** Compare with "Weight runs the clocks" off.
- **Red.** With the field loud, are spikes, nails and blades still the first thing you see? In the pictures they are, but those are stills.
- **The phone.** Frame rate was measured only on a desktop (58 frames a second with the loud field, 60 with the old Lines). If the phone stutters, set Background to Lines and tell me.
- **Which way the dial turns.** Built as: more weight, more happens; no weight, nothing happens (a pendulum). The other reading (deeper gravity, slower clocks) is the opposite. Your notes may settle it.
- **The words.** Read the lists above. Anything that is not your theory, or that explains too much, mark it.
- A reused name: townsfolk still say "below" and "kept", now as their belief. If you would rather drop those words altogether, say so.

## Tests

- New: `tests/playField.js` (in the README quick-check list). It checks from the real page that the field is near weightless and bleached in the air, over 1.5 when heavy on the ground, fed by a clean landing, drained by a collision, never able to take a hue outside 55 to 275 in any region or town, still under reduced motion, and that the old Lines still draw. Result: all passed.
- The full quick-check list was run. See the commit message for the results.
- The simulation was not changed, apart from the wording of lines it holds.

## Not yet played

All of it. Also not built yet from the plan: tricks folding the field, the Line letting go behind the rider, music on the weight clock, the course clock, and the regions.
