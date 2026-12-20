# Shape Rider build 123: a Pedlar between towns, speakers wait for a stop

Status: built 20 Dec 2026. **Not yet played by Justin.**

## Why

Justin played build 122 (17 minutes) and answered the whole list; his words are in `docs/game-design.md` section 20. In short: "In general the pace of the game feels better now." Bosses "about right", towns "right", hazards "much better now". What he asked to change is below.

## 1. The edge stays black on a course

- "Seems it's inverting the border colour, it would look better if it stayed black."
- A course inverts the picture's colours, and the black edge added in build 118 was inverted with it. The edge is now set so that it comes out black. Checked in a headless picture only, not on his phone.

## 2. A Pedlar between towns (Tune: `A Pedlar between towns`, on)

- "I did go a long time without seeing a shop, maybe we should force a Peddler after a time if there's been no town?" And: "Right for towns but we should add peddlers in between."
- Half way from one town to the next (75 seconds of Line, not counting a course) the stop is the Pedlar's. It does not end the leg, so the next town is still earned from the last town on.
- When the last stop was already the Pedlar (no town open), nothing is added.
- Measured with the scripted rider: towns about 5.5 to 6 minutes apart (4.5 to 5 in build 122, since the Pedlar's stop takes a little time), a stall of some kind about every 3 minutes.
- Switch off: build 122.

## 3. Speakers wait for a stop (Tune: `Speakers wait for a stop`, on)

- "There where several times where I went down an extremely fast downhill section and then an NPC appeared, I'd like to move all or most of the NPCs into towns or before or after Peddlers".
- On the open Line nothing a speaker has to say holds the rider any more. Whatever is waiting is said at the next stop, one speaker a stop, before the stall opens.
- A boss is announced by its banner (`THE KNOT AHEAD`) every time, never by a panel. The Herald's lines about how each boss is fought are said at a stop instead: at each stop he tells of the next boss, if it has not been told of yet. So the Knot is told of at First Bead.
- The Wayfarer's opening line stays where it was ("wayfarers opening line remains").
- Not built: ground that slows by itself for a speaker. Nothing speaks on the Line now, so there was nothing for it to do.
- Switch off: build 122, where speakers wait for a calm stretch of the Line.

## 4. More room before spikes (part of `More hazards`)

- "The double spikes sometimes appear without enough warning... maybe a little more space and less fast down hill before them would be better."
- Every spikes card has about 40% more run-in, and the ground leading to it is no steeper than a gentle slope. The ground does not brake; it only does not add speed there.

## 5. The dotted path

- "it works well, it starts maybe a bit too early. It's looks like coins at the fastest speed with the camera very wide."
- It comes up 2.4 seconds before the branch point, not 3. Each mark is a thin sliver lying along the path, not a round dot.

## Flagged: try these first

- **A line about a town may now be said at the Pedlar's**, a few minutes after that town, because it waits for the next stop. Say if that reads wrong.
- **With one speaker a stop, lines can queue up** early in a sitting (the rumours of towns). They come out one stop at a time.
- **A boss's first warning no longer stops you.** If the banner alone is too little notice for a boss you have not met, say so.

## Words added

- Tune labels: `A Pedlar between towns`, `Speakers wait for a stop`. In Copy settings: `no pedlar between towns`, `speakers on the open line`. No story words were added or changed; the Herald's boss lines are the same words, said at a stop.

## Tests

The README quick-check list, run on the finished file from a scratch folder, 20 Dec 2026: riders `falls 0` in 36 runs; bench `all cards pass`; `playX.js` `closed true errors []`; every other check passes or reports `errors []`, with `build1.js` and `words1.js`. Three page checks failed at first because of their own scripts and were changed: `rumour1.js` checks the older speaker rule and turns the new switch off, and `playTown.js` and `playTowns.js` now tap away the speaker who is heard before the stall. `turn1.js` and `far1.js` were extended (the Pedlar is met between towns; the rider is held for nothing but a stop; on the page the Herald speaks first at a stop, the stall follows, and a speaker alone holds nobody). `playTalk.js` checks the older rule and now turns the new switch off to do it. Nothing was run on a phone.

## Not yet played

All of it.
