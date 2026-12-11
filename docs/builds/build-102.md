# Shape Rider build 102: low gravity zones twice as long

Status: built 11 Dec 2026. **Not yet played by Justin.**

## What changed

- A low gravity zone is now 6,800 to 9,600 px long, twice the old 3,400 to 4,800 (Justin: "make the low gravity area twice as long as current"). Gravity inside is unchanged (45%), and so are how often zones come and what unlocks them.
- Measured with scripted riders, zones forced (3 seeds each): the median zone is 8,100 px (was 4,100). Time inside, median: skilled rider 11.9 s (was 5.7, longest 16.6), clumsy rider 15.3 s (was 7.7, longest 24.2). No falls in either length, one hit in each skilled run.
- Tune switch **Long low gravity**, default on. Off gives the old length, so the two can be compared.

## What to watch when playing

- Whether the longer zone still feels special or starts to drag.
- Nothing else begins inside a zone that waits for open ground: a course fork needs no zone on the Line (`courseDue`). So a longer zone can push a town's course fork a few seconds later.

## Tests

See the commit message for the quick-check results.

## Not yet played

All of it.
