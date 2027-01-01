# Shape Rider Touch — build 128

A phone-first, landscape, two-thumb freestyle trick game. One self-contained file: open `index.html` in a browser.

Handoff plan: https://claude.ai/artifact/PsBE9bRx5D4zvfbH3Hiajs
Live build: https://claude.ai/artifact/SPa58EPEMkkfi4vWFedNQz

## Layout

- `index.html` — the whole game. The simulation sits between `//SIM-START` and `//SIM-END`; add-ons sit between `//PACK-START` and `//PACK-END`.
- `tests/` — scripted riders and checks. Run them from this folder, e.g. `node tests/test5.js skilled`.

## Running the tests

Node 18 or newer. The `play*.js` scripts also need Playwright:

```
npm i playwright
npx playwright install chromium
```

Quick check before publishing a build:

```
node tests/build1.js    # build 100: README, the game's BUILD and docs/builds agree on the build number
node tests/words1.js    # build 115: docs/words-book.md against the game: every entry's words are on the line the book gives, and no word in the game is missing from the book ('fix' rewrites moved line numbers)
node tests/playField.js # build 103: the field background runs on felt weight, grows and drains, never near red, still under reduced motion (needs Playwright)
node tests/playTalk.js  # build 106: speakers wait for calm, and a line is heard once per save, from the real page (needs Playwright)
node tests/playKeep.js  # build 101: each town name, shop header, keeper and after-shop line from the real page (needs Playwright)
node tests/test5.js idle
node tests/test5.js clumsy
node tests/test5.js random
node tests/test5.js skilled
node tests/bench.js
node tests/playX.js
node tests/rest1.js 300
node tests/playG.js sword
node tests/variety.js
node tests/wall1.js
node tests/course1.js
node tests/fork2.js
node tests/wear1.js
node tests/marks.js     # medal marks: gold = 1.35 x a scripted rider playing by the real rules (build 99)
node tests/coins1.js    # build 93: coins earned per minute, and what the shop charges
node tests/sound1.js    # build 117: the weight music and the note pad are gone, the sound defaults are build 114's, and the music keeps its count in the air as on the Line (needs Playwright)
node tests/tune1.js     # build 117: the Tune panel holds exactly the controls listed, each is named by Copy settings and put back by Reset to defaults, and what left the panel is fixed where it was (needs Playwright)
node tests/log1.js      # build 117: the tester's log: a line a run, kept across closings, the last 40, copied by Copy settings; the game itself still starts from the beginning (needs Playwright)
node tests/path1.js     # build 117: the dotted path at a fork: hundreds of forks ridden, and the road it foretold is the road taken; also the guard on fpTrace's copy of the simulation's rules of motion (needs Playwright)
node tests/repeat1.js   # build 120: the repeat rule by jumps: the last jump's combo again pays a quarter, the one before half, three in turn pay in full; the switch off is the older rule
node tests/cost1.js     # build 121: time in town costs: with a panel up the Now drains, momentum eases and bought levels wear; the switch off freezes all three
node tests/dragon1.js   # builds 125 and 127: the dragon: its ramp and fire; a landing over its number is a blow and one under is not; four blows and it flees; the fire burns; it flies off unbeaten
node tests/knot1.js     # build 128: the Knot can be caught by a rider who was already at full speed when it appeared
node tests/turn1.js     # build 122: whole sittings with the three new rules on and off: bosses take their turn (two or more in 16 minutes, no fork or stop begun in a boss's turn), stops further apart, more hazards, falls 0
node tests/far1.js      # builds 122 and 123, on the page: a Pedlar half way between towns; at a stop the Herald speaks first and the stall follows; a speaker alone holds nobody; and: a stop is owed after 150 seconds of Line, the clock held inside a course, and none queued or begun in a boss's turn
node tests/rumour1.js   # build 116: a rumour of a town whose mark the rider has already met is dropped, not shown (needs Playwright)
node tests/mo1.js       # build 113: momentum is not braked and opens faster ground; hazards get room by time; nothing changes at x1 or in a course
node tests/shape1.js    # build 112: the two new half turns, the circles and the mirror bonus; the six read and pay as before
node tests/clock1.js    # build 110: the weight clock (stopped in the air, steady on the Line, quicker while heavy) runs courses, recharges and wear
node tests/effort1.js   # build 107: a rider who changes pace; the Director follows effort, breathes after long tension, offers after a lull
node tests/pick1.js     # builds 94, 104 and 106: which town comes (new towns first, lowest gate first), the score gates, and the line of owed courses
node tests/soon1.js     # build 104: how soon after a town its course fork comes, and how soon it is offered again
node tests/nail1.js     # build 96: where a rider comes down after jumping a nail
node tests/after1.js    # build 97: no hazard for 7 seconds after a course ends
node tests/boss5.js     # build 98: what the Line deals during each boss fight
node tests/town1.js     # builds 89/90: every named town with scripted riders, and that its own course is offered next
node tests/swing1.js    # build 89: the Pendulum, swing by swing
node tests/playTown.js  # build 89: pictures of both from the real page (needs Playwright)
node tests/playTowns.js # build 90: one picture of every town's ground from the real page (needs Playwright)
```

Run the `play*.js` scripts from a scratch folder, not from the repository: most of them write pictures into the folder they are run in.

Not part of the quick check (it takes as long as the games it plays):

```
node tests/playOrder.js 9 3 low   # build 104: when each town and each course fork comes, three 9-minute games on a fresh save from the real page; add `top` for a rider who never takes the low road, `old` for the three build 104 switches off
```

A pass is `falls 0` for every rider, `all cards pass` from the bench, and `errors []` from playX. Some results vary run to run because rail balance uses true chance, so run twice before trusting a change.

## Putting it on GitHub Pages

1. Make a repository and upload `index.html`, this README and the `tests` folder.
2. Settings → Pages → deploy from the main branch, root folder.
3. The game is then playable at the Pages address on any phone.
