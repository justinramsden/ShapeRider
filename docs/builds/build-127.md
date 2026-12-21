# Shape Rider build 127: the dragon asks for a score, and flies off when beaten

Status: built 21 Dec 2026. **Not yet played by Justin.** Every number in it is Claude's guess.

## Why

Justin, 21 Dec 2026, after playing build 126: "The dragon basically works, it does good at making a ramp and laying out a proportional length of fire based on your speed. It's not clear what the circle symbol means and it's not really clear that the tricks it shows crossed out mean anything. It might be better to just say you have to score over x points for 3-5 jumps. It kinda just fun to have a random fire breathing dragon. The death ramp shape doesn't really work well, let's change it so the dragon just flys off when defeated."

## What changed

- **The rule.** The strip at the top now shows one gold number. Jump the fire off the ramp and land a trick that scores more than the number: that is a blow. Four blows and it is beaten. The rule that it learned your last jump is gone, with its struck-through shapes and rings.
- **The number is yours.** It is a share of what your own trick landings have been scoring lately: 60%, 75%, 90%, then 105%, by the blow. It is never under 300, 450, 600, 750, and it is a tenth less after each failure. (Powers' landings are not counted in the average.)
- **Messages.** `STRIKE` for a blow and `NOT ENOUGH  n / m` for a miss, the same as the Mirror's.
- **Beaten, it flies off** (`THE DRAGON FLEES`). The fallen-dragon ramp is removed.
- **The fire** is as before, now over four rounds: 45%, 55%, 65%, 75% of the way to where a jump at your speed comes down.
- **A fix.** A very long flight over the fire (seen in a script at momentum ×2) left the dragon so far behind that the game dropped it mid-fight. It now takes off and keeps ahead once you are over the fire.
- A sword still doubles a blow and is worn by it. Unbeaten, it still flies off after 110 seconds.

## Flagged

- **The number is the whole difficulty** and it has only been tried by scripts, which score far less than you. If it is wrong it will be wrong for you first: please read off a few of the numbers you see.
- The older repeat rule still applies to your landings, so the same combo again scores less against the number.

## Words

All placeholder. Added: `THE DRAGON FLEES`, and the Herald's two lines reworded. Removed: `NEW TO IT`, `NOTHING NEW`, `THE DRAGON FALLS`, `THE DRAGON STAYS DOWN`.

## Tests

The README quick-check list, run on the finished file from a scratch folder, 21 Dec 2026: every check passed (`falls 0` for every rider on both passes and with the build 122 switches on, `all cards pass`, `errors []`). `dragon1.js` was rewritten for the new rule. A picture was taken on the page in a headless browser at 712 by 375. Nothing was run on a phone.

## Not yet played

All of it.
