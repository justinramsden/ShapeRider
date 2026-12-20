# Shape Rider build 118: black edges again, and higher town marks

Status: built 20 Dec 2026. **Not yet played by Justin.** This is a small first part of the build 118 planned in `docs/game-design.md` section 19.10. The progress line in shops, speakers only in towns and the repeat rule by jumps are **not built**.

## Why

Justin played build 117 on 19 Dec 2026 and sent a picture and the Copy settings report. "The side bars stay light colored always."

## 1. The bars beside the play area

- Build 117 made the page black and gave the picture its own pale colour. The bars stayed pale on his phone.
- Claude's reading, not verified: the phone takes the bars' colour from what sits at the screen's edge, and the picture's own pale background was the one pale thing left there. It is black now. The picture paints itself every frame, so nothing else changes.
- If the bars are still pale, the next thing to try is letting the page run under the notch (`viewport-fit=cover`), which changes the view's width and needs its own build. **Look at this first.**

## 2. Town marks, two and a half times higher

Justin, 19 Dec 2026: "the requirements should be much higher and we should communicate this more clearly."

- Each town's mark is multiplied by 2.5: 2,500, 5,000, 7,500, 11,250, 15,000 and 20,000 points a minute.
- Set from his own play of build 117, in the tester's log: best 20,756 and 23,876 a minute, six towns found in 11 minutes. At the old marks (1,000 to 8,000) every town was open to him at once. The last mark now needs close to his best.
- Tune: `Higher town marks`, on. Off gives the marks of build 117.
- The scripted riders reach about 4,000 a minute, so they now open only the first priced town. The scripted checks run the simulation at the old marks, as before.
- Nothing about how the mark is shown has changed. That is still to do.

## Words added

- Tune label: `Higher town marks`. In Copy settings: `town marks as build 117`.

## Tests

The README quick-check list, run on the finished file from a scratch folder, 20 Dec 2026: riders twice each, `falls 0` in every run; bench `all cards pass`; `playX.js` `closed true errors []`; every other check on the list passes or reports `errors []`, with `build1.js` and `words1.js`. Nothing was run on a phone. No check measures the higher marks against a rider of Justin's pace: the scripted riders are too slow to reach them.

## Not yet played

All of it: whether the bars are black, and whether 2.5 times is the right height.
