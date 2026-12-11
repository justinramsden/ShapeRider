# Shape Rider build 105: a gentle field

Status: built 11 Dec 2026. **Not yet played by Justin.** Whether it is comfortable is something only he can judge.

## Why

Justin on build 103's field: "very cool, but they really hurt my eyes/head. I love how responsive it is, but something about the big change in background just hurts to look at." And: "the most head hurting effect is when you activate heavy which happens even more often than jumping."

In build 103 a press of heavy changed the whole screen within about a tenth of a second: the grid lurched in toward the rider, the rings tightened and sped up, the colour swung from teal to indigo, the loud layer brightened and the small clocks sped up. Leaving the ground bleached everything in a third of a second.

## What changed

Tune switch **Gentle field**, on by default. Off is build 103's field exactly.

- Nothing that covers the screen follows a single press or jump. The grid, rings, colour, clocks and loud layer follow a slow weight: roughly the average over the last couple of seconds. Hold heavy through a long descent and the field still deepens; tap it and the field barely moves.
- Going weightless pales the screen a little (at most 20%, was 75%) and slowly (about 1.7 seconds, was 0.3).
- The loud layer swells about three times more slowly, no longer swells with each spin in the air, and reaches 60% (was 85%) in RUSH or an ultimate.
- Flipping under the Line swings the small clocks over in about a second (was a sixth of one).
- **One thing still answers at once:** a small soft well under the rider, about a quarter of the screen height across, darkens the moment you press. That is where the responsiveness now lives.

## Measured

Real page, heavy pressed every 0.7 seconds with a hop now and then, 25 seconds. Mean screen brightness, on a 0 to 1 scale:

| | Build 103 field | Gentle |
|---|---|---|
| Largest change within 0.2 s | 0.069 | 0.028 |
| Average change within 0.2 s | 0.019 | 0.004 |
| Range over the run | 0.84 to 0.95 | 0.87 to 0.92 |

This measures brightness only. The brightness swings in build 103 were smaller than Claude first guessed (none reached 10%), so the lurching grid and rings were probably the larger part of the discomfort. That movement was not measured; it now follows the slow weight.

## What to watch

- Is it comfortable? If not, say what still hurts: the small well, the slow drift, the patterns themselves, or the colours. "Field at rest" at 0 removes the loud layer; Background "lines" removes the field.
- Does it still feel responsive, or has it gone dead?
- Art rule check: "weight is the only clock" still holds, but the clocks now run on weight averaged over seconds, not the instant.

## Tests

See the commit message.

## Not yet played

All of it. The speeds and strengths above are Claude's first guesses.
