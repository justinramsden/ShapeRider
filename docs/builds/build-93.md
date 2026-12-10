# Shape Rider build 93: upgrades in courses, medal marks, coin income, and the town plan

Status: build 93 is built, published and merged to `main` (10 Dec 2026). **Not yet played by Justin.** The town plan in the last section was built in build 94 (see `build-94.md`), which replaces it.

## Built in build 93

- Bought levels of FLOW, MEGA and RUSH count inside a course (Justin: let people buy a small advantage). They still do not wear there. The level marks show on the buttons inside a course again.
- New medal marks (table below). Justin: you need gold to beat a course, a beaten course is effectively removed from the game, and gold was too high for most courses.

## Why gold was out of reach, and the new rule

Builds 82 to 92 set gold at what a scripted rider scored using MEGA at every main jump, with price and recharge ignored. No player can do that, and how far it put gold out of reach varied a lot between courses.

`tests/marks.js` now rides each course by the rules a player has: one MEGA banked on arrival, then FLOW whenever it has recharged, powers at level 1. Justin's two known bests (The Long Afternoon 13,530 and The First Leap 9,570, from build 81) are both 1.8 times that rider's best. The scripted rider does far fewer tricks than a person.

- Gold = 1.9 times the scripted rider's best, to the nearest 500, and never above the old gold.
- Silver = three quarters of gold. Bronze = half of silver.

The 1.9 rests on two scores from one player. It is a calibration, not a measurement of players in general. (Later builds lowered the marks further: build 97 set The First Leap's gold at 7,000 or less, and build 99 lowered the other eight courses by about a quarter. The README now gives gold as 1.35 times the scripted rider.)

| Course | Old marks | New marks | Old gold vs Justin's predicted best | Top levels are worth |
| --- | --- | --- | --- | --- |
| The Long Afternoon | 6,000 / 11,500 / 15,000 | 5,500 / 11,000 / 14,500 | 1.11 | +28% |
| The First Leap | 4,000 / 7,500 / 10,000 | 4,000 / 7,500 / 10,000 | 1.06 | +36% |
| A Held Breath | 2,500 / 4,500 / 9,500 | 3,500 / 7,000 / 9,000 | 1.12 | +10% |
| Second Thoughts | 2,500 / 4,500 / 8,500 | 3,500 / 6,500 / 8,500 | 0.97 | +3% |
| The Long Fall | 4,000 / 7,500 / 9,500 | 3,500 / 7,000 / 9,500 | 0.99 | +20% |
| A Near Miss | 3,500 / 7,000 / 10,000 | 3,000 / 6,000 / 8,000 | 1.34 | +35% |
| Heartbeat | 2,500 / 5,000 / 9,000 | 3,000 / 5,500 / 7,500 | 1.28 | +30% |
| The Quiet Hour | 8,500 / 17,000 / 28,000 | 7,500 / 14,500 / 19,000 | 1.56 | +42% |
| The Pendulum | 7,000 / 13,500 / 20,000 | 5,000 / 9,500 / 12,500 | 1.71 | +44% |

"Predicted best" is 1.8 times the scripted rider's best. "Top levels" compares the scripted rider with every power at level 4 against level 1 (5 runs each). On some courses that is more than a small advantage.

## Coin income (tests/coins1.js, 10 minutes, nothing bought, 5 games each)

| Scripted rider | Coins a minute | Held after 2 / 4 / 6 / 10 minutes |
| --- | --- | --- |
| skilled | 194 (179 to 218) | 409 / 773 / 1,183 / 1,941 |
| random | 94 (81 to 114) | 178 / 363 / 529 / 941 |
| clumsy | 58 (40 to 85) | 194 / 308 / 441 / 582 |

- About three quarters comes from the open Line and a quarter from courses. Towns gave the scripted riders almost nothing, because they do not aim for coins.
- Shop prices: yo-yo 120, torch 150, shield 300 then 900, sword 500. Upgrade levels 2 / 3 / 4: FLOW 80 / 200 / 500, MEGA 100 / 250 / 625, RUSH 60 / 150 / 375. All nine upgrade levels cost 2,340, about 12 minutes of the skilled rider's income.
