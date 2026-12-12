# Shape Rider build 108: pace back up, the Pedlar's fire, beads in the field, the floating sword

Status: built 12 Dec 2026. **Not yet played by Justin.** Every number and every drawing below is Claude's first attempt.

## Why

Justin, after playing build 107: "It seems to follow at the right speed. Overall the pace seems to have slowed. There are some overly long and flat areas. I'd like to have the shield available more often at shops. Also I'd like to differentiate the Peddler, I'd like him to feel like a lone merchant rather than a town with a wall and guards, maybe he has a rolling camp fire before him. Also the line and dot segments in the background feel out of place and don't make any sense or help the game, we should think of something else interesting to have in the back ground. Also I'd like to move the sword position, it currently looks like a horn on the ball, maybe it should just float slightly overhead pointed forward. Implement what ever changes you think you can this turn and save the rest of the ideas for later."

So: the Director's response speed stays as it is. Everything else in that message has a change here, and what was not built is saved in `docs/ideas-bank.md` under "Saved for later".

## 1. Pace

Two Tune switches, both on. Off is build 107 for each.

**Livelier calm.** Build 107 made the world calmer when effort was low. Four parts of that are changed:

| | Build 107 | Build 108 |
|---|---|---|
| Speed the Line asks for when you are doing little | Lower, by up to half of what attention gives | As in build 106: doing little makes the Line plainer and safer, never slower |
| The point where the world starts lifting (effort) | 0.45 | 0.3 |
| Doing nothing lowers engagement by | up to 50% | up to 35% |
| Doing nothing stretches a relax by | about half | about a sixth |
| The long breath after tension | 14 to 18 seconds | 9 to 12 seconds |

**Shorter plain runs.** Measuring the scripted riders showed where the long flat areas come from, and it was mostly not build 107. In builds 106 and 107 alike there was a plain stretch of over eight seconds about every two minutes, some as long as twenty seconds, and about two thirds of that time was ground the game holds open on purpose: the plain pieces laid after a loot box (five, then four more seconds once you open it) and after a drop (six). Those are now three pieces and three seconds after a loot box, and four pieces after a drop.

Measured (five seeds, eight minutes each):

| | Build 106 | Build 107 | Build 108 |
|---|---|---|---|
| Skilled rider, points a minute | about 3,000 | about 2,870 | about 3,160 |
| Skilled rider, share of time on plain ground | 31% | 32% | 27% |
| Skilled rider, plain stretches over 8 s in 40 minutes | 17 | 16 | 15 |
| Clumsy rider, share of time on plain ground | 35% | 37% | 30% |
| Clumsy rider, plain stretches over 8 s in 40 minutes | 25 | 20 | 14 |

The scripted riders' average speed did not change between builds 106 and 107 (about 725 for the skilled one), so they do not show the slowdown Justin felt. The likeliest reason is that a person's effort reads lower than the scripted rider's between tricks, which is what the first switch addresses. That is a guess until he plays.

## 2. The shield is on every stall

A stall now always carries the shield while you could hold another (it was 4 stalls in 5). Tune, **Shield always in stock**; off is the old chance.

Not changed, and possibly the real cause: the first shield costs 300 coins and the second 900. If "available more often" meant "I can rarely afford the second one", the price is what to change. That is Justin's call.

## 3. The Pedlar rides alone

A stop with no town (which happens when every open town's course is already at gold, or none is open) used to borrow the town's wall and guards. Now:

- no wall and no guard;
- a small fire on one wheel rolls ahead in their place. Its flames are gold and pale yellow, never red, and it cannot hurt you. It is not an obstacle;
- when you come up on it, it keeps pace just ahead, in front of the Pedlar, for as long as the stall is open. When you ride on, it leaves ahead with him;
- no town tune plays. The Pedlar keeps the open Line's music.

Tune, **Pedlar rides alone**; off is the wall and guards.

One consequence: a wall gave points for going over or under it, and a guard was something to fight. A Pedlar stop now has neither.

## 4. Beads in the field

The pendulums (the line and dot segments) are gone. As a first candidate for "something else interesting": beads threaded on the field's own tall lines.

- Each bead is a small weight falling along its line.
- They fall toward your side of the Line: down when you ride on top, up when you ride beneath.
- They fall faster the heavier you ride, and hang still when you are weightless.

So they show which way is down and how much you weigh, and nothing is drawn that is not already part of the field. They are small, pale and slow on purpose, after the discomfort of build 103.

Tune, **Field marks**: beads, pendulums (build 103), or none. Three other candidates are written up in the ideas bank.

## 5. The sword floats

The sword no longer sits on the body. It floats a little clear of the rider, on the side away from the Line (overhead on top, below when you ride beneath), pointing the way you are going. It does not turn with spins and flips. The gold studs for strikes left are still on the blade.

Tune, **Sword floats overhead**; off is the old place.

## What to watch when playing

**Test these first.**

1. **Is the pace back?** If it still feels slow, turn on Tune, "director readout", and tell me roughly what "effort" reads while you ride normally. That number is what I am missing.
2. **Are the flat areas shorter?** In particular the ground after a loot box. If opening a box now feels rushed (hazards arriving before you have seen what you got), "Shorter plain runs" went too far.
3. **The Pedlar's stop.** Does it read as a lone merchant? Is the fire clearly friendly? Does the stop feel empty without a wall to jump?
4. **The beads.** Do they belong, or are they just different clutter? Compare "None".
5. **The sword.** Does it read as a sword carried, and is it out of the way of the rider's shape during tricks?

## Tests run

The whole README quick list, run from a scratch folder. All pass. One fault was found and fixed on the way (below), and the checks it touches were run again on the fixed code.

- `build1`: `build 108 | README 108 | errors []`.
- `test5` idle, clumsy, random, skilled: `falls 0` on all three seeds, each run twice, and once more after the fix.
- `bench`: `all cards pass`.
- `effort1`: `all passed`, four runs in a row. Two of its checks were changed for this build: a long breath is now 9 to 12 seconds, and "the world follows" is now checked on the lift side (an active rider is laid harder ground than with the switch off), because the calm side is mild by design in this build.
- `pick1`, `soon1`, `fork2`, `wear1`: `all passed`. `rest1 300`: falls 0. `wall1`: stuck 0. `course1`: each course's ground the same every time. `swing1`: falls 0. `town1`: 36 ok, 0 bad. `after1`: 0 hazards inside 7 seconds. `nail1`, `boss5`, `variety`, `coins1`: ran clean.
- Page checks: `playField` `all passed`; `playKeep` `all passed`, including the Pedlar's stop (no town name, no header, the Pedlar at the stall); `playTalk` `all passed`; `playX` `errors []`; `playG sword` `errors []`; `playTown` `errors []`, course done; `playTowns` `errors []` in all nine; `playOrder 9 2 low` `errors []`, forks 8 to 20 seconds after each town, no owed course dropped.
- By hand, in the real page: a Pedlar stop has no wall and no guard, the fire is met and keeps 262 ahead while the stall is open, and leaves ahead when you ride on; the sword floats above on top of the Line, below when beneath it, and in the air; no errors.

**The fault found.** The fire first vanished about 14 seconds into an open stall. The game freezes creatures when the player has not touched the screen for ten seconds, so that nothing happens to someone who has put the phone down; the fire froze too, and the rider rolled away from it. The fire now keeps rolling regardless. It showed up only because one test leaves a stall open for over a minute.

`marks` (medal marks) ran, and as in build 107 its suggestions moved a step or two of 500 in both directions (five courses now match their marks exactly; A Near Miss is suggested one step up; The First Leap, Heartbeat and The Quiet Hour one or two steps down). Its scripted rider reaches each course over the open Line, which changed again, so it arrives at a different speed. The courses' own ground is unchanged, and no mark was changed.

## Not played, and guessed

- Everything in this build.
- The pace numbers (the pivot of 0.3, the 35%, the breath of 9 to 12 seconds, three plain pieces after a loot box) come from scripted riders.
- The fire, the beads and the sword's new place are first drawings, checked in still pictures from the real page and not in motion by a person.

## Next (Claude's recommendation, unchanged)

1. The weight clock.
2. The story program, with a "more" button and all words in one block.
3. A first music sketch in the new style.
