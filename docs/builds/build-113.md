# Shape Rider build 113: momentum is not braked, and it opens ground

Status: built 14 Dec 2026. **Not yet played by Justin.** Every threshold and number here is Claude's first attempt.

## Why

Justin, 14 Dec 2026: "We should also count momentum to unlock certain areas and track formations. Add faster tracks to high momentum, don't try to slow them down, give them enough time to react to hazards."

Momentum is the `×1.23` beside the score. Every landed trick raises it, a hit halves what was gained, a fall loses it all. It has been in the game since the early builds, lowering friction so the same ground carries the rider faster.

## What the game was doing (measured on build 112)

The Director keeps a target speed for the rider. When the rider arrives faster than that, it lays flatter ground, even uphill. A skilled scripted rider, 45 minutes:

| Momentum | Over the target | Ground flattened | Slope laid, against what the land asked |
|---|---|---|---|
| ×1.0 to ×1.3 (left alone) | 82% to 87% of the time | 71% to 77% | 0.05 against 0.10 |
| held at ×1.5 | 86% | 74% | 0.05 against 0.09 |
| held at ×2 | 83% | 69% | 0.05 against 0.09 |

So the feeling of being slowed down was real, and it happened to good riders nearly all the time, at every momentum.

## 1. Momentum is not braked

From ×1.10 the braking fades, and from ×1.35 it is gone: the Director lays the slope the land asks for, whatever speed the rider brings. Below ×1.10 nothing changes.

| Momentum held at | Build 112: speed, mean and fastest tenth | Build 113 | Hits and bumps in 45 minutes, 112 then 113 |
|---|---|---|---|
| ×1.5 | 1,007 and 1,362 px a second | 1,233 and 1,675 | 94 (and 1 fall), then 47 |
| ×2 | 1,322 and 1,750 | 1,541 and 2,083 | 88, then 44 |

The scripted rider is hit half as often on the faster ground. Scripted riders are not thumbs, so treat that as "not worse", no more. (Corrected in build 115: part of that drop is because the rider is counted as resting about twice as often on the new ground, and resting removes hazards. And the scripted skilled rider, left alone, is above ×1.35 only 1% of the time; these numbers come from holding momentum fixed in the test.)

Tune > "Momentum is not braked" off is build 112.

## 2. Momentum opens faster ground

Each of these comes only while momentum is at or above its mark, and stops coming when momentum is lost (ground already laid ahead is still ridden out).

| Opens at | What | In the code |
|---|---|---|
| ×1.10 and up | The swells of ordinary ground are laid longer, in step with speed, so they pass under the rider at the pace they always did | `F.flow` |
| ×1.25 | A land of long fast swells | land `gale` |
| ×1.3 | The long ramp, which until now only a boss's finale had. Loops come up to three times as often | card `longkick`, card `loop` |
| ×1.4 | A new region: wide fast ground in teal, long swells, more air, more ramps and loops, about half the usual things to hit | region `reach` |
| ×1.5 | A land that is one long, steep, very fast run | land `chute` |

When one of these is open, the deal takes it six times in ten.

Nothing on screen says that momentum opened something. The ground changes and, in the Reach, so does the colour. Whether that is enough is for Justin to judge.

Tune > "Momentum opens faster ground" off is build 112.

## 3. Time to react

Two things decided how long a rider had: how long a hazard was on screen before it arrived, and how much clear ground it had in front of it.

- **Clear ground was a fixed length** (300 to 380 px before a nail, spikes, a thicket, a web). At speed that was less and less time. It is now laid by time: the same as before at ordinary speed, longer in step with any speed above it. Spikes in a row are spaced by time too, and the run-out after a nail can be longer. (Corrected in build 115: the spacing still has an upper limit of half a second at the rider's speed, so above about 1,120 px a second every row is half a second apart.)
- **The view widens further above about 1,000 px a second**, so what is ahead is on screen for about a second and a half.

| At ×1.6 to ×2 | Build 112 | Build 113 |
|---|---|---|
| A nail's own clear ground, at the speed expected | 0.40 s | 0.64 s |
| Hazards met above 1,300 px a second: on screen before arrival, median | 1.1 s | 1.5 s |
| The shortest tenth of those | 0.9 s | 1.2 s |

The second and third rows are worked out from the camera's rule, not measured on a phone.

**The cost:** at the highest speeds the picture is smaller than it was. At 2,000 px a second the view is about 3,400 px wide, against about 2,550 before.

Tune > "Room and sight for hazards at speed" off is build 112 for both.

## Not changed

- Courses. A course's ground has always been laid as for ×1, whatever the rider carries, and the room-by-time rule is switched off there. So the ground is exactly what it was: its fingerprint matches build 112 for every course, and is the same at ×1.0 and ×1.7. The rider keeps their momentum inside a course, as before. The medal marks stand.
- With all three switches off the game behaves as build 112 did, on average. It is not the same ride draw for draw, because the order of some random draws changed.
- Towns still open by the Now. Opening a town by momentum is possible with the same mark (`mo`), and is not built.
- The Tune > Copy settings text now ends with the momentum and the most it reached, so it can be reported.

## What to try first

1. **Build momentum and keep it.** Past ×1.35 the ground should stop fighting. Does it feel freer, or out of control?
2. **The Reach** (teal, from ×1.4) and the long ramp (from ×1.3). Do they feel like a reward?
3. **Hazards at speed.** Is there time to see each one and act? If not, say which kind.
4. **The smaller picture at very high speed.** Too small?
5. Send the Copy settings text after a fast run: it says how much momentum was reached.

## Tests

Whole quick list on the final code. Results are in the reply that goes with this build.

- New `tests/mo1.js`: at ×1.6 the ground is never flattened (69% with the switches off); the rider is faster and is not hit more; at ×1.0 nothing changes; gale, chute, the Reach and the long ramp come only with the momentum that opens them, never with the switch off, and stop when momentum is lost; a nail's clear ground is longer in time; a course's ground is the same at ×1.0 and ×1.7.
- By hand in the page at ×2 for 50 seconds: top speed 2,690 px a second, the view widened to about 3,700 px in the air, all three switches turn off and reset, `errors []`.

## Found while checking

- The first full run failed one check, `soon1` ("a fork not taken is not offered again inside 40 s"), by 1/120 of a second: 39.992 s. The test notes the chosen road one step after the game does, and the next fork can now come the instant it is allowed. The test now allows that one step. The game's rule is unchanged.
- `marks.js` suggests gold one step higher for The Long Afternoon and The Longest Hour (7 of 9 match; it was 8 of 9). The course ground is unchanged; the scripted rider reaches the course in a different state because the open ride before it is different. The marks are left as they are.
- Build 113 was not merged on its own. It goes to main with build 114, after one full run on the two together.

## Not yet played

All of it. The marks (×1.10, ×1.25, ×1.3, ×1.35, ×1.4, ×1.5), the six in ten, the length of the fast lands and the colour of the Reach are guesses.
