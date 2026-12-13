# Shape Rider build 111: slower field lines, and rings that can be switched off

Status: built 13 Dec 2026. **Not yet played by Justin.** The new line speed is Claude's first attempt.

## Why

Justin, after playing build 110: "The time effects are working, it may help the story, but it might mess with game play, let's leave it as it is for now though. The background is still causing discomfort, can we try slowing down the vertical field lines speed of travel. Or do a test where I can shut off the circles around the character and judge if the problem is just the vertical lines."

So the weight clock stays as built, and this build does both things he asked for in the background.

## 1. Slower field lines

The tall lines slid past at half the camera's speed. They now move at 0.15 of it, a little under a third of their old speed. The coloured bands between them and the beads on them move with them, so those slow down equally.

Measured in the real page on the same scripted ride: 1.75 lines crossed any point of the screen each second before, 0.49 now.

Tune, "Field lines": Slow (this build), Build 110, Very slow (0.06), Still (the lines stay where they are on the screen and only bend toward the rider).

## 2. Rings: Off

Tune, "Rings", has a fourth choice, "Off (not drawn)". Neither layer of circles is drawn. The soft glow under the rider stays, since it is not a circle that moves.

The rings' own speed is unchanged from build 109. In build 109 I made them run faster when the lines are quiet; that still reads the camera's speed, not the lines' new speed, so slowing the lines has not sped the rings up. One thing changed at a time.

## How to use this to find the cause

Four short rides, changing one thing each time (Tune, then "Reset to defaults" to return):

| Ride | Rings | Field lines | If this one is comfortable |
|---|---|---|---|
| 1 | Slow (default) | Slow (default) | the line speed was the problem, and this build fixes it |
| 2 | Off | Slow | the rings are the remaining problem |
| 3 | Slow | Still | the lines' travel is the remaining problem |
| 4 | Off | Still | if even this is uncomfortable, it is neither: look at the bending of the lines toward the rider, the colour bands, or the beads |

Two other things in the field also move and are not touched here: the lines bend toward the rider and follow the rider up and down the screen, and the bands slowly change colour. If ride 4 still bothers you, those are next.

## The weight clock (build 110)

Played. Justin: "The time effects are working, it may help the story, but it might mess with game play, let's leave it as it is for now though." Kept as built. Whether it hurts play is still open, and his to judge over more rides.

## Tests run

The whole README quick list, from a scratch folder. Only the drawing changed in this build; the simulation is the same as build 110.

- `build1`: `build 111 | README 111 | errors []`.
- `test5` idle, clumsy, random, skilled: `falls 0` on all three seeds each, twice.
- `bench`: `all cards pass`.
- `clock1`, `effort1`, `pick1`, `soon1`, `fork2`, `wear1`: all passed.
- `rest1 300` falls 0; `wall1` stuck 0; `course1` the same ground every time; `swing1` falls 0; `town1` 36 ok, 0 bad; `after1` 0 inside 7 s; `nail1`, `boss5`, `variety`, `coins1` clean.
- `marks`: eight courses match their marks; The Long Afternoon is suggested one step lower, as in build 110.
- Page checks: `playField` all passed; `playTalk` all passed; `playKeep` all passed; `playX` `errors []`; `playG sword` `errors []`; `playTown` `errors []`; `playTowns` `errors []` for all nine towns; `playOrder 9 2 low` `errors []`, 0 owed courses dropped.

By hand in the real page: line speed measured at both settings (above); rings off photographed; "Reset to defaults" puts both Tune entries back; `errors []`.

## Not yet played

This build. Still not played from earlier builds: 104 to 106, 108, and build 109's shield prices and fork timing (not mentioned in his notes on 109 or 110).

## Next

Unchanged: the story program, then a first music sketch on the weight clock.
