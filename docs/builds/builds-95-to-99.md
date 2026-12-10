# Builds 95 to 99 (summary written during the move to Claude Code, 10 Dec 2026)

No separate notes file was kept for these builds. This summary comes from Justin's requests. Check the code and the commit history for exact details.

- **Build 95:** a "Reset progress" button in the Tune menu. It forgets beaten courses and resets the town picking (Justin wanted to replay from the start).
- **Build 96:** no second obstacle right after a red nail. Justin found nails often had no clean jump, because at a typical speed you landed in or just before a small spike, or on an incline that cost speed. Check with `tests/nail1.js`.
- **Build 97:** The First Leap's gold is 7,000 or less (it may be the first course a player meets). No hazards until a second after the course score pop-up disappears. Check with `tests/after1.js`.
- **Build 98:** events no longer bleed into each other. While Justin was in a shop dialogue, a wall and guard rolled past and damaged him. Another time, the alien boss spawned as he entered a town, the track then dealt normal high-level hazards for the whole fight, and the fight was far too hard. Late game may still want a boss over normal hazards, so that is not locked out completely. Check with `tests/boss5.js`.
- **Build 99:** the gold, silver and bronze marks on the other eight courses were lowered by about a quarter, to match The First Leap. Check with `tests/marks.js`.

**Not yet play-tested by Justin:** builds 91 (bolder town ground shapes, small hops allowed), 93, 94, 95, 96, 97, 98 and 99. Justin's earlier feedback that early towns had too many coins (build 90) should be checked against build 94's towns.
