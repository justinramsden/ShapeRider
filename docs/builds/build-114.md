# Shape Rider build 114: a road from below, the floating torch, the chosen background, a gentler boss camera, bigger buttons

Status: built 14 Dec 2026. **Not yet played by Justin.** It goes to main together with build 113, which had not been merged on its own.

## Why

Justin, 14 Dec 2026: "when another track enters from below you should have to jump to switch to the upper track. Move the torch to a similar position as the sword, floating just beside the ball. The background i like the best is Gentle field, field grows with tricks, Rings off, field marks none, field line Slow. consider adding something else to this or creating an alternative back grounds for some areas. The bosses still zoom the camera out in a jarring way, zoom slower or not as much. MAke the flow, mega, rush buttons about 30% bigger"

## 1. A road that comes up from below no longer lifts you

At a fork where the second road rises from below and crosses yours, a rider on top used to be carried onto it at the crossing. Now you keep your own road. To take the upper road, be in the air over the crossing and come down on it.

One thing follows from it. After the crossing your own road is the low one, and the low road is the one that leads to a course. A course is something you go under to choose; it should never happen to a rider who is resting. (A scripted rider that only coasts was being taken into courses, which is how this was caught.) So **a fork that leads to a course is no longer drawn with the road from below.** It comes down from above or splits, as the other two kinds do. The road from below still appears at ordinary forks.

Tune > "Jump to take a road from below" off is build 113.

## 2. The torch floats

It floats just behind the ball, upright, with the same easy drift as the sword, and it no longer turns with spins and flips. The flame still points up the screen and leans back with speed. With the sword out it sits a little further back to stay clear of the hilt.

Tune > "Sword and torch float beside the ball" off puts both back on the body.

## 3. The background Justin chose is the default

Gentle field, grows with tricks, slow lines, **rings off, marks none**. The rings and the beads are still in Tune.

### "Something else", considered

One trial is built, off by default so the chosen background stays exactly as chosen:

- **Tune > Field by region > "Its own lines in each (test)".** Each region draws the same lines in its own hand: few and bold in the dunes, many and even in the peaks, broken into strokes in the terraces, faint in the hollows, bold and leaning forward in the Reach. Nothing new moves; a change eases in over several seconds.

Two more, described only:

- **Other weights.** A few large, faint, still bodies far behind the Line, with the lines bending toward them as they bend toward the rider. It would show that the field answers all matter and not only the hero. It is the idea closest to the theory, and the one most likely to bring back the discomfort if it moves, so it would have to stand still.
- **One slow thing per region**, such as a single band of colour that drifts across over a minute. Lowest risk, least meaning.

## 4. The boss camera

Three changes together: the view blends toward the boss over about six seconds, not two; it leaves less empty room above the boss, so it widens less (often not at all on level ground); and it widens to 3,200 px at most, not 4,200.

Tune > Boss camera > "Build 113" is the old framing.

## 5. Bigger power buttons

FLOW, MEGA and RUSH are 120 by 78 px (they were 92 by 60), with their text and level pips scaled to match. On a screen narrower than 700 px they grow by 15% only, so they do not reach the Menu button.

Tune > Power buttons offers Large (default), Build 113, Between and Larger.

## Tests

Whole quick list on the final code, builds 113 and 114 together. Results are in the reply that goes with this build.

- `tests/fork2.js` now checks the new rule: on top at a road from below, the rider keeps the low road; a jump over the crossing comes down on the upper road (3 seeds); with the switch off the rider is lifted as before. Course forks as the game deals them never use the road from below.
- By hand in the page: torch and sword both floating; buttons 120 by 78 starting 465 px from the left on an 844 px screen; the defaults report no rings and no marks; the region lines in the terraces and the Reach; every new Tune entry changes and resets; `errors []`.

## Medal marks

`marks.js`, on builds 113 and 114 together, suggests gold one step higher for The Long Afternoon and The Longest Hour and one step lower for Second Thoughts (6 of 9 match; build 112 had 8 of 9). The courses' ground is unchanged. The scripted rider reaches a course in a different state than before, because the open ride and the forks before it changed. The marks are left as they are; if a course feels too easy or too hard for gold, say which.

## Not yet played

All of it. The boss camera was changed by its numbers and has not been watched through a boss fight.
