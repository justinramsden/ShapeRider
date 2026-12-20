# Shape Rider: the words book

Every word a player can see, in one place, so the words can be rewritten in one place.

- **Build:** 124 (`const BUILD` in `index.html`, line 2737).
- **Date:** 14 Dec 2026. Made from build 114, and brought up to build 115 and then 116 the same day, and to build 117 on 19 Dec 2026 and builds 118 to 124 on 20 Dec 2026.
- **Made by:** Claude, by pulling every piece of quoted text out of `index.html`, reading each one where it is used, and checking each entry below against its line.
- **Checked by:** `node tests/words1.js`. It says whether each entry's words are still on the line given here, and lists any words in the game that this book does not have. After a build moves lines, `node tests/words1.js fix` rewrites the line numbers in this file and changes nothing else.

Justin, 12 Dec 2026: "most of what's written so far is just place holder text. some is good, but I want every word in the end to be very deliberate. The text is more important than the rest of the game play." And: "all killer, no filler".

This is an inventory. It suggests no new wording.

## How to use it

- Each entry gives the text exactly as it is written in the game, where the player meets it, the line in `index.html`, the table or function it lives in, and a status.
- Where the game builds a line from parts, the changing part is written in curly brackets, such as `{n}` for a number or `{TOWN}` for a town's name, and one example is given.
- Line numbers were right for build 124. They move whenever `index.html` changes, and `node tests/words1.js fix` moves them here to match. A word that was changed, removed or added in the game is reported by the same test and has to be dealt with here by hand.
- Where a line number is followed by "in parts", the game joins that wording from several quoted pieces, so a search of `index.html` for the whole sentence will not find it.
- The test reads an entry as a table row with the text in its first cell and line numbers in its Line cell, or as a quoted bullet with a "Found at" line under it. Every other line number in the notes (the word "line" and then a number) is followed too, through an entry on that line or a row of section 8.
- This file is not read by the game. Changing a word here changes nothing until the same change is made in `index.html`.
- The status of a line can be changed here as Justin writes or approves it.

## Status

Three values, and nothing is guessed upward.

- **Justin's words:** a document in the repo quotes Justin giving that exact wording. Nothing in the game has this status today.
- **Approved by Justin:** a document or build note says he approved it or likes it. One entry has this status: `NOW {n}`, the count in the corner (section 4.1).
- **Placeholder:** everything else. Most of it is Claude's first pass. Some of it may be Justin's and simply not recorded in the repo: see Note K in section 1.3, on the keepers' lines.

## Counts

| Section | Entries |
| --- | --- |
| 1. Story and speaker lines | 88 |
| 2. Pop-up words during play | 87 |
| 3. Names | 52 |
| 4. Interface words | 55 |
| 5. The Tune panel (tool, not story) | 72 |
| 6. Add-on pack text | 3 |
| Total | 357 |

An entry is one row or one bullet. A line built from parts counts once for each wording it can take. Section 1 breaks down as: the Wayfarer 22 (the opening, 11 musings, the Now line, 9 town tales), the Herald 10 (4 wordings of the rumour, 6 boss warnings), the keepers 40 (10 keepers, each a name, two greetings and a guard line), shared shop replies 14.

## What this book does not fully cover

- **Statuses rest only on the documents in this repo** (`CLAUDE.md`, `docs/`, `docs/builds/`). The handoff plan linked in `README.md`, which holds the build-by-build record from before the game moved to this repo, was not read (the build notes here start at build 100). If Justin approved a word there, or in conversation, this book does not know it.
- **Who wrote the keepers' lines is not settled.** See Note K in section 1.3.
- **Where and when a line appears was worked out by reading the code.** It was cross-checked by two scripted rides of the real page at build 114, about 28 minutes of play in all, which wrote down every piece of text drawn: nothing appeared that is not in this book. Those rides did not reach everything. They saw no musing, no boss fight past the first strike, no course result card and no loot box, so those entries rest on the code alone.
- **"Never shown" and "may never be shown"** in section 7 are conclusions from reading the code, not from play.
- **Screen fit** in section 7 was measured in a desktop browser set to phone sizes, not on a phone. A phone's own font and toolbars will move the numbers. It was measured on build 114, and again on build 115 after that build changed the power buttons.
- **Numbers shown with no word** (the speed, the coin count, scores, the count on a course clock) are not listed.
- **Two tools copy text to the clipboard** and never draw it in the game. Their labels are summarised in section 5.3, not listed word by word.
- **Build 115 was not read from the beginning.** The book was made from build 114. For build 115 the two versions of `index.html` were compared line by line, and `tests/words1.js` was run. The only words that changed are three new Tune labels (section 5.1); every other entry's text was found unchanged on its new line. The scripted rides were not repeated. For build 116 the same was done, and the new words (the note pad, section 4.8) were added by hand. For build 117 the same was done again. That build mostly took words out: the note pad's (section 4.8 is gone) and 39 Tune labels (section 5.1 was rebuilt from the game by a script and compared with the panel). It added one Tune label, `Dotted path at a fork`, and moved `best {n}` from the riding row to the shop (section 4.1). The scripted rides were not repeated.
- **The mark of a repeated combo** (build 120): `×½` or `×¼` on the landing banner, beside the points. It is a symbol, written in the code as character codes, and is not an entry.
- Console text, code comments and the tests are left out on purpose.

## 1. Story and speaker lines

How a line reaches the screen. Every spoken line is a panel at the bottom middle of the screen: the speaker's name in small capitals, the line under it, and the word `tap`. The game waits for a calm stretch, turns the ground to resting ground, shows the panel, and holds it until it is tapped. Nothing is said inside a course or during a boss. With the default settings a line is heard once in a sitting (the Wayfarer's eleven musings are the exception: they come round again). Since build 112 nothing is kept between openings of the game, so "once" means once each time the game is opened. Restart in Tune does not bring heard lines back; Reset progress does. Turning Story off (Menu, or Tune "Story text") stops every panel except the shop.

There is no ending text. Nothing in the game is shown when the last course is won at gold, and no line is marked as an ending. There are no boss lines either: bosses do not speak, the Herald speaks about them, and the call-outs during a fight are in section 2.

### 1.1 The Wayfarer

Panel name: `THE WAYFARER` (line 2192, `NPC`). All of the Wayfarer's wording is Claude's first pass from build 103 unless a note says otherwise (docs/builds/build-103.md: "Every line of new wording is Claude's first pass").

**The opening.** One line, the first panel of every sitting.

- "A round one, and rolling already. Left thumb leans you heavy. Right thumb leaps. Mind your weight: out here it is the only clock there is."
  - Where: The first panel. It is queued as the page opens and shown on the starting ground, before anything else is said. Once a sitting.
  - Found at: line 2198, `OPENING`, queued by `openNotes()` on line 2213.
  - Status: Placeholder.
  - Note: docs/game-design.md section 10 records Claude's reading that "the opening tells the player which thumb does what".

**The musings.** Eleven lines, told in this order, one at a time. The first comes after about 150 seconds of riding, the rest 6 to 8 minutes apart (line 2513). A musing never interrupts: it is shown only when the rider is resting, or has done nothing for 6 seconds in a quiet stretch, and never within a minute of another panel. If anything else is waiting to be said, the musing goes to the back of the line. After the eleventh they start again from the first, so these are the only spoken lines that repeat in a sitting.

- "They say the Line was drawn in one stroke, and whoever drew it never lifted the pen. One Line. All the rest is folds."
  - Where: Musing 1 of 11.
  - Found at: line 2199, `STORY[0]`.
  - Status: Placeholder.
- "Folk here talk about time. I went looking for it. All I ever found was weight, and things moving because of it."
  - Where: Musing 2 of 11.
  - Found at: line 2200, `STORY[1]`.
  - Status: Placeholder.
- "The gold? Figments. Where weight is busy, folk imagine time, and this is what it sheds. Spend it quick: nothing bought lasts, because nothing does."
  - Where: Musing 3 of 11.
  - Found at: line 2201, `STORY[2]`.
  - Status: Placeholder.
  - Note: docs/world-concept.md ("Coins") quotes this line as the place the game says what coins are.
- "At the top of a leap you weigh nothing. Watch the world then. Nothing happens in it until you come down."
  - Where: Musing 4 of 11.
  - Found at: line 2202, `STORY[3]`.
  - Status: Placeholder.
- "There is a rider out here who copies anyone it meets. Never show it the same trick twice."
  - Where: Musing 5 of 11.
  - Found at: line 2203, `STORY[4]`.
  - Status: Placeholder.
  - Note: Unchanged since build 100 or earlier, so it was written for the old story. It is about the Mirror boss.
- "Keep rolling. What stops has no weight to spend, so nothing ever happens to it again. That is all the red is."
  - Where: Musing 6 of 11.
  - Found at: line 2204, `STORY[5]`.
  - Status: Placeholder.
  - Note: docs/game-design.md section 7 names this line as "one exception to rewrite": "What stops has no weight to spend" should be about motion, not weight.
- "The towns say their best moments are kept below. Nothing is kept. They carry them, and carrying is heavy."
  - Where: Musing 7 of 11.
  - Found at: line 2205, `STORY[6]`.
  - Status: Placeholder.
- "Somewhere ahead the Line ties itself in a Knot. Things live in knots."
  - Where: Musing 8 of 11.
  - Found at: line 2206, `STORY[7]`.
  - Status: Placeholder.
  - Note: Unchanged since build 100 or earlier. It is about the Knot boss.
- "Do not look back for where you have been. The Line lets go of it. There is only here, and you on it."
  - Where: Musing 9 of 11.
  - Found at: line 2207, `STORY[8]`.
  - Status: Placeholder.
- "Every town keeps its own shop, and its own keeper. The Pedlar keeps the road between. Do not haggle."
  - Where: Musing 10 of 11.
  - Found at: line 2208, `STORY[9]`.
  - Status: Placeholder.
  - Note: Written in build 101 to replace a line about Granny Loop (docs/builds/build-101.md).
- "Some say the Line has an end. I say there is no later for it to end in."
  - Where: Musing 11 of 11.
  - Found at: line 2209, `STORY[10]`.
  - Status: Placeholder.

**The Now line.** One line, heard once.

- "That count in your corner is your Now. It is high because of what you just did. None of that is behind you. It is in you, or it is nowhere."
  - Where: Queued the first time in a game that the Now reaches 1,200 outside a course (line 1993), and shown at the next calm moment. Only when the corner count is set to NOW, which is the default. Once a sitting.
  - Found at: line 1150, `NOW_LINE` in the simulation.
  - Status: Placeholder.
  - Note: docs/builds/build-107.md: "the first attempt at putting Justin's core understanding in the Wayfarer's mouth, and it is the line most in need of his own words."

**What the Wayfarer tells at each town.** Nine lines, one for each town. A tale is queued the first time that town's wall is laid ahead of the rider (line 1056) and shown at the next calm moment, with `THE WAYFARER` as the speaker. Once a sitting for each town. The order is the order the towns are met: First Bead, The Decree and Long Bowl first, then the others as the rider's Now opens them.

- "The first of them to leap said that at the top she weighed nothing, and nothing happened at all. They keep that leap. Take the low road and weigh it yourself."
  - Where: First Bead.
  - Found at: line 1078, `TOWNS.firstbead.tale`.
  - Status: Placeholder.
- "A king ordered one good afternoon never to end. It ended. The town carries it about and calls it kept. Ride it well enough and they can put it down."
  - Where: The Decree.
  - Found at: line 1082, `TOWNS.decree.tale`.
  - Status: Placeholder.
- "A warrior swore to hold this bowl until relieved. They say he swings there yet. A weight, swinging: that is every clock there ever was."
  - Where: Long Bowl.
  - Found at: line 1085, `TOWNS.longbowl.tale`.
  - Status: Placeholder.
- "The wizard climbed the stair to look at tomorrow. At the top there was no next step. There never is one, until a foot is on it."
  - Where: Stair.
  - Found at: line 1090, `TOWNS.stair.tale`.
  - Status: Placeholder.
- "This town counts every beat so that none go missing. A beat is only a weight coming down. Stop the weight and see what is left to count."
  - Where: Metronome.
  - Found at: line 1095, `TOWNS.metronome.tale`.
  - Status: Placeholder.
- "Someone here stood where the road split, chose, and wished they had not. There is no other road where they chose well. There is only the one they are on."
  - Where: The Remembering.
  - Found at: line 1099, `TOWNS.remembering.tale`.
  - Status: Placeholder.
- "Something was about to happen here, and everyone breathed in. They are waiting for what comes next. Nothing comes next. You go and meet it."
  - Where: Hush.
  - Found at: line 1103, `TOWNS.hush.tale`.
  - Status: Placeholder.
- "A red thing came within a tick of this town, and missed. It is long gone. The flinch is still here, and the flinch is what they keep."
  - Where: Thin Place.
  - Found at: line 1107, `TOWNS.thinplace.tale`.
  - Status: Placeholder.
- "Nothing went wrong here once, for as long as a weight takes to fall. They call that an hour and say they kept it. All they kept is the telling."
  - Where: Lull.
  - Found at: line 1111, `TOWNS.lull.tale`.
  - Status: Placeholder.

### 1.2 The Herald

Panel name: `THE HERALD` (line 2192, `NPC`). The Herald says two kinds of thing: a rumour of a town the rider cannot reach yet, and a warning that a boss is coming.

**The rumour of a town.** One sentence built from parts on line 1177, in `rumour()`. It is about the cheapest town the rider cannot reach yet, and is said once the best Now of this game is half that town's gate. Once a sitting for each town. The town's name is written with only its first letters in capitals. Six towns have a gate (line 1151): Stair 1,000, Metronome 2,000, The Remembering 3,000, Hush 4,500, Thin Place 6,000, Lull 8,000.

- "Rider! I have heard of a town called {Town}. They say it is only there for those with a Now of {n} or better."
  - Where: The default wording. Example: "Rider! I have heard of a town called Stair. They say it is only there for those with a Now of 1,000 or better."
  - Found at: line 1177, `rumour()`, in parts.
  - Status: Placeholder.
- "Rider! I have heard of a town called {Town}. They say it is only there for those riding at {n} a "minute" or better."
  - Where: Not reachable since build 117. It needed Tune "The count" at its second choice (quoted minutes), and that choice left the panel with the count fixed as the Now.
  - Found at: line 1177, `rumour()`, in parts.
  - Status: Placeholder.
- "Rider! I have heard of a town called {Town}. They say it is only there for those riding at {n} a minute or better."
  - Where: Not reachable since build 117. It needed Tune "The count" at its third choice (build 106), and that choice left the panel with the count fixed as the Now.
  - Found at: line 1177, `rumour()`, in parts.
  - Status: Placeholder.
- "Rider! I have heard of a town called {Town}. They say it is only there for those carrying {n} coins or more."
  - Where: Not reachable since build 117. It needed Tune "Towns open by score" off, so that towns opened by coins held as in build 94, and that switch left the panel, on.
  - Found at: line 1177, `rumour()`, in parts.
  - Status: Placeholder.

**Boss warnings.** The bosses come in the order Knot, Mirror, Ark, then round again. A warning is queued in a calm stretch when a boss is due (line 1472) and the boss comes 30 seconds later whether or not it was read. Each boss has a first line and a line for when it returns. With the default settings the return line is rarely seen: once the first line has been read, later visits from that boss are announced by a short banner instead (`THE KNOT AHEAD`, in section 2). The return line is shown only if the first warning was missed in this game, or if Tune "Speakers wait for calm" is off.

- "Rider! The Line has knotted itself ahead, and something sits in the fold. Outrun yourself to catch it, then leap for the gold beneath it."
  - Where: The Knot, first warning.
  - Found at: line 597, the `told.push` in `next()`.
  - Status: Placeholder.
- "It is back. The Knot, dead ahead. Ride faster than you ever have and leap for the gold beneath it."
  - Where: The Knot, on its return.
  - Found at: line 597, the `told.push` in `next()`.
  - Status: Placeholder.
  - Note: Unchanged since build 100 or earlier.
- "Rider! A dark twin rides the Line ahead, dancing for coin. It is only what was done, wearing a shape. Watch it, then do better. Copy it exactly and it hurts twice."
  - Where: The Mirror, first warning.
  - Found at: line 597, the `told.push` in `next()`.
  - Status: Placeholder.
- "The Mirror is back, and it has been practising. Outdo it, trick for trick."
  - Where: The Mirror, on its return.
  - Found at: line 597, the `told.push` in `next()`.
  - Status: Placeholder.
  - Note: Unchanged since build 100 or earlier.
- "Rider! A ship hangs above the Line where nothing weighs, cannons lit. Jump its beams, ride fast enough to get beneath it, and leap for its three gold hearts."
  - Where: The Ark, first warning.
  - Found at: line 597, the `told.push` in `next()`.
  - Status: Placeholder.
- "The Ark again! Its cannons are hot. Jump the beams, catch it, and break the last of its gold hearts."
  - Where: The Ark, on its return.
  - Found at: line 597, the `told.push` in `next()`.
  - Status: Placeholder.
- "Rider! A tall Seven walks the Line ahead with a gunner in its crown. Dance in the air and his aim goes wide. Come down on what he sends, take the bead it drops, and ride the Seven when it falls."
  - Where: The Seven (build 124), told of by the Herald at a stop before it is first met.
  - Found at: line 597, `bossLine()`.
  - Status: Placeholder.
  - Note: It explains how the fight goes, which the rule against instruction text does not like. Justin's to rewrite or cut.
- "The Seven walks again. Dance and its gunner stares. Stomp what it sends, and take the bead."
  - Where: The Seven, on its return (only with `Speakers wait for a stop` off).
  - Found at: line 597, `bossLine()`.
  - Status: Placeholder.
  - Note: Unchanged since build 100 or earlier.

### 1.3 The keepers and the Pedlar

The shop is a panel in the middle of the screen. The keeper's name is at the top, and one line of speech under it. When the shop opens the keeper says one of two greetings, chosen by chance each time (line 2273). If the rider has killed a guard since the last shop, the keeper says the guard line in place of a greeting, the name reads `THE THREADER · FEAR`, and the word `FEAR` is drawn over the keeper on the Line. Tapping something on the stall replaces the line with one of the shared replies further down. With Tune "Town keepers" off, everyone is the Pedlar.

**Note K, on who wrote these.** docs/builds/build-101.md says: "Each town's two greetings and its guard-killed line are exactly as in Justin's brief." That brief is not in the repo, and no document quotes Justin giving these words, so by the rule of this book they stay Placeholder until he says so. Comparing the game with build 101 in git history: every keeper's first greeting and guard line are unchanged since build 101. The second greeting was rewritten by Claude in build 103 for every keeper except the Hour-keeper (unchanged) and the Mender (one capital letter changed, "line" to "Line"). Rows marked K are the ones unchanged since build 101.

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `THE THREADER` | Keeper of First Bead: the name at the top of the shop panel. | 1077 | `TOWNS.firstbead` `keeper` | Placeholder (K) |
| `Another bead for the string. Have a look.` | THE THREADER, greeting 1. | 1077 | `TOWNS.firstbead` `hi[0]` | Placeholder (K) |
| `One Line, and all of us threaded on it. Spend your gold here.` | THE THREADER, greeting 2. | 1077 | `TOWNS.firstbead` `hi[1]` | Placeholder |
| `That guard was a bead of ours. A quarter off. Please go.` | THE THREADER, after a guard was killed. | 1077 | `TOWNS.firstbead` `fear` | Placeholder (K) |
| `THE DAY CLERK` | Keeper of The Decree: the name at the top of the shop panel. | 1081 | `TOWNS.decree` `keeper` | Placeholder (K) |
| `By decree, the shop is open. It always is.` | THE DAY CLERK, greeting 1. | 1081 | `TOWNS.decree` `hi[0]` | Placeholder (K) |
| `By decree it is still that afternoon. Do not ask which.` | THE DAY CLERK, greeting 2. | 1081 | `TOWNS.decree` `hi[1]` | Placeholder |
| `The decree says nothing about blades. A quarter off.` | THE DAY CLERK, after a guard was killed. | 1081 | `TOWNS.decree` `fear` | Placeholder (K) |
| `THE RELIEF` | Keeper of Long Bowl: the name at the top of the shop panel. | 1084 | `TOWNS.longbowl` `keeper` | Placeholder (K) |
| `I came to relieve the warrior. Too late. So I sell things.` | THE RELIEF, greeting 1. | 1084 | `TOWNS.longbowl` `hi[0]` | Placeholder (K) |
| `We tell the hours by his swinging. It is the only clock I trust.` | THE RELIEF, greeting 2. | 1084 | `TOWNS.longbowl` `hi[1]` | Placeholder |
| `You'd have made a better guard than him. A quarter off.` | THE RELIEF, after a guard was killed. | 1084 | `TOWNS.longbowl` `fear` | Placeholder (K) |
| `THE APPRENTICE` | Keeper of Stair: the name at the top of the shop panel. | 1089 | `TOWNS.stair` `keeper` | Placeholder (K) |
| `The wizard's things. He won't be needing them.` | THE APPRENTICE, greeting 1. | 1089 | `TOWNS.stair` `hi[0]` | Placeholder (K) |
| `He climbed to look at tomorrow. Everything must go.` | THE APPRENTICE, greeting 2. | 1089 | `TOWNS.stair` `hi[1]` | Placeholder |
| `Please don't tell the wizard. A quarter off.` | THE APPRENTICE, after a guard was killed. | 1089 | `TOWNS.stair` `fear` | Placeholder (K) |
| `THE COUNTER` | Keeper of Metronome: the name at the top of the shop panel. | 1094 | `TOWNS.metronome` `keeper` | Placeholder (K) |
| `One, two. Coins out, on the beat.` | THE COUNTER, greeting 1. | 1094 | `TOWNS.metronome` `hi[0]` | Placeholder (K) |
| `I count the beats. Somebody must, or where would they go?` | THE COUNTER, greeting 2. | 1094 | `TOWNS.metronome` `hi[1]` | Placeholder |
| `That's one guard fewer. A quarter off. One, two.` | THE COUNTER, after a guard was killed. | 1094 | `TOWNS.metronome` `fear` | Placeholder (K) |
| `MAYBE` | Keeper of The Remembering: the name at the top of the shop panel. | 1098 | `TOWNS.remembering` `keeper` | Placeholder (K) |
| `Are you sure? Have a look anyway.` | MAYBE, greeting 1. | 1098 | `TOWNS.remembering` `hi[0]` | Placeholder (K) |
| `Somewhere another you bought the other one. I like to think so.` | MAYBE, greeting 2. | 1098 | `TOWNS.remembering` `hi[1]` | Placeholder |
| `You'll wish you hadn't. A quarter off.` | MAYBE, after a guard was killed. | 1098 | `TOWNS.remembering` `fear` | Placeholder (K) |
| `THE WHISPERER` | Keeper of Hush: the name at the top of the shop panel. | 1102 | `TOWNS.hush` `keeper` | Placeholder (K) |
| `quietly now. have a look.` | THE WHISPERER, greeting 1. | 1102 | `TOWNS.hush` `hi[0]` | Placeholder (K) |
| `shh. the stock won't keep. nothing does.` | THE WHISPERER, greeting 2. | 1102 | `TOWNS.hush` `hi[1]` | Placeholder |
| `...a quarter off. no more noise.` | THE WHISPERER, after a guard was killed. | 1102 | `TOWNS.hush` `fear` | Placeholder (K) |
| `THE MENDER` | Keeper of Thin Place: the name at the top of the shop panel. | 1106 | `TOWNS.thinplace` `keeper` | Placeholder (K) |
| `Mind the gap. I patch what I can.` | THE MENDER, greeting 1. | 1106 | `TOWNS.thinplace` `hi[0]` | Placeholder (K) |
| `The Line wears thin here. So does the stock.` | THE MENDER, greeting 2. | 1106 | `TOWNS.thinplace` `hi[1]` | Placeholder (K, but for one capital letter) |
| `I can't mend a guard. A quarter off.` | THE MENDER, after a guard was killed. | 1106 | `TOWNS.thinplace` `fear` | Placeholder (K) |
| `THE HOUR-KEEPER` | Keeper of Lull: the name at the top of the shop panel. | 1110 | `TOWNS.lull` `keeper` | Placeholder (K) |
| `Nothing goes wrong here. Take your time.` | THE HOUR-KEEPER, greeting 1. | 1110 | `TOWNS.lull` `hi[0]` | Placeholder (K) |
| `An hour is kept here. The goods aren't.` | THE HOUR-KEEPER, greeting 2. | 1110 | `TOWNS.lull` `hi[1]` | Placeholder (K) |
| `Well. Something went wrong after all. A quarter off.` | THE HOUR-KEEPER, after a guard was killed. | 1110 | `TOWNS.lull` `fear` | Placeholder (K) |
| `THE PEDLAR` | Keeper of a plain stop on the road: the name at the top of the shop panel. | 2191 | `PEDLAR` `name` | Placeholder (K) |
| `Roll with me a while. Coins for comforts?` | THE PEDLAR, greeting 1. | 2191 | `PEDLAR` `hi[0]` | Placeholder (K) |
| `Buy it now. There's no later to buy it in.` | THE PEDLAR, greeting 2. | 2191 | `PEDLAR` `hi[1]` | Placeholder |
| `I heard about the guard. A quarter off. Everything.` | THE PEDLAR, after a guard was killed. | 2191 | `PEDLAR` `fear` | Placeholder (K) |

**Shared replies.** Said by whichever keeper is serving, in place of the greeting, when something on the stall is tapped. docs/builds/build-101.md calls their wording "Claude's first pass on Justin's brief".

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `Good choice.` | After a purchase: one of three, by chance. | 2211 | `SHOPBUY[0]` | Placeholder |
| `Mind how you go with it.` | After a purchase: one of three, by chance. | 2211 | `SHOPBUY[1]` | Placeholder |
| `It will not last. Nothing does.` | After a purchase: one of three, by chance. Added in build 103. | 2211 | `SHOPBUY[2]` | Placeholder |
| `That's {n}. You're carrying {m}.` | Tapping something the rider cannot afford. Example: "That's 500. You're carrying 120." | 2352 | `shopTap()` | Placeholder |
| `That's as good as it gets.` | Tapping a power that has just been bought up to its top level. | 2350 | `shopTap()` | Placeholder |
| `Two is all you can carry.` | Tapping the shield when two are held. | 2350 | `shopTap()` | Placeholder |
| `One sword at a time. You only have the one wheel.` | Tapping the sword when one is held. | 2350 | `shopTap()` | Placeholder |
| `It's still burning. One is plenty.` | Tapping the torch when one is held. | 2350 | `shopTap()` | Placeholder |
| `Sold out.` | Tapping an unlock (YO-YO, LOW GRAVITY) that has just been bought. | 2350 | `shopTap()` | Placeholder |
| `Reach a Now of {n} and I'll have it for you.` | Tapping something still locked behind a Now. Example: "Reach a Now of 4,000 and I'll have it for you." See section 7: the stall only stocks things that are not locked, so this may never be shown in ordinary play. | 2351 | `shopTap()` | Placeholder |
| `Ride a best of {n} a "minute" and I'll have it for you.` | The same, with the count worded as quoted minutes. Not reachable since build 117: Tune "The count" left the panel. | 2351, in parts | `shopTap()` | Placeholder |
| `Ride a best of {n} a minute and I'll have it for you.` | The same, with the count worded as in build 106. Not reachable since build 117: Tune "The count" left the panel. | 2351, in parts | `shopTap()` | Placeholder |
| `{KEEPER} · FEAR` | The name line of the shop panel after a guard was killed. Example: `THE DAY CLERK · FEAR`. | 2248 | `sayPanel()` | Placeholder |
| `FEAR` | Drawn in small bold letters above the keeper on the Line while they serve a rider who killed a guard. | 3497 | `draw()` | Placeholder |

## 2. Pop-up words during play

**The message line.** Most of these are shown on one line of bold text at the top middle of the screen (15 px, 68 px down, drawn on line 3588). Since build 115, when the power buttons would cover it, it keeps its height and slides left until it ends 12 px short of FLOW (`topShift`, line 2286). By the code the landing banner and a loot box's words slide the same way; only the message line was looked at in a browser. A message lasts about 2 seconds and a new one replaces it at once. The simulation sets it with `say(...)` (line 1580) or `fail(...)` (line 1585). The words hit, crash, rough, hard landing, fell, slipped, misfire, need, no room and recharging are drawn in red. When momentum was just lost, the loss is written after whatever message is showing, for example `rough   −×0.12`, and the whole line is drawn in red (line 3587). Messages are a mix of capitals and lower case as written below.

### 2.1 Tricks, landings and the ground

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `2 HANDS  +{n}` | Clean landing after shapes from both thumbs in one flight. Example: `2 HANDS  +300`. | 1870 | `pay()` | Placeholder |
| `MIRROR  +{n}` | The same, when the two thumbs traced each other's mirror. Example: `MIRROR  +400`. docs/builds/build-112.md: "The word `MIRROR` and the 250 are placeholders." | 1870 | `pay()` | Placeholder |
| `rough` | A rough landing (red). | 1846 | `land()` | Placeholder |
| `hard landing` | A clean landing into a rising slope that eats the speed (red). | 1846 | `land()` | Placeholder |
| `crash` | A crash landing (red). | 1846 | `land()`, through `fail()` | Placeholder |
| `close` | A gap only just cleared, or the far edge scraped. | 1939, 1942, 1950 | `fly()` | Placeholder |
| `grab` | Catching the underside of a track from below. | 1952 | `fly()` | Placeholder |
| `fell` | Falling off the bottom of the screen (red). | 1965 | `step()`, through `fail()` | Placeholder |
| `hit` | Hitting a spike, a nail, a crawler or a guard (red). | 1606, 1612, 1809, 1960 | `touch()`, `ride()`, `fly()`, through `fail()` | Placeholder |
| `PERFECT DROP` | Every boost on a drop was caught. | 1758 | `ride()` | Placeholder |
| `BOOST x{n}` | Banked boosts going off at a takeoff. Example: `BOOST x3`. The same words sit beside the speed while boosts are banked (line 3548). | 1621, 3548 | `launch()`, `draw()` | Placeholder |
| `rail  +{n}` | Leaving a rail with points earned on it. Example: `rail  +85`. | 1824 | `ride()` | Placeholder |
| `slipped` | Losing balance on a rail (red). | 1821 | `ride()`, through `fail()` | Placeholder |
| `YO-YO` | Picking up a yo-yo crate. | 2060 | `step()` | Placeholder |
| `SNAP  +{n}` | A yo-yo snap in the air. Example: `SNAP  +140`. | 772 | `yoStep()` | Placeholder |
| `yo-yo  +{n}` | Landing after yo-yo figures. | 797 | `yoLand()` | Placeholder |
| `yo-yo mix  +{n}` | Landing after three or more kinds of yo-yo figure. | 797 | `yoLand()` | Placeholder |
| `dragged  +{n}` | Landing with the yo-yo still out. | 797 | `yoLand()` | Placeholder |

### 2.2 Enemies, shield and sword

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `STOMP` | Landing on a crawler from above, or on the Seven's runner. | 935, 494 | the crawler's `step` | Placeholder |
| `OVER` | Passing a guard or a town wall in the air. | 963, 1000 | `guard()`, `townWall()` | Placeholder |
| `OVER x{n}` | The same with tricks in the jump. Example: `OVER x3`. | 963, 1000 | `guard()`, `townWall()` | Placeholder |
| `UNDER` | Passing a guard or a town wall on the underside of the Line. | 964, 1001 | `guard()`, `townWall()` | Placeholder |
| `SHIELD` | A shield took a hit and is spent. Also shown when a shield is bought (line 1714 says the item's name). | 486, 549, 1604, 1611, 1725 | the Ark's `step`, `touch()`, `shielded()` | Placeholder |
| `THE SWORD BREAKS` | The sword's last strike on a boss, or a sword broken on a crawler. | 390, 426, 542, 1606 | the bosses' `step`, `touch()` | Placeholder |
| `BUMPED` | Riding into an unarmed guard. | 1608 | `touch()` | Placeholder |
| `BLOCKED` | Riding into a guard that carries a shield, with a sword. See section 7: no guard is ever given a shield, so this is never shown. | 1607 | `touch()` | Placeholder |
| `CUT DOWN` | Killing a guard with the sword. | 1609, 1610 | `touch()` | Placeholder |

### 2.3 Powers, levels and buying

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `FLOW` | FLOW fired (said on line 1667). The same table names the power on the landing banner (line 3578). | 218 | `PNAME`, said by `tryUlt()` | Placeholder |
| `MEGA` | MEGA fired (said on line 1667). | 218 | `PNAME`, said by `tryUlt()` | Placeholder |
| `RUSH` | RUSH lit. | 2053 | `step()` | Placeholder |
| `need {n} trick points` | Pressing MEGA without enough trick points (grey since build 116; red before). Example: `need 2500 trick points`. | 1647 | `tryUlt()` | Placeholder |
| `recharging` | Pressing a power that is still recharging (grey since build 116; red before). | 1648, 2052 | `tryUlt()`, `step()` | Placeholder |
| `misfire` | Pressing FLOW or MEGA on the ground (grey since build 116; red before). | 1649 | `tryUlt()` | Placeholder |
| `no room` | Pressing FLOW or MEGA where there is no flight long enough for it (grey since build 116; red before). | 1656, 1663 | `tryUlt()` | Placeholder |
| `{POWER} level {n}` | A bought level wearing out (line 1570), or a level bought at a stall (line 1729). Example: `MEGA level 2`. | 1570, 1729 | `wear()`, `upgrade()` | Placeholder |
| `{POWER} is at its top level` | Asking for a level past the top. Keys 4, 5 and 6 only; see section 7. | 1727 | `upgrade()` | Placeholder |
| `need {n} coins` | Asking for something without the coins (red). See section 7: the stall checks the coins first, so on a phone this is not reached. | 1714, 1728 | `buy()`, `upgrade()` | Placeholder |
| `{ITEM} unlocked` | Buying an unlock. Examples: `YO-YO unlocked`, `LOW GRAVITY unlocked`. | 1714 | `buy()` | Placeholder |
| `{ITEM}` | Buying a shield, torch or sword says its name alone: `SHIELD`, `TORCH`, `SWORD`. | 1714 | `buy()` | Placeholder |

### 2.4 Towns and bosses

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `{TOWN} OPENS` | The first time in a game that the rider's Now passes a town's gate, outside a course. Example: `STAIR OPENS`. | 1157 | `legTick()` | Placeholder |
| `THE {BOSS} AHEAD` | A boss the rider has been warned of before is coming. Shown for 2.4 seconds in place of the Herald's panel. `THE KNOT AHEAD`, `THE MIRROR AHEAD`, `THE SEVEN AHEAD`, `THE ARK AHEAD`. | 2251 | `noteTick()` | Placeholder |
| `STRIKE` | A hit on the Knot, or a routine out-scored against the Mirror. | 390, 426 | the bosses' `step` | Placeholder |
| `THE KNOT COMES UNDONE` | The Knot beaten without a sword. | 391 | `startKnot()` | Placeholder |
| `THE KNOT IS CUT` | The Knot beaten with a sword. | 391 | `startKnot()` | Placeholder |
| `IT GOT AWAY` | The Knot not beaten within a minute. | 393 | `startKnot()` | Placeholder |
| `YOUR TURN` | The Mirror has shown its routine. | 422 | `startMirror()` | Placeholder |
| `MIRRORED` | Every shape the Mirror showed was landed: a double strike. | 426 | `startMirror()` | Placeholder |
| `NOT ENOUGH  {n} / {m}` | The answer scored too little. Example: `NOT ENOUGH  420 / 600`. | 428 | `startMirror()` | Placeholder |
| `NOW THE BIG ONE` | The Mirror is down to its last ramp. | 427 | `startMirror()` | Placeholder |
| `THE MIRROR BREAKS` | The Mirror beaten without a sword. | 432 | `startMirror()` | Placeholder |
| `THE MIRROR SHATTERS RED` | The Mirror beaten with a sword. | 432 | `startMirror()` | Placeholder |
| `IT SLIPPED AWAY` | The Mirror not beaten within a minute and a half. | 434 | `startMirror()` | Placeholder |
| `HEART BROKEN` | One of the Ark's hearts broken. | 542 | `startArk()` | Placeholder |
| `TWO HEARTS` | Two hearts broken at once with a sword. | 542 | `startArk()` | Placeholder |
| `BLASTED` | Caught by one of the Ark's beams. | 550 | `startArk()` | Placeholder |
| `THE ARK COMES DOWN` | The Ark beaten without a sword. | 543 | `startArk()` | Placeholder |
| `THE ARK BLEEDS AND FALLS` | The Ark beaten with a sword. | 543 | `startArk()` | Placeholder |
| `THE ARK SAILS AWAY` | The Ark not beaten within a minute and a half. | 551 | `startArk()` | Placeholder |
| `SHOT` | Hit by the Seven's gunner: nothing was traced in the air since its last shot. | 487 | `startSeven()` | Placeholder |
| `KNOCKED DOWN` | The bead struck the Seven and it has fallen into a ramp. | 499 | `startSeven()` | Placeholder |
| `THE SEVEN FALLS` | The last knockdown. | 499 | `startSeven()` | Placeholder |
| `THE SEVEN STAYS DOWN` | The Seven beaten, as the rider leaves its ramp for the last time. | 474 | `startSeven()` | Placeholder |
| `MISSILE` | The Seven was left standing 90 seconds: its missile lands and the rider is at minimum speed. | 479 | `startSeven()` | Placeholder |
| `THE SEVEN WALKS ON` | The Seven leaving after its missile. | 480 | `startSeven()` | Placeholder |

### 2.5 Trick names

A shape's name is stamped beside the rider when it is recognised (line 3542, with `  x2` after it for the second in one jump) and written under each cell of the trick card at the bottom of the screen (line 3532, 9 px). The names shown come from the page's tables on lines 2524 and 2525. The simulation holds its own copy of the same names on lines 219 and 223, which is never shown: it only uses the letters. docs/builds/build-112.md: "The names Cup, Fold, Orbit and Halo are placeholders." CLAUDE.md records that Justin "is not attached to the trick list".

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `Scoop` | Down, right. | 2524, 2525, 219 | `CARD`, `CARD8`, `NAMES` | Placeholder |
| `Hook` | Down, left. | 2524, 2525, 219 | `CARD`, `CARD8`, `NAMES` | Placeholder |
| `Kick` | Right, up. | 2524, 2525, 219 | `CARD`, `CARD8`, `NAMES` | Placeholder |
| `Flick` | Left, up. | 2524, 2525, 219 | `CARD`, `CARD8`, `NAMES` | Placeholder |
| `Bowl` | Down, right, up. | 2524, 2525, 219 | `CARD`, `CARD8`, `NAMES` | Placeholder |
| `Cup` | Down, left, up. | 2525, 223 | `CARD8`, `MORE` | Placeholder |
| `Wrap` | Right, down, left. | 2524, 2525, 219 | `CARD`, `CARD8`, `NAMES` | Placeholder |
| `Fold` | Left, down, right. | 2525, 223 | `CARD8`, `MORE` | Placeholder |
| `Orbit` | A Bowl or a Cup closed into a circle with one more stroke. It takes the place of that cell's name on the card. | 2525, 223 | `RING`, `MORE` | Placeholder |
| `Halo` | A Wrap or a Fold closed into a circle with one more stroke. | 2525, 223 | `RING`, `MORE` | Placeholder |
| `{Shape}  x{n}` | The stamp beside the rider for the second and later shapes in one jump. Example: `Kick  x2`. | 3542 | `draw()` | Placeholder |

### 2.6 Other things that pop up

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `+{n}` | The landing banner at the top middle, for about a second after landing a trick: a dark bar with the shapes as small pictures, the power's name if one was used, and the points. Example: `+540`. | 3586 | `draw()` | Placeholder |
| `x{n}` | On the landing banner, after the spin or roll picture, when the count is not exactly one. Half spins count, so it can read `x0.5`. Example: `x2`. | 3584 | `draw()` | Placeholder |
| `+{n} coins` | A loot box opening: what was inside. Example: `+35 coins`. | 3598 | `draw()` | Placeholder |
| `+{n} trick points` | A loot box. Example: `+300 trick points`. | 3598 | `draw()` | Placeholder |
| `free RUSH` | A rare loot box. | 3598 | `draw()` | Placeholder |
| `FREE: {POWER} level {n}` | An epic loot box: a free level on the weakest power. Example: `FREE: RUSH level 2`. The words after `FREE: ` are made on line 2073. | 3598, 2073, in parts | `draw()`, and `step()` for the words after `FREE: ` | Placeholder |
| `FREE: +250 coins` | An epic loot box when every power is at its top level. The words after `FREE: ` are made on line 2073. | 3598, 2073, in parts | `draw()`, and `step()` for the words after `FREE: ` | Placeholder |
| `common` | Small print under the loot box's words. | 3601 | `draw()` | Placeholder |
| `rare` | Small print under the loot box's words. | 3601 | `draw()` | Placeholder |
| `epic, and MEGA is charged` | Small print under the loot box's words. | 3601 | `draw()` | Placeholder |
| `{BELT} BELT` | A new belt, in the middle of the screen for about 2.5 seconds. Example: `YELLOW BELT`. | 3570 | `draw()` | Placeholder |
| `   −×{n}` | Momentum just lost, written after the message. Example: `hit   −×0.25`. | 3587 | `draw()` | Placeholder |

## 3. Names

Names are listed once here with every place they are shown. docs/game-design.md section 7 records Justin's words that bosses, items, regions and what tricks look like are "conventions" outside the story, and adds: "Probably also the names of the powers (FLOW, MEGA, RUSH) and the belts; Justin has not said."

### 3.1 The game

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `Shape Rider Touch` | The page title: the browser tab, and the name offered when the game is added to a home screen. docs/world-concept.md lists "Possible names floated: Never Still, Roll On, Unstill." | 7 | the `<title>` tag | Placeholder |

### 3.2 Towns

A town's name is shown large in the town's colour as its wall comes into view (line 3088), at the top of its shop panel (line 3077), in the banner `STAIR OPENS` (line 1157), in the Herald's rumour with only first letters in capitals (line 1177), and in Tune "Next town" (line 2434). The comment above the table says: "All of it is a first pass for Justin to refine or replace."

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `FIRST BEAD` | Free. Keeps The First Leap. | 1075 | `TOWNS.firstbead.name` | Placeholder |
| `THE DECREE` | Free. Keeps The Long Afternoon. | 1079 | `TOWNS.decree.name` | Placeholder |
| `LONG BOWL` | Free. Keeps The Pendulum. | 1083 | `TOWNS.longbowl.name` | Placeholder |
| `STAIR` | Opens at a Now of 1,000. Keeps The Long Fall. | 1086 | `TOWNS.stair.name` | Placeholder |
| `METRONOME` | Opens at a Now of 2,000. Keeps Heartbeat. | 1091 | `TOWNS.metronome.name` | Placeholder |
| `THE REMEMBERING` | Opens at a Now of 3,000. Keeps Second Thoughts. | 1096 | `TOWNS.remembering.name` | Placeholder |
| `HUSH` | Opens at a Now of 4,500. Keeps A Held Breath. | 1100 | `TOWNS.hush.name` | Placeholder |
| `THIN PLACE` | Opens at a Now of 6,000. Keeps A Near Miss. | 1104 | `TOWNS.thinplace.name` | Placeholder |
| `LULL` | Opens at a Now of 8,000. Keeps The Quiet Hour. | 1108 | `TOWNS.lull.name` | Placeholder |

### 3.3 Courses, and the line under each name

A course's name and the line under it are shown in the lower middle of the screen on the climb to the fork, again on the way in, and for the first seconds inside (line 3041). The name alone is on the result card (line 3063), and with only first letters in capitals after `Keeps:` in the shop header and after the shop (lines 3078 and 3092). docs/game-design.md section 9 notes that since build 110 a course no longer lasts its number of seconds, because its clock runs on weight: the lines "still say 'seconds'" and are "now untrue in the player's seconds, which may be the point or may need rewriting. Justin's to decide."

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `THE LONG AFTERNOON` | The Decree's course. | 1345 | `COURSES` `name` | Placeholder |
| `60 seconds of easy rollers` | Under THE LONG AFTERNOON. | 1345 | `COURSES` `sub` | Placeholder |
| `THE FIRST LEAP` | First Bead's course. | 1346 | `COURSES` `name` | Placeholder |
| `30 seconds of kickers and air` | Under THE FIRST LEAP. | 1346 | `COURSES` `sub` | Placeholder |
| `A HELD BREATH` | Hush's course. | 1347 | `COURSES` `name` | Placeholder |
| `45 seconds of bowls, back to back` | Under A HELD BREATH. | 1347 | `COURSES` `sub` | Placeholder |
| `SECOND THOUGHTS` | The Remembering's course. | 1348 | `COURSES` `name` | Placeholder |
| `45 seconds of ups and downs` | Under SECOND THOUGHTS. | 1348 | `COURSES` `sub` | Placeholder |
| `THE LONG FALL` | Stair's course. | 1349 | `COURSES` `name` | Placeholder |
| `35 seconds of drops` | Under THE LONG FALL. | 1349 | `COURSES` `sub` | Placeholder |
| `A NEAR MISS` | Thin Place's course. | 1350 | `COURSES` `name` | Placeholder |
| `25 seconds, short and sharp` | Under A NEAR MISS. | 1350 | `COURSES` `sub` | Placeholder |
| `HEARTBEAT` | Metronome's course. | 1351 | `COURSES` `name` | Placeholder |
| `40 seconds of bowls and rollers` | Under HEARTBEAT. | 1351 | `COURSES` `sub` | Placeholder |
| `THE QUIET HOUR` | Lull's course. | 1352 | `COURSES` `name` | Placeholder |
| `90 seconds of a little of everything` | Under THE QUIET HOUR. | 1352 | `COURSES` `sub` | Placeholder |
| `THE PENDULUM` | Long Bowl's course. | 1355 | `COURSES` `name` | Placeholder |
| `45 seconds of one swing, over and over` | Under THE PENDULUM. | 1355 | `COURSES` `sub` | Placeholder |

### 3.4 Bosses

A boss's name as held in its own entry is only shown in the Director readout (a Tune tool). The player meets the names in the Herald's lines (section 1.2), in the banner `THE KNOT AHEAD` (line 2251, built from the short names knot, mirror and ark), and in the call-outs of section 2.4.

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `THE KNOT` | The first boss: a chase. | 380 | `startKnot()` | Placeholder |
| `THE MIRROR` | The second boss: a dance-off. | 411 | `startMirror()` | Placeholder |
| `THE ARK` | The older third boss: a ship with cannons. From build 124 only with the Tune switch `The Ark (older boss)`. | 529 | `startArk()` | Placeholder |
| `THE SEVEN` | The third boss from build 124: a tall 7 with a gunner in its top bar. A working name; the name is Justin's to give. | 463 | `startSeven()` | Placeholder |

### 3.5 Powers and their levels

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `FLOW` | The first power button (line 98), the message when it fires, the landing banner, and the shop button. | 98, 218 | the page's buttons, and `PNAME` | Placeholder |
| `MEGA` | The second power button (line 99), and the same places. | 99, 218 | the page's buttons, and `PNAME` | Placeholder |
| `RUSH` | The third power button (line 100), and the same places. | 100, 218 | the page's buttons, and `PNAME` | Placeholder |
| `level {n}` | A power's level, 1 to 4. On the shop button (`level 2`), and in the messages of section 2.3. On the power buttons the level is shown as four small bars, without a word. | 1709 | `shop()` | Placeholder |

### 3.6 Items

Each name is shown on its shop button in capitals, and as a message when it is bought.

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `SHIELD` | Takes one hit. Two at most. | 1720 | `sell()` | Placeholder |
| `TORCH` | Burns spider webs away. | 1723 | `sell()` | Placeholder |
| `SWORD` | Three strikes. In stock once the best Now is 2,500. | 1724 | `sell()` | Placeholder |
| `YO-YO` | An unlock: yo-yo crates begin to appear. In stock once the best Now is 4,000. | 1715 | `sell()` | Placeholder |

LOW GRAVITY is also sold as an unlock. It comes from the add-on pack and is listed in section 6.

### 3.7 Belts

A belt is shown as a coloured chip beside the Now, without a word. Its name is written once, as `YELLOW BELT` in the middle of the screen, when lifetime trick points in this sitting pass its mark (line 3570). WHITE is the belt everyone starts on, so the word WHITE is only ever seen in the text that Tune "Copy settings" copies.

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `WHITE` | From 0. | 3105 | `BELTS` | Placeholder |
| `YELLOW` | From 5,000 trick points. | 3105 | `BELTS` | Placeholder |
| `ORANGE` | From 15,000. | 3105 | `BELTS` | Placeholder |
| `GREEN` | From 35,000. | 3105 | `BELTS` | Placeholder |
| `BLUE` | From 70,000. | 3105 | `BELTS` | Placeholder |
| `PURPLE` | From 120,000. | 3105 | `BELTS` | Placeholder |
| `BROWN` | From 180,000. | 3105 | `BELTS` | Placeholder |
| `BLACK` | From 250,000. | 3106 | `BELTS` | Placeholder |
| `BLACK II` | From 600,000. | 3106 | `BELTS` | Placeholder |
| `BLACK III` | From 1,200,000. | 3106 | `BELTS` | Placeholder |
| `BLACK IV` | From 2,000,000. | 3106 | `BELTS` | Placeholder |
| `BLACK V` | From 3,000,000. | 3106 | `BELTS` | Placeholder |

### 3.8 Names that exist but are never shown

These are in the file as short names the code uses, and no screen shows them. They are here so nobody goes looking for where they appear. Not counted.

- Regions (line 287 on): meadow, dunes, peaks, terraces, hollows, reach, course.
- Lands (line 303 on): plain, descent, plateau, rollers, broken, gale, chute.
- Medals (line 3018): bronze, silver, gold. Medals are drawn as three coloured dots. The only medal word on screen is `gold`, in `best 8,500 · gold 10,000` (section 4.4).
- Sounds (line 2557 on) are shown by their short names in the sound editor only (section 4.6).

## 4. Interface words

### 4.1 The corner readouts and what is always on screen

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `NOW {n}` | Top left, second row, after the coin count, the trick points and the belt chip. The count of trick points in the last minute of play. Example: `NOW 4,200`. | 3558 | `draw()` | Approved by Justin: "I like 'NOW 4200'" (CLAUDE.md, Design strategy, "The Now"; docs/game-design.md section 9, "Decided, 12 Dec 2026"). The game writes the number with a comma. |
| `{n}/"min"` | The same readout with the count worded the second way. Not reachable since build 117: Tune "The count" left the panel. | 3558 | `draw()` | Placeholder |
| `{n}/min` | The same readout with the count worded the third way (build 106). Not reachable since build 117: Tune "The count" left the panel. | 3558 | `draw()` | Placeholder |
| `▸ {n}` | After the Now: the gate of the next town the rider cannot reach yet, in that town's colour. Example: `▸ 1,000`. Tune "Show next town's gate". | 3559 | `draw()` | Placeholder |
| `best {n}` | Under the second row, at the left, in small grey print, and only while a shop is open (build 117; until then it ended the second row and ran under FLOW on a narrow phone): the best Now of this sitting. Example: `best 6,150`. | 3562 | `draw()` | Placeholder |
| `×{n}` | Top left, beside the speed: momentum, shown once it is 1.05 or more. Example: `×1.25`. | 3547 | `draw()` | Placeholder |
| `LOW GRAVITY` | The name of the zone the rider is in, under the top row (line 3549), and once in large letters on the Line where the zone begins (line 3369). The name comes from the pack (section 6). | 196 | the pack's `api.zone(...)`, `name`; drawn by `draw()` | Placeholder |
| `YO-YO  {n}s` | Under the top row while a yo-yo is carried: the seconds left. Example: `YO-YO  12s`. | 3551 | `draw()` | Placeholder |
| `touch to ride` | In the middle of the screen beside a pause mark, whenever the game is waiting for a touch: at the start, and after the rider has left the screen alone long enough for the game to pause itself. | 3550 | `draw()` | Placeholder |
| `LEFT: heavy, flip, roll` | Bottom left corner, in small grey print, all the time. | 3511 | `draw()` | Placeholder |
| `RIGHT: jump, tricks` | Bottom right corner, in small grey print, all the time. | 3511 | `draw()` | Placeholder |
| `RAIL ahead` | Takes the place of the bottom left label as a rail comes up. | 3511 | `draw()` | Placeholder |
| `LEFT: slide to balance` | Takes the place of the bottom left label while on a rail. | 3511 | `draw()` | Placeholder |

The speed (the large number at the top left, line 3544), the coin count and the trick points (line 3555 on) are numbers beside a picture, with no word.

### 4.2 The power buttons

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `ready` | Under FLOW or RUSH when it can be used. | 98, 2506 | the page's buttons, and `ultUI()` | Placeholder |
| `on` | Under a power while it is running. | 2506 | `ultUI()` | Placeholder |
| `{n}` | Under FLOW or RUSH while it recharges: a countdown. With Tune "Weight clock" off it reads `{n}s`. | 2506 | `ultUI()` | Placeholder |
| `2500` | Under MEGA: its price in trick points. Always shown. | 99 | the page's buttons; the number then comes from `price()` | Placeholder |

### 4.3 The speaker panel and the shop panel

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `tap` | Small print at the bottom of every speaker panel. | 2275 | `noteTick()` | Placeholder |
| `{POWER}` | A shop button for the next level of a power: the name in bold. | 2345 | `shopDraw()` | Placeholder |
| `level {n}` | Second line of that button. Example: `level 2`. | 1709 | `shop()`; drawn by `shopDraw()` on line 2345 | Placeholder |
| `{n} coins` | The price on any shop button. Example: `80 coins`. | 2345, 2346, 2347 | `shopDraw()` | Placeholder |
| `top level` | On a power's button once its top level has been bought at this stall. | 2345 | `shopDraw()` | Placeholder |
| `two held` | On the SHIELD button when two are held. | 2346 | `shopDraw()` | Placeholder |
| `lit` | On the TORCH button once it is owned. | 2346 | `shopDraw()` | Placeholder |
| `in hand` | On the SWORD button once it is owned. | 2346 | `shopDraw()` | Placeholder |
| `sold` | On an unlock's button once it has been bought. | 2347 | `shopDraw()` | Placeholder |
| `Now {n}` | On a button for something still locked. Example: `Now 4,000`. Until build 117 took Tune "The count" off the panel it could also read `4,000/"min"` or `4,000/min`. See section 7: may never be shown. | 2343 | `shopDraw()` | Placeholder |
| `ride on` | The button that closes the shop. The same words close the menu (line 2755). | 2348, 2755 | `shopDraw()`, `menuDraw()` | Placeholder |

### 4.4 Town labels

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `Keeps: {Course} · ` | The shop header, right of the town's name. Example: `Keeps: The First Leap · unridden`. It read "Below:" until build 103. | 3078 | `townHead()` | Placeholder |
| `Keeps: {Course}  ·  {status}` | The same words in the lower middle of the screen after `ride on`, until the course's own title takes over. Tune "Course line after shop" switched it until build 117 took that switch off the panel, on. | 3092 | `townHud()` | Placeholder |
| `unridden` | The status of a course never ridden. | 3075 | `courseStatus()` | Placeholder |
| `best {n} · gold {n}` | The status of a course that has been ridden, after a dot in the colour of the best medal. Example: `best 8,500 · gold 10,000`. | 3075 | `courseStatus()` | Placeholder |

### 4.5 Course screens

Inside a course the screen shows the course's name and line (section 3.3), a bar that drains, the score to its left and the count left on the clock to its right, and three medal dots. These are numbers and pictures. The words are:

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `best {n}` | Small grey print beside the medal dots: the best score on this course. Shown on the climb, on the way in and during the course. | 3047, 3049, 3059 | `courseHud()` | Placeholder |
| `new best (was {n})` | The result card, shown for 6 seconds after a course: under the name and the score, when the old best was beaten. | 3064 | `courseHud()` | Placeholder |
| `first best` | The result card, the first time a course is scored. | 3064 | `courseHud()` | Placeholder |
| `best {n}` | The result card, when the best was not beaten. | 3064 | `courseHud()` | Placeholder |

### 4.6 The Menu button, the menu, and the sound editor

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `Menu` | A button at the top of the screen, always there. | 104 | the page's buttons | Placeholder |
| `MENU` | The heading of the menu panel. | 2754 | `menuDraw()` | Placeholder |
| `Sounds` | Menu button, with `edit` under it. Opens the sound editor. | 2755 | `menuDraw()` | Placeholder |
| `edit` | Second line of the Sounds button. | 2755 | `menuDraw()` | Placeholder |
| `Music` | Menu button, with `on` or `off` under it. | 2755 | `menuDraw()` | Placeholder |
| `Story` | Menu button, with `on` or `off` under it. The same switch as Tune "Story text". | 2755 | `menuDraw()` | Placeholder |
| `on` | Second line of the Music and Story buttons. | 2755 | `menuDraw()` | Placeholder |
| `off` | Second line of the Music and Story buttons. | 2755 | `menuDraw()` | Placeholder |
| `SOUND: {name}` | The heading of the sound editor. The name is the sound's short name: coin, line, jump, trick, land, rough, hit, fall, power, rush, boost, loot, buy, note, belt (line 2557 on). A tool, not story. | 2756 | `edDraw()` | Placeholder |
| `{word} >` | On the editor's pad, bottom left: what dragging sideways changes. The words are pitch, bright, bend, loud (line 2726). A tool. | 2757 | `edDraw()` | Placeholder |
| `^ {word}` | On the pad, top left: what dragging up and down changes. The words are length, echo, attack, wave (line 2726). A tool. | 2757 | `edDraw()` | Placeholder |
| `next sound` | Editor button. A tool. | 2764 | `edDraw()` | Placeholder |
| `next pair` | Editor button. A tool. | 2764 | `edDraw()` | Placeholder |
| `reset` | Editor button. A tool. | 2764 | `edDraw()` | Placeholder |
| `share` | Editor button: copies the sound as a line of text. A tool. | 2764 | `edDraw()` | Placeholder |
| `done` | Editor button. A tool. | 2764 | `edDraw()` | Placeholder |
| `copied` | The share button after a tap. | 2774 | `panelTap()` | Placeholder |
| `copy failed` | The share button when copying is not allowed. | 2774 | `panelTap()` | Placeholder |

### 4.7 Only on a computer

- "Keys: Z heavy, space jump, arrows stroke, W S flip, A D roll, 1 flow, 2 mega, 3 rush, 4 5 6 upgrade. Gamepad: X heavy, A jump, stick strokes, d-pad flips and rolls, B flow, Y mega, RB rush."
  - Where: A box near the top of the screen until the first touch or key. Hidden on touch screens, so a phone never shows it.
  - Found at: line 35, the `hint` box in the page.
  - Status: Placeholder.

## 5. The Tune panel (tool, not story)

Everything here is a tool for Justin and Claude, not part of the story, and is the lowest priority for rewriting. All of it is Placeholder. The panel opens from the word `Tune` at the top of the screen (section 5.2). Labels are on the lines given; a choice lists its options in the order shown, the first being the default.

### 5.1 Switches, choices and sliders

| Label | Kind and options | Line |
| --- | --- | --- |
| `Trick card` | Switch, on | 124 |
| `Director readout` | Switch, off | 125 |
| `Story text` | Switch, on | 126 |
| `Sound` | Switch, on | 127 |
| `Music` | Switch, on | 128 |
| `Scenery` | Switch, on | 129 |
| `Background` | Choice: `Field`, `Lines (build 63)` | 130 |
| `Weight runs the clocks` | Switch, on | 131 |
| `Boss camera` | Choice: `Gentle`, `Build 113` | 132 |
| `Next town` | Choice: `as dealt`, then each town's name with only its first letter in capitals (line 2434) | 133 |
| `Show next town's gate` | Switch, on | 134 |
| `Speakers wait for calm` | Switch, on | 135 |
| `Pedlar rides alone` | Switch, on | 136 |
| `Weight clock` | Switch, on | 137 |
| `Start from the beginning` | Switch, on | 138 |
| `Jump to take a road from below` | Switch, on | 139 |
| `Dotted path at a fork` | Switch, on | 140 |
| `Higher town marks` | Switch, on | 141 |
| `Progress line in shops` | Switch, on | 142 |
| `Repeats counted by jumps` | Switch, off | 143 |
| `Time in town costs` | Switch, on | 144 |
| `Bosses take their turn` | Switch, on | 145 |
| `Longer between towns` | Switch, on | 146 |
| `More hazards` | Switch, on | 147 |
| `A Pedlar between towns` | Switch, on | 148 |
| `Speakers wait for a stop` | Switch, on | 149 |
| `The Ark (older boss)` | Switch, off | 150 |
| `Mirror bonus` | Switch, on | 151 |
| `Heavy on the clock` | Choice: `Half as fast again`, `No faster`, `A quarter faster`, `Nearly double` | 152 |
| `Long low gravity` | Switch, on | 153 |
| `Pendulum rod` | Switch, on | 154 |
| `Challenge` | Slider | 155 |
| `Upgrade life, minutes` | Slider | 156 |
| `Field at rest` | Slider | 157 |
| `Music volume` | Slider | 158 |
| `Effects volume` | Slider | 159 |
| `Music tempo` | Slider | 160 |
| `Brightness` | Slider | 161 |
| `Softness` | Slider | 162 |
| `Echo` | Slider | 163 |
| `Cycle length` | Slider | 164 |
| `Gravity` | Slider | 165 |
| `Heavy weight` | Slider | 166 |
| `Spring` | Slider | 167 |
| `Charge hold, seconds` | Slider | 168 |
| `Spin per stroke` | Slider | 169 |
| `Float` | Slider | 170 |
| `Rail wobble` | Slider | 171 |

Build 117 took 39 labels off this panel, with what they switched fixed where it was (`docs/game-design.md` section 19.9): the weight music's three, the seven trials of the older music, six of the background, five of the Director, twelve of the towns, three of momentum, and three of the thumbs and the screen. It added one, `Dotted path at a fork`. `tests/tune1.js` holds the list of what the panel has.

### 5.2 The Tune label and the buttons at the bottom of the panel

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `Tune` | The label at the top of the screen, always there. Tapping it opens the panel. | 122 | the Tune panel | Placeholder |
| `build {n}` | Small grey print after the word Tune. Example: `build 115`. The only place the build number is shown on screen. | 2737 | beside `const BUILD` | Placeholder |
| `Restart` | Starts a new game. | 173 | the Tune panel | Placeholder |
| `Reset progress` | Forgets the belt, bests and lines heard. Needs two taps. | 174, 2444 | the Tune panel | Placeholder |
| `Tap again to erase` | The Reset progress button after the first tap, for 4 seconds. | 2445 | the Tune wiring | Placeholder |
| `Progress erased` | The same button after the second tap. | 2448 | the Tune wiring | Placeholder |
| `Reset to defaults` | Puts every setting back. | 175, 2749 | the Tune panel | Placeholder |
| `Defaults restored` | The same button for a moment after a tap. | 2749 | `resetDefaults()` | Placeholder |
| `Copy settings` | Copies a report of settings and play to the clipboard. | 176, 2494 | the Tune panel | Placeholder |
| `Copied` | The same button for a moment after a tap. | 2495 | the Tune wiring | Placeholder |
| `Copy failed` | The same button when copying is not allowed. | 2495 | the Tune wiring | Placeholder |
| `Test add-ons` | Runs every card under two scripted riders. | 177 | the Tune panel | Placeholder |
| `Button test` | Starts the test of where the power buttons sit. | 178 | the Tune panel | Placeholder |
| `Buttons` | A choice beside the buttons: `A: top right`, `B: right edge`, `C: top centre`, `D: split edges`. | 179 | the Tune panel | Placeholder |

### 5.3 Text the tools write on screen

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `Buttons {A} ({place}) · {n}s · PRESS {POWER}` | The button test's strip near the top. The places are top right, right edge, top centre, split edges (line 2281). | 2304, in parts | `ptTick()` | Placeholder |
| `ride as usual; press what lights up` | The same strip when no button is lit. | 2304 | `ptTick()` | Placeholder |
| `Test done. Tap here to copy the result.` | The strip when the button test ends. | 2308 | `ptDone()` | Placeholder |
| `Copied.` | The strip after that tap. | 2308 | `ptDone()` | Placeholder |
| `testing {n} of {m}...` | The add-on test while it runs. | 2468 | the test bench | Placeholder |
| `pass  {card} ({kind})` | One line for each card in the add-on test. | 2467 | the test bench | Placeholder |
| `FAIL  {card} ({kind}): {reasons}` | The same, for a card that failed. The reasons are `numbers broke`, `rider stuck`, `changed on screen`, `never appeared`, each after `idle: ` or `busy: ` (line 2465), and `untouched rider fell {n}x` (line 2466). A line may end `   [busy rider fell {n}x]`. | 2467, in parts | the test bench | Placeholder |
| `tap to close` | The last line of the add-on test. | 2463 | the test bench | Placeholder |

The Director readout (Tune "Director readout", off by default) writes five lines of small print in the middle of the screen (lines 3605 to 3609): `skill {n}  attention {n}  stress {n}  intensity {n}`, `difficulty {n}  wants speed {n}  expects {n}`, `effort {n}  engagement {n}  lift {n}  tension {n} (breath)  lull {n}s  breaths {n}  offers {n}  clock x{n}`, `now: {phase}   next: {phase} in {n}s`, and `drew: {cards}`. The phases and card names are the code's own short names (relax, build, peak, fade, pause, loot, whoop, kicker and so on). Counted as one entry.

Two tools make text that is copied to the clipboard and never drawn in the game: "Copy settings" (lines 2488 to 2491, with the list of changed settings from lines 2741 and 2742 and the thumb report from line 2127) and the button test's result line (line 2307, also shown in a box on the page). Their words are labels for numbers, such as `belt`, `minutes played`, `best per minute`, `momentum x`, `thumbs in the air:`. From build 117 "Copy settings" also copies the tester's log (lines 2484 to 2492): a line for each of the last 40 runs, with labels such as `opened`, `restarted`, `progress reset`, `view`, `min`, `played`, `best`, `most x`, `style`, `coins`, `belt`, `towns`, `courses`, `gold`, `bosses`, `falls`, `hits`, `still open`, `ended: closed`, `riding`, `in a shop`. Counted as one entry and not listed word by word.

## 6. Add-on pack text

One pack sits between `//PACK-START` and `//PACK-END` (lines 185 to 198): low gravity zones. A pack can also queue a spoken line with the tool `tell` (line 1574). No pack uses it today.

| Text | Where the player meets it | Line | Lives in | Status |
| --- | --- | --- | --- | --- |
| `LOW GRAVITY` | Pack text. The shop button for the unlock, and the message `LOW GRAVITY unlocked` when it is bought. In stock once the best Now is 6,000. | 193 | the pack's `api.card('lowg', ...)`, `shop.name` | Placeholder |
| `LOW GRAVITY` | Pack text. The zone's name: large on the Line where the zone begins, and under the top row of readouts while the rider is inside it. | 196 | the pack's `api.zone(...)`, `name` | Placeholder |
| `low gravity zones appear` | Pack text. Written as the shop's description of the unlock. See section 7: descriptions are never shown. | 193 | the pack's `shop.say` | Placeholder |

## 7. Things noticed while collecting

Facts only. Nothing here is a suggestion for new wording.

### 7.1 The same words held in more than one place

A rewrite has to change each copy.

- **Trick names** are written three times: in the simulation (lines 219 and 223), and twice in the page (line 2524, used only for the card of six shapes, which Tune "More shapes" gave when off until build 117 took that switch off the panel, and line 2525). Only the page's copies are shown. `Orbit` and `Halo` are each written twice on line 223 and twice on line 2525.
- **Messages said from several places:** `THE SWORD BREAKS` four (lines 390, 426, 542, 1606); `SHIELD` four (lines 549, 1604, 1611, 1725), besides the item's name on line 1720; `hit` four (lines 1606, 1612, 1809, 1960); `close` three (lines 1939, 1942, 1950); and two each for `OVER` and `UNDER` (lines 963, 964, 1000, 1001), `STRIKE` (lines 390 and 426), `CUT DOWN` (lines 1609 and 1610), `no room` (lines 1656 and 1663), `recharging` (lines 1648 and 2052) and `need {n} coins` (lines 1714 and 1728).
- `ride on` is written twice (lines 2348 and 2755), and `Keeps: ` twice (lines 3078 and 3092).
- `LOW GRAVITY` is written twice in the pack (lines 193 and 196).
- **"A quarter off"** is in all ten guard lines (nine keepers and the Pedlar). The price cut itself is set on line 1707.
- The word `best` is written in six places with two meanings: the best score on a course (lines 3047, 3049, 3059, 3064, 3075) and the best Now of the sitting (line 3562).
- **The Now is written three ways:** `NOW 4,200` in the corner (line 3558), `Now 4,000` on a locked shop button (line 2343), and "a Now of 1,000" in speech (lines 1177 and 2351).
- **Phrases that come back in different lines:**
  - "nothing does" ends three lines: musing 3 (line 2201), a keeper's reply after a purchase (line 2211) and the Whisperer's second greeting (line 1102).
  - "no later ... in" ends two lines: the Pedlar's second greeting (line 2191) and musing 11 (line 2209).
  - "One Line" is in musing 1 (line 2199) and the Threader's second greeting (line 1077).
  - "kept below" is said by the Wayfarer in musing 7 (line 2205). docs/builds/build-103.md asks Justin about it: "townsfolk still say 'below' and 'kept', now as their belief. If you would rather drop those words altogether, say so."
- The word **gold** means two things on screen: coins, in speech ("Spend your gold here", "The gold? Figments", "leap for the gold beneath it"), and the top medal, in `best 8,500 · gold 10,000`. Buttons and messages call the same coins `coins`.

### 7.2 Text that is in the file and is never shown

- **Every shop description.** The simulation gives each thing for sale a line of description, and nothing in the page reads it. The shop buttons show only a name, a level and a price. The unseen lines are:
  - `more tricks, sooner again`, `more height, sooner again`, `longer, sooner again` (line 1705, `UPSAY`, for FLOW, MEGA and RUSH).
  - `yo-yo crates appear` (line 1715).
  - `takes one hit for you, and is spent` (line 1720).
  - `burns spider webs away` (line 1723).
  - `slices bunched ticks; cuts guards down, at a cost` (line 1724).
  - `low gravity zones appear` (line 193, in the pack).
  - `unlock` (line 1712, meant as the second line of an unlock's button).
- **A second copy of the power descriptions** in the page: `more tricks, sooner again`, `more height, sooner again`, `lasts longer` (line 2315, `SHOPSAY`). It is not used anywhere, and its third entry differs from the simulation's.
- `BLOCKED` (line 1607) is the message for riding into a guard that carries a shield. Guards are made in one place (line 1054) and never given a shield.
- **The upgrade arrows.** Each power button has a second small button beside it, labelled for screen readers `Upgrade ULTRA`, `Upgrade MEGA`, `Upgrade RUSH`, with the numbers 60, 80 and 50 (lines 98 to 100). Line 2508 keeps them hidden always. `ULTRA` is an older name for FLOW; it also survives as `ultras` in the text "Copy settings" copies (line 2490).
- `ZONE` (lines 3369 and 3549) is what would be written for a zone with no name. The only zone has one.
- The four arrows `→ ↓ ← ↑` (line 2117, `ARROW`) are not used.
- `WHITE` is never shown as `WHITE BELT`, because nobody is promoted to the first belt.
- **Wordings that needed a Tune option which build 117 took off the panel.** The code for them is still in the file, and their entries are kept and marked "Not reachable since build 117": the two other wordings of the count (`{n}/"min"` and `{n}/min`, with the Wayfarer's line, the locked shop button and the shop reply that go with each), and the Herald's rumour of a town that opens by coins held. They come back into play only if the option does, or go when the code behind it is cleared.

### 7.3 Text that may never be shown in ordinary play

- **The locked-item wording.** `Now {n}` on a shop button (line 2343) and "Reach a Now of {n} and I'll have it for you." (line 2351) are for something on the stall that is still locked. The stall is stocked only with things that are not locked (line 2324), and the best Now does not go down during a sitting. The tests reach this wording by forcing the stock. docs/game-design.md section 9 and docs/builds/build-107.md both describe the line as something a pedlar says.
- **The Herald's return lines** for the three bosses (section 1.2) are replaced by a banner once the first warning has been read. They are shown only if that first warning was missed, or with Tune "Speakers wait for calm" off.
- `need {n} coins` (lines 1714 and 1728) and `{POWER} is at its top level` (line 1727). The shop panel checks coins and levels itself before it asks the simulation (lines 2350 to 2353), and the upgrade arrows are hidden. Keys 4, 5 and 6 on a computer still reach lines 1727 and 1728.
- **Messages replaced the instant they are set.** A new message replaces the old one at once, so these are set and overwritten in the same step: `hit` by `THE SWORD BREAKS` when a sword breaks on a crawler (line 1606); `STRIKE` or `MIRRORED` by `NOW THE BIG ONE` on the Mirror's last strike (lines 426 and 427); `STRIKE` or `THE SWORD BREAKS` by `THE KNOT IS CUT` or `THE KNOT COMES UNDONE` on the Knot's last strike (lines 390 and 391); `HEART BROKEN` or `TWO HEARTS` by `THE ARK COMES DOWN` or `THE ARK BLEEDS AND FALLS` on the last heart (lines 542 and 543).
- **Only on a computer:** the keys box (line 35). A phone hides it.

### 7.4 Spelling, capitals and marks

- **Pedlar and Peddler.** The game and the documents write "Pedlar". Justin wrote "Peddler" (docs/builds/build-108.md: "I'd like to differentiate the Peddler").
- **British spellings** in text a player can see: "practising" (line 597), "top centre" (Tune, line 179).
- **Capitals are mixed on the message line.** In capitals: `STOMP`, `OVER`, `UNDER`, `SHIELD`, `BUMPED`, `CUT DOWN`, `PERFECT DROP`, `2 HANDS`, `MIRROR`, `SNAP`, `YO-YO`, `BOOST`, the powers and every boss message. In lower case: `rough`, `hard landing`, `crash`, `close`, `grab`, `fell`, `hit`, `slipped`, `recharging`, `misfire`, `no room`, `need {n} coins`, `rail  +{n}`, `yo-yo  +{n}`, `dragged  +{n}`. The yo-yo is `YO-YO` when picked up and `yo-yo` when landed.
- **Two spaces** are written inside several messages: `2 HANDS  +`, `MIRROR  +`, `SNAP  +`, `rail  +`, `yo-yo  +`, `NOT ENOUGH  `, `YO-YO  `, and before `x2` in the trick stamp.
- **Two marks for "times":** the letter x in `OVER x3`, `BOOST x3`, `Kick  x2`, and the sign × in the momentum readout `×1.25`.
- **The Whisperer's three lines** are written without capitals (line 1102). They were already so in build 101.
- `MAYBE` is the only keeper whose name has no THE.
- **Tune "Next town"** writes a town with only its very first letter in capitals ("The decree", "Long bowl"), where the Herald's rumour and the `Keeps:` label put a capital on each word ("The Decree").
- **A stray tag:** the keys box ends with a closing paragraph tag that has no opening one (line 35). It does not change what is shown.
- No misspelled word was found.

### 7.5 Lines set against a rule in CLAUDE.md

Each is stated as a fact, with the rule beside it. Whether a line breaks the rule is Justin's to judge.

**Rule: "Little text, and no instruction text."**

- `LEFT: heavy, flip, roll` and `RIGHT: jump, tricks` are on screen all the time (line 3511). `RAIL ahead` and `LEFT: slide to balance` take the left one's place near a rail.
- `touch to ride` (line 3550).
- The opening says which thumb does what: "Left thumb leans you heavy. Right thumb leaps." (line 2198). docs/game-design.md section 10 says the same of it.
- The Herald's first warning of each boss says how to beat it (lines 597 and 597): "Jump its beams, ride fast enough to get beneath it, and leap for its three gold hearts"; "Watch it, then do better. Copy it exactly and it hurts twice"; "Outrun yourself to catch it, then leap for the gold beneath it". The comment on line 2175 says so on purpose: "A boss's first warning says how the boss is beaten".
- Two town tales end by telling the rider what to do: "Take the low road and weigh it yourself." (line 1078) and "Ride it well enough and they can put it down." (line 1082).
- Musing 5 ends "Never show it the same trick twice." (line 2203). Musing 10 ends "Do not haggle." (line 2208); the game has no haggling. docs/game-design.md section 10 gives Claude's reading that "three of the eleven Wayfarer lines are gameplay hints".
- `YOUR TURN` and `NOW THE BIG ONE` in the Mirror fight are prompts (lines 422 and 427).

**Rule: "Characters say the ideas the way people who live there would. Nobody explains the theory. The Wayfarer states it plainly; townsfolk believe the opposite, each town in its own way."**

- The Now line (line 1150) speaks about the screen: "That count in your corner is your Now."
- The nine town tales are spoken by the Wayfarer, not by the townsfolk, and several state the idea outright: "A weight, swinging: that is every clock there ever was." (line 1085); "A beat is only a weight coming down." (line 1095); "Nothing comes next." (line 1103). docs/game-design.md section 10: "most town tales state the conclusion".
- "It will not last. Nothing does." (line 2211) can be said by any keeper after a purchase, the keepers of towns included. The Whisperer's second greeting ends "nothing does." (line 1102).

**Rule: "Red is for enemies and hazards only."**

- Until build 116 the message line was drawn in red for misfire, need, no room and recharging as well as for what hurts. Build 116 draws those four in grey. It is still red for hit, crash, rough, hard landing, fell and slipped, and for any message with a momentum loss after it (line 3587), so `FLOW level 2   −×0.01`, which a scripted ride showed, is red.
- The momentum readout beside the speed turns red for a moment after a loss (line 3547).

**From the design documents, about words on screen:**

- docs/game-design.md section 7 names one line to rewrite: in musing 6 (line 2204), "What stops has no weight to spend" should be about motion, not weight.
- docs/game-design.md section 9: the nine course lines still say "seconds" (lines 1345 to 1355), and since build 110 a course's clock runs on weight, so they are "now untrue in the player's seconds, which may be the point or may need rewriting".
- **Words written for the earlier story** (before build 103) and not changed since: every town, course, boss, item, power and belt name; every pop-up message except `MIRROR` and `{TOWN} OPENS`; musings 5, 8 and 10; the three return warnings of the Herald; and each keeper's first greeting and guard line.

### 7.6 Text that does not fit a small landscape phone

Measured in a desktop browser set to four screen sizes: 568 by 320, 667 by 375, 712 by 297 (the size most of the repo's own browser tests use) and 844 by 390. Default settings. Not checked on a phone. Everything here was measured on build 114 and again on build 115. The first five items are about the power buttons, which build 115 changed, and are written for build 115. The rest came out the same in both builds.

Since build 115 the power buttons are smaller on a narrow screen (lines 41 and 42): at 568 wide they are the size the old Tune choice `Build 113` gave, at 667 wide the size `Between` gave, and at 712 and 844 wide they are `Large`, where build 117 fixed them when it took Tune "Power buttons" off the panel. FLOW begins at 272 px across on a 568 wide screen (231 in build 114), 330 at 667, 333 at 712 and 465 at 844. The buttons reach down to 66 px at 568 wide (75 in build 114), 75 at 667, and 84 at 712 and 844.

- **The message line no longer runs behind the FLOW button.** In build 114 it did: messages were centred on the middle of the screen, 68 px down, and at 712 by 297 `THE MIRROR SHATTERS RED` showed as "THE MIRRO", then the button, then "D". Build 115 slides the message left until it ends 12 px short of FLOW (line 2286). Eight messages were measured at each of the four sizes, the longest being `THE MIRROR SHATTERS RED   −×0.25` at 289 px. At 667, 712 and 844 wide every one ended left of FLOW. At 568 wide the 289 px message has no room to slide that far: it starts 8 px from the left edge and runs to 296 px, 24 px past the start of FLOW. It is still whole, because at that size the button ends 66 px down and the message begins 68 px down. In screenshots at 568 by 320 and 712 by 297, `THE MIRROR SHATTERS RED` was whole, to the left of FLOW.
- **The slid message is drawn across the zone's name and the yo-yo count.** New with build 115. `YO-YO  12s` is written 132 px across and 60 px down (line 3551), and `LOW GRAVITY` at the same place, or 78 px down when the yo-yo count is above it (line 3549). A slid message now lies across that spot on the narrower sizes. In screenshots with a zone and a yo-yo forced on by the test script, `need 2500 trick points` ran through both at 568 and at 667 wide, and was clear of them at 844. In build 114 a message stayed in the middle: at 667 wide this one would have begun 16 px to the right of the zone's name, and at 568 wide it would have covered the last 34 px of it.
- **The second row of corner readouts runs behind FLOW** on the narrower sizes. The row (coins, trick points, belt, Now, gate, best) can be about 400 px long, and FLOW begins at 272, 330 and 333 px on the three narrower sizes. In the 667 wide ride of build 114, `best 1,024` ended at 364 px. At 568 wide, with 1234 coins and 12345 trick points written in by the test script, the gate is cut off by FLOW and the best is hidden (in build 114 both were hidden). With a new game's numbers the row measures 267 px, which in build 115 is just short of FLOW, and a screenshot showed it whole. The first version of this book said the gate and the best were hidden "at the start of a game" in build 114; that screenshot had the larger numbers written in. Build 117 took `best` off this row (it is shown under the row while a shop is open), which shortens the row by about 75 px; the figures here were measured before that.
- `BOOST x{n}` **runs behind the Tune label.** Tune sits from 128 to 240 px across, on every size. With momentum showing, `BOOST x3` begins at about 116 px; in the screenshots only "BOO" could be read. The same in build 115.
- **The Menu button sits on top of FLOW** at 568 wide (Menu from 246 to 301 px, FLOW from 272; from 231 in build 114).
- **A town's shop with four offers is taller than a short screen.** It measured 301 px tall (319 px at 568 wide). At 712 by 297 its top was 12 px above the top of the screen, and at 568 by 320, 7 px above. At 667 by 375 and 844 by 390 it fit. In the rides the tallest shop seen was 287 px.
- **The shop header wraps on every size.** The panel is at most 340 px wide, so the town name with `Keeps: The Long Afternoon · best 12,345 · gold 11,000` took three lines, and with `unridden` two.
- **The corner labels meet the trick card.** The card is 392 px wide in the middle. At 568 wide it covers the top of the last third of `LEFT: heavy, flip, roll` and the first part of `RIGHT: jump, tricks`. At 667 wide it covers the last letters of the left label. At 712 wide they touch. At 844 they are clear.
- **Speaker panels fit.** The tallest was 144 px (163 px at 568 wide) for the longest lines, which are the Mirror's first warning (163 characters) and the Ark's (157).
- **Small print:** trick names on the card are 9 px (line 3532), the loot box's second line 10 px (line 3601), and `best {n}` and the corner labels 11 px.

## 8. Other lines the notes name (for the checker)

`tests/words1.js` follows every line number in this book. An entry's number is checked by the entry's own text. A number in a note is checked through an entry on the same line, or, where there is none, through a row here: the line, and a piece of the code written on it. Nothing in this section is shown to a player, and none of it is counted. A note that names a new line needs a row here, unless an entry is already on that line.

| Line | Code on that line | What is there |
| --- | --- | --- |
| 41 | `(max-width:700px){:root{--pk:1.15}}` | The power buttons' size on a screen up to 700 px wide. |
| 42 | `(max-width:600px){:root{--pk:1}}` | The same, up to 600 px wide. |
| 185 | `//PACK-START` | Where the add-on packs begin. |
| 198 | `//PACK-END` | Where they end. |
| 287 | `const LOCS={` | The regions and their short names. |
| 303 | `const LANDS={` | The lands and their short names. |
| 1054 | `guard(g0+i*220,false,` | The one place a guard is made. |
| 1056 | `text:TW.tale` | A town's tale is queued. |
| 1151 | `const TOWN_NEED=` | The towns' gates. |
| 1177 | `key:'rumour_'` | The Herald's rumour is put together. |
| 1472 | `D.warned=1` | A boss warning is queued. |
| 1574 | `tell:(key,text,who)` | The tool a pack can speak with. |
| 1580 | `function say(m)` | A message is set. |
| 1585 | `function fail(m,d,w)` | A message is set for a hit or a fall. |
| 1667 | `say(PNAME[lvl])` | FLOW or MEGA says its name. |
| 1705 | `const UPSAY=` | The powers' unseen descriptions. |
| 1707 | `const disc=` | The quarter off. |
| 1712 | `line:'unlock'` | The unseen second line of an unlock. |
| 1993 | `text:NOW_LINE` | The Now line is queued. |
| 2073 | `lo.what=` | What an epic loot box holds. |
| 2117 | `ARROW=` | The four arrows. |
| 2127 | `const thumbText=` | The thumb report. |
| 2175 | `A boss's first warning says how the boss is beaten` | The comment on boss warnings. |
| 2192 | `const NPC=` | The speakers' names. |
| 2213 | `function openNotes()` | The opening is queued. |
| 2273 | `shopLine=shopFear?K.fear:` | A greeting is chosen. |
| 2281 | `LAYNAME=` | The button test's place names. |
| 2286 | `const topShift=` | Words at the top middle slide left of the power buttons. |
| 2307 | `const line='BUTTON TEST` | The button test's result. |
| 2315 | `const SHOPSAY=` | The unused second copy of the descriptions. |
| 2324 | `function shopRoll()` | The stall is stocked. |
| 2353 | `shopLine=SHOPBUY[` | A purchase is answered. |
| 2434 | `sim.towns[k].name.charAt(0)` | The town names in Tune "Next town". |
| 2465 | `': numbers broke'` | The add-on test's reasons. |
| 2466 | `'untouched rider fell '` | The add-on test's count of falls. |
| 2484 | `function logLine(e)` | The tester's log (build 117): how one run's line is written for "Copy settings". |
| 2488 | `txt='build '+BUILD` | What "Copy settings" copies, first line. |
| 2490 | `', ultras '` | The same, third line. |
| 2491 | `', most x'` | The same, the last line before the log. |
| 2492 | `'\nlog, newest last ('` | The same: the heading above the log, at the end of what "Copy settings" copies. |
| 2508 | `show=false` | The upgrade arrows are kept hidden. |
| 2513 | `storyGap=360+Math.random()*120` | When the musings come. |
| 2557 | `const SOUNDS={` | The sounds and their short names. |
| 2726 | `const PAIRS=` | The sound editor's eight words. |
| 2741 | `out.push('sound.'+k)` | The list of changed settings. |
| 2742 | `' sounds edited'` | The end of that list. |
| 3018 | `const MEDALS=` | The medals' short names. |
| 3041 | `ctx.fillText(co.sub,MX,y+21)` | A course's name and line are drawn. |
| 3063 | `ctx.fillText(q.co.name,MX,y0+14)` | The result card's name is drawn. |
| 3077 | `a.textContent=TW.name` | The town's name in the shop header. |
| 3088 | `ctx.fillText(TW.name,MX,Y)` | The town's name at its wall. |
| 3369 | `'ZONE',z.x0+30` | A zone's name is drawn on the Line. |
| 3532 | `'9px '+FONT` | The trick card's names are drawn. |
| 3544 | `String(Math.round(r.speed))` | The speed is drawn. |
| 3549 | `'ZONE',132` | A zone's name is drawn under the top row. |
| 3555 | `ctx.fillText(String(r.coins)` | The coin count is drawn. |
| 3578 | `sim.PNAME[cb.ult]` | The power's name on the landing banner. |
| 3588 | `ctx.fillText(r.msg+lost` | The message line is drawn. |
| 3605 | `'  attention '` | The Director readout, first line. |
| 3609 | `'drew: '` | The Director readout, last line. |
