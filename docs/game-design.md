# Shape Rider: the design

Status: written 12 Dec 2026 from what Justin said that day, and revised the same day with his answers to the first draft. His words are in quotation marks. Everything else is Claude's wording. Parts marked **Confirmed** have his yes. Parts marked **Proposal** or **Claude's reading** do not.

How to use it: read it before deciding what to build, or how. It says what the game is for, what each part must do, how to choose when two parts pull against each other, and what is still Justin's to decide. The detail lives elsewhere: the theory and the art rules in `time-and-gravity.md`, the world as built in `world-concept.md`, loose ideas and the music study in `ideas-bank.md`.

## 1. The game in one paragraph

Shape Rider is a freestyle trick game for a phone held sideways, played with two thumbs on a single line. Underneath it is a thought experiment. In this world space is one dimension, and time is not a dimension at all: it is something matter does. The hero can do two things nobody else there can. It can add matter to itself, and it can cross to the other side of the line. So the hero can run experiments, and everyone else can only believe. The player runs those experiments with their own thumbs, and a small number of carefully chosen words leave them wondering whether the mistake is in that world or in ours.

Justin on this paragraph: "true and powerful."

## 2. What the game is for

Justin: "I want to make people question their understanding of universal physics. If for nothing else other than to inspire creative thinking, just the idea that we made a fundamental mistake in the way we learned about fundamental physics, space is only one dimension, time may not even be a dimension, it may not be what we think it is. It is clearly a consequence of matter. Let's start from that."

Two goals follow, both his:

1. **The player questions what they were taught.** On the end of the game: it is "mostly about getting the player to consider that their understandings about things are based on not accurate understandings which likely lead to misunderstandings about other things effected by those earlier miss understanding."
2. **The player feels they found something.** "bonus points if we can figure out how to make the players feel like they are personally breaking unexplored ground on universal physics... so long as we give some players that experience of feeling for a moment that they have maybe discovered something no one else knows we have won, that is one of the goals of this game."

What that means for building:

- **The game asks. It does not claim.** Nobody in it argues or proves. It hands the player a different physics and lets them find that it holds together.
- **Being right is not the point.** Justin: "in the game world we don't have to ever be realistic or literal." The world needs to be consistent with itself, not with ours.
- **It stays honest outside the game.** `time-and-gravity.md` section 2 sets out what real physics has established and what is open. What time is remains an open problem. Nothing written about the game says the theory is proven.

## 3. How the game was built up

| | Layer | Where it came from | What it must give the player | Where it stands |
|---|---|---|---|---|
| 1 | Freestyle tricks | "It was always creative freestyle trick game." | A ride that is theirs | Built and liked |
| 2 | The Director | "It started with researching the 'director' feature used in Left 4 Dead" | A world that answers what they are doing | Built on timers; following effort is next |
| 3 | Hands | "research and tests into how to design a game to have great control on a phone screen" | Control so good they forget the screen | Built |
| 4 | RPG | "fun predictable RPG items and towns/shops" | Things to work toward that behave as promised | Built; balance parked |
| 5 | The idea | "I have my own personal theory about time and i want to use that as inspiration for the games story" | A physics they can hold and test | First pass built (103 to 106) |
| 6 | The words | "I want every word in the end to be very deliberate. The text is more important than the rest of the game play." | A few lines worth carrying away | Almost all placeholder |

Stage: "I intend to add much more content to this game, at this point its more about getting the 'engine' just right."

## 4. Two claims on the player (Confirmed)

- **The ride has first claim on every moment.** Nothing interrupts it, nothing has to be read to play it, and it must be worth playing with every word removed.
- **The words have first claim on meaning.** Every mechanic that is part of the story must agree with what the words say. Where code and story disagree, the code changes.

Justin: "Yes, 'all killer, no filler' like a perfect music album."

**All killer, no filler** is the standard for everything the player meets: every line, every town, every item, every bar of music. If it would not be missed, it goes. Importance is not quantity.

## 5. The pillars

### 5.1 The ride is the player's own

- Freestyle: the player chooses what to do with every jump. Scoring rewards variety and nerve, never a set routine.
- Constant motion. The rider never fully stops. Title, pause, shop, menu and story all happen on the move.
- A collision is a real setback, and nothing makes the rider immune.
- Set the player up to succeed, but leave room to fail.
- Rules out: required tricks, prompts to press, anything that plays for the player, any stop.

### 5.2 Two thumbs, and nothing to read

- Left thumb: heavy, flip, roll. Right thumb: leap and shapes. Anywhere on their half. The two sides never affect each other.
- The game explains nothing in words. What a thumb does is found by doing it.
- Nothing already on screen ever changes.
- Menus are rare and one tap deep, and both thumbs keep riding.
- Comfort: nothing that covers the screen follows a single press or jump.
- Rules out: a third control, text over fast play, any feature that needs a sentence of instruction.

### 5.3 The world answers the rider (Confirmed)

- Justin: "the game gets more and more interesting and difficult the more active the player currently is. It must react quickly to the players current state of effort. It should also direct natural feeling cycles, if things are very tense for too long it should down shift temporarily so the game always seems interesting. Likewise if the player is not doing much for too long it should offer a little more interest and challenge."
- Justin: "What ever the real physics, more jump tricks is more 'higher level', that sounds fun." So jump tricks lead the measure of effort.
- Rules out: difficulty on a clock, difficulty that only rises, punishment for resting, a busy world around an idle rider.
- Section 6 says why this is the story as well as the pacing.

### 5.4 The ride surprises. The rewards never do.

- The RPG layer is "predictable": an item does what it says, a shop comes round on a rhythm, a price is a price.
- The ride is never the same twice. The two are kept apart on purpose.
- No casino. Rewards are earned and honest.
- Nothing bought lasts, and nothing bought makes the rider safe.
- More of the world opens by riding well now (score gates), not by hoarding.

### 5.5 The game is an experiment the player runs with their hands

- The idea is built into what the thumbs do, so the player meets it by playing.
- The world has laws that are real in the simulation and never stated. Finding one is the reward (section 8).
- **Hands before words** is the default: a character names an idea after the player has been able to feel it. Justin: "sounds good, but don't let this become a rule that limits us." It is a preference the story program follows, not a ban.
- Everything on screen that belongs to the story obeys the art rules in `time-and-gravity.md` section 3.

### 5.6 Few words, every one deliberate

- Justin: "most of what's written so far is just place holder text. some is good, but I want every word in the end to be very deliberate."
- "I want to be very efficient with text, but we could do a click to talk more option like other story games, it should always be quick to get back to action."
- Nothing is final until Justin wrote it or approved it.
- The words are delivered by a program that chooses what to say and when (section 10).

## 6. The Director is the idea (Confirmed in outline)

**What Left 4 Dead does.** Its Director estimates how intense the game currently feels to each player and lets that fade when things go quiet. It builds pressure until that intensity peaks, holds it briefly, then empties the world for a while before building again. (From memory of Michael Booth's 2009 talk "The AI Systems of Left 4 Dead". A web search on 12 Dec 2026 confirmed the build, peak and relax cycle and pacing as a stated goal. The slides could not be opened from the session that wrote this, so the detail is unchecked.)

**What Shape Rider took.** The same cycle and the same names: relax, build, peak, fade.

**What it left behind.** In Left 4 Dead the cycle is driven by the players' measured state. In Shape Rider up to build 106 it ran on timers. Justin's request was to give the cycle back to the player's state. Build 107 does the first part of that: effort (trick points over the last few seconds) now lifts or calms the ground, tension averaged over half a minute calls a long breath, and a long lull brings an offer. The numbers are in `docs/builds/build-107.md`. Justin played it (12 Dec 2026): "It seems to follow at the right speed. Overall the pace seems to have slowed. There are some overly long and flat areas." Build 108 answers that: doing little no longer lowers the speed asked for, the pivot is lower, the long breath is shorter, and the plain ground after a loot box or a drop is shorter (`docs/builds/build-108.md`).

**What Shape Rider adds.** Left 4 Dead measures what is done to the player and backs off. Shape Rider also measures what the player does and leans in. Two signals: effort opens the world up, strain eases it off.

**Why it is the story.** If time is something matter does, then where there is more matter in motion, more happens. A rider throwing tricks finds the world dense with events. A rider coasting finds it quiet. A rider who lifts both thumbs finds that almost nothing happens. One signal should drive everything that can be called "how much is happening": hazards, set pieces, coins, the field, the music, which towns are there.

## 7. The story

### The idea, cleaned up: matter, weight, time

Justin confirmed: "Ya more matter means more time."

Three words, each with one job:

- **Matter** is what a thing is made of. The hero can add matter to itself. Nobody else can.
- **Weight** is matter pressing on the Line. It needs both: matter, and the Line to press on.
- **Time** is what weight does. A clock is a weight in motion.

What follows:

- More matter on the Line, more weight, more happening. This is the left thumb.
- In the air the hero still has all its matter, but it is pressing on nothing. No weight, so nothing happens. This is why the top of a leap is still.
- What has stopped has matter and no motion. Nothing happens to it again. That is red.
- Time needs matter and space together. Neither makes it alone.

In the game's text, "matter" is the word for what the hero adds, and "weight" is the word for what is felt and what drives clocks. The lines now in the game already use "weight" this way, with one exception to rewrite: "What stops has no weight to spend" should be about motion, not weight.

### The hero (Confirmed)

Justin: "The hero is able to add matter to itself, he can flip the track and do experiments no one else can." And: "The hero should be unique and special."

- Two abilities: add matter, and cross to the other side of the Line.
- The hero is the only experimenter. Everyone else has one amount of matter and one side, so they cannot test anything. That is why the towns hold beliefs, and why they are not fools.
- A course is an experiment on what a town believes. Gold is the experiment done well enough that the town can put the belief down.

### The other side

Justin: "I don't have a clear vision for this, the underside of the track is sort of like an alternative dimension that we couldn't understand because we were trapped in 3 dimensional space but now we are starting to explore it."

What can be said so far:

- The underside is the unexplored place. The hero is the first to go there on purpose.
- It needs one law of its own that the player can find (section 8). Today it only looks different.
- **Claude's reading**, to fit "space is only one dimension": the underside is not a second place. It is the same Line from where nobody has stood. People there, and we, were trapped in a way of seeing.

### Mistakes rest on mistakes (Proposal)

Justin's aim for the end is that the player considers that a wrong early understanding bends everything learned on top of it. The towns can show this without saying it.

- Today each town holds its own separate mistake. Arrange them as a tree: a few root mistakes, and the others resting on them.
- A sketch with the towns that exist: the root is "moments are things" (Metronome counts beats so none go missing). If moments are things, they can be kept (First Bead, The Decree, Lull, Thin Place), they can lie ahead (Stair, Hush), and there can be others beside this one (The Remembering). Long Bowl is the honest one: it tells the hours by a weight swinging.
- When the player wins gold at a root, the towns resting on it change. Their keepers start to doubt, before the player has touched them.
- The player sees several beliefs fall from one. Then the game's last turn is to point that at the player.
- The second root Justin named, "imagining things as being in 3 dimensions", has no town yet.

### Conventions, on purpose

Justin: "somethings are just conventions that are obvious, it's a drawing of a circle for a hero who's freestyle 'tricks' don't actually look like anything, the bosses will be crazy random monsters or dance-offs that make no sense, the regions are just meaningless, we need to get everything else on story though."

Outside the story, and allowed to make no sense: bosses, items, regions, and what the tricks look like. Probably also the names of the powers (FLOW, MEGA, RUSH) and the belts; Justin has not said.

Inside the story, and required to agree with it: the Line, matter and weight, clocks and timers, the underside, towns and what they keep, courses, coins, red, the field, the music's pulse, and every word a character says.

### The two thumbs as time and space (Claude's reading, kept light)

The first draft proposed that the left thumb is the time half of the theory (matter makes things happen) and the right thumb the space half (a shape is a fold in the one Line). Justin: "does that make any sense?! Can we really make that works?"

An honest answer:

- The left thumb half is real. Heavy is in the simulation and the player can test it.
- The right thumb half is only a picture. Nothing a shape does behaves like a fold, and Justin has said tricks do not look like anything. One thing in the game leans that way: landed tricks make the rider faster, which could be read as a folded Line being shorter to cross.
- It can work as a private guide for art: the shape just drawn blooming around the rider as a fold in the field, which is already in the art plan. It should not be a pillar, and no mechanic should be built to prove it.

## 8. Laws the player can find

This is how the second goal in section 2 is reached. Hidden, lawful behaviour that a player uncovers by experiment is a common way games create a feeling of discovery; whether these particular laws produce it needs players.

A law of this world must be:

1. **Real.** It is in the simulation, not only drawn.
2. **The same everywhere.** No exceptions the player cannot account for.
3. **Never stated.** No character and no screen says it.
4. **Worth using.** A player who finds it rides better for it.
5. **Noticed only afterwards.** A character may remark on what the player did, never on the law.

| Law | State |
|---|---|
| In the air, nothing happens | Drawn (the field stills). Real since build 110: the weight clock stops, so a course's moment, the recharges and the wear all wait. Played 13 Dec 2026: "working" |
| More matter on the Line, more happens, sooner | Drawn (field), real for speed, and real for the clock since build 110 (heavy runs it half as fast again). Played 13 Dec 2026: "working" |
| Ride harder and more of the world is there | Real for towns (build 106) |
| Nothing is kept | Real for towns leaving at gold, and for score gates |
| Something true only on the underside | Open. One candidate: a clock is a weight falling, and under the Line down is the other way, so a course's weight rises while the hero rides underneath. A large effect that would need limits and careful balance. Not built, not tested |

## 9. Time, shown and doubted

### The player's clock

Justin: "points per minute is the most important indicator of player engagement relevant to last minute of track... real humans believe in time, so it's natural to understand time, we need to figure out a way to call this idea out using the games timers... we need to figure out ways to relate to time while suggesting its in question."

The display keeps real minutes and seconds, because the player is a person who believes in them. The game marks them as the player's belief. Three ways, which can be combined. **Proposals**; the wording is Justin's to choose.

| | What changes | Example |
|---|---|---|
| A | Every time word the game shows is in quotation marks. One typographic rule, applied everywhere. Townsfolk say time words plainly; the display and the Wayfarer never do. | `4,200 / "min"`, `0:45 "s"`, "riding at 1,000 a 'minute' or better" |
| B | The number gets the world's own name. The last minute of riding is the hero's now, and the number is how much is in it. | `NOW 4,200`; "Stair is only there for a Now of 1,000" |
| C | Someone calls it out, once. The minute is something the player brought with them. | A Wayfarer line, heard once, about the count in the corner |

**Decided, 12 Dec 2026: B. The count is the Now.** Justin: "I like 'NOW 4200', that's the idea that you can really have an elevated emotional state even without time. Even though you current state is dependant on what recently happened to you it doesn't mean time exists, this should be a core understanding for this idea."

What that settles, and what it asks of the rest of the game:

- **The core understanding (Confirmed).** What you are now depends on what just happened to you. That does not mean the past exists somewhere, or that time does. What happened is carried in you, as your state, or it is nowhere. A high Now is an elevated state, and it is fully real with no time in it.
- This is art rule 5 ("memory is carried, not stored") applied to the hero, and it is why the count needed the world's own name. A rate "per minute" says the past is a place you can measure across. A Now says how much is in you.
- **The same thing, shown twice.** The Director's effort (section 6) is the last few seconds of trick points. The Now is the last minute of them. Both are the rider's state, read at two depths. The world answers the first and the towns answer the second.
- **Built in build 107:** the corner reads `NOW 4,200`; the Herald's rumour says a town "is only there for those with a Now of 1,000 or better"; a pedlar says "Reach a Now of 4,000 and I'll have it for you"; and the Wayfarer speaks of the Now once per save, the first time it passes 1,200. All of these words are Claude's placeholders. Tune, "The count", offers A (`4,200/"min"`) and the build 106 label beside it.
- **Courses (build 110):** a course's count moved to the weight clock below, so it is no longer seconds. The words on each course still say "seconds" ("30 seconds of kickers and air"); those are placeholders and now untrue in the player's seconds, which may be the point or may need rewriting. Justin's to decide.

### One weight clock, and heavy (built in build 110; played, kept for now)

Justin, 13 Dec 2026, after playing it: "The time effects are working, it may help the story, but it might mess with game play, let's leave it as it is for now though." So it stays as built. Whether it hurts play is open.

Justin: "I don't want to penalize the player for using heavy downhill though, we could make the clocks speed up while heavy and just account for it in timed events, can we do both without too much confusion."

Yes, with one rule and one exception:

- **The rule.** The world has one clock, and it runs on the hero's weight: stopped in the air, steady on the Line, quicker while heavy. Everything in the world that counts runs on it: a course's moment, power recharges, wear.
- **The exception.** The player's own count (points a "minute") stays on real time, because it is theirs.
- **Why heavy is not a penalty.** Heavy runs a course's clock down faster while it is held, but heavy is also what builds speed, and speed is what buys air, where the clock does not run at all. The rates are set from scripted riders so that an ordinary ride lasts as long as it does now, and so that a rider who uses heavy well scores more than one who does not. If the tests show heavy costing more than it gives, its rate comes down until it does not.
- **Why it is worth doing.** It makes "in the air, nothing happens" real. A player who notices that the clock waits for them in the air has found a law of the world, and it rewards exactly the freestyle play the game is about.
- **What keeps it clear.** The clock is drawn as a weight in motion whose pace visibly changes, there is one rule with no hidden exceptions, and it sits behind a Tune switch beside today's clock.
- **As built (build 110).** The clock runs at 4/3 a second on the Line, twice a second while heavy on the Line, and not at all in the air. It runs a course's moment, the recharge of FLOW, MEGA and RUSH, and wear. It does not run the Now (the player's own count) or how long RUSH burns once lit. Measured on scripted riders: a course lasts between three quarters of its number and 1.7 times it in real seconds, 1.16 times on average for the rider who jumps at every lip; the rider who uses heavy scores about 1.5 times the one who does not (1.43 before). The clock is drawn as a bead on the course's bar: hollow and still in the air, solid on the Line, larger while heavy. Tune, "Weight clock" and "Heavy on the clock".
- **Cost.** Medal marks and every timed test must be re-run. A rider who stays in the air a long time gets a longer course in real seconds, which is intended, but the marks must be set with that in mind.

## 10. The story program

Justin on the first draft's plan for the words: "i don't even understand that, we will need to write a program that achieves the story and games goals of presenting story ideas in a smart way."

In plain terms: the Director decides what ground comes next from what the rider is doing. The story program does the same for words. **Proposal.**

- **Every thing that can be said is a small record**: who says it, the line, what the player must have just done or seen for it to fit, what must have been heard before it, and an optional few lines more.
- **The program watches the ride for those moments.** A long time in the air. Heavy held through a dip. The first time under the Line. A collision. A course won. A town left without riding its course. A long rest.
- **It waits for calm** (the build 106 rule), then says the one line that fits what just happened. So the leap line arrives after a big leap, not on a timer.
- **It keeps a budget.** A busy rider hears very little. Nothing is said twice on a save.
- **It follows an order of ideas, loosely**: first what the thumbs do, then what the towns believe, then going to look, then what was found, then the other side. A line with no trigger can still be told in its turn.
- **Talk more.** A panel shows one short line. A small "more" gives the next line from the same speaker, two or three deep at most. Anything else, or a tap elsewhere, rides on. The rider is moving the whole time.
- **Towns react.** A keeper's lines depend on what the player has done: before the course, after it, after gold at the town its belief rests on.
- **All words live in one block of data**, so changing a line is never an engine change, and each line carries a mark: placeholder, draft, or Justin's.

What makes a line worth its stop:

- It is short, and nothing in it could be cut.
- Someone who lives there would say it, now.
- It points at something the player can try, or has just done.
- It leaves the conclusion to the player.
- It is not an instruction.

Today's text against that, as Claude reads it: three of the eleven Wayfarer lines are gameplay hints, the opening tells the player which thumb does what, and most town tales state the conclusion. All of it is placeholder until Justin marks a line as kept.

## 11. The music

Justin, 12 Dec 2026: "Miss Murder by AFI, is a sort of style i could write and play and record on guitar... I will write the essence of it as an original work to use as the base of the games music... For now you write the music but we should still study the 'essence' of this song and try to be inspired by it."

- The study is in `ideas-bank.md` under "Music ideas". In short: the hook is in the bass and comes first; a shuffle at about 144 beats a minute; the chorus is the first thing heard; a crowd answers the singer; quiet, then an eruption; the harshest sound is used rarely.
- All music is original. A song is studied for its ideas of form and feel. No melody, riff, bass line or lyric is copied.
- It joins the music plan in `time-and-gravity.md`: the pulse runs on weight, the band drops out in the air, and the landing is the downbeat.
- Claude cannot hear. Every music change sits behind a Tune switch, and Justin's ear decides.

## 12. Engine and content

**The engine** is everything a new piece of content inherits. **Content** is what fills it: towns, courses, items, bosses, lines, music. The engine comes first because changing it later means revisiting everything built on it.

### "Right" for each layer (Proposal)

| Layer | The engine is right when |
|---|---|
| Hands | Someone who has never played finds heavy, leap, flip and one shape within a minute, with no text |
| Ride | Every shape is worth using. A collision always costs. Nothing stops the rider |
| Director | The world follows a change in effort within a few seconds, eases off after long tension, and offers something after a long lull |
| RPG | A town, a course and an item are each a fixed list of parts that can be filled in without touching the simulation. Gates are set from Justin's real scores |
| The idea | One weight clock. At least two laws the player can find. Time on the display is marked as the player's |
| The words | The story program exists, all text is in one block, and "more" works |

### What a piece of content is

- **A town**: a name, what it keeps, what it believes and what that belief rests on, a keeper with a voice, a course, a colour that is never red, a signature in the track, a gate.
- **A course**: a named moment, one experiment the player can run on it, a clock that is a weight in motion, medal marks from play.
- **An item**: one effect that can be said in a few words, a price, a wear rate. Never immunity.
- **A boss**: anything. No rule.
- **A line**: a record in the story program.

### Order of engine work (Claude's recommendation)

1. The Director follows effort, with jump tricks leading. The display wording choices of section 9 go in the same build, since they are small. **Built in build 107 (12 Dec 2026), not yet played.**
2. The weight clock. **Built in build 110 (13 Dec 2026). Played: "working"; kept for now, with a watch on what it does to play.**
3. The story program, "more", and all words in one block.
4. A first music sketch in the new style, on the weight clock.
5. Only now on the Line.
6. Content.

## 13. Testing any proposal

A "no" to an earlier question outranks a "yes" to a later one.

1. Does the rider keep moving, and does the player still choose?
2. Can the thumbs do it with nothing to read?
3. Does the world answer the rider, and not a clock?
4. Is the reward what the player was told it would be?
5. If it is part of the story, does it agree with the idea? If it is a convention, is that on purpose?
6. Would it be missed? All killer, no filler.
7. Is it comfortable to look at?
8. Can it be compared against today's behaviour with a Tune switch?

## 14. Still Justin's to decide

1. The name and look of the player's count (section 9: A, B, C).
2. What is true only on the underside.
3. Whether the towns should be a tree of mistakes, and what the roots are.
4. Whether some town should hold the three-dimensions mistake.
5. Whether the powers' names and the belts are conventions too.
6. Whether NES Metroid and NES Contra still stand as music references beside the new one.
7. Which current lines are good.
8. His older notes on the theory, when found.

## 15. Works that tried something like this

From memory, as reference points:

- *Flatland* (Edwin Abbott, 1884): made readers imagine a different count of dimensions through people who cannot see past their own.
- *Einstein's Dreams* (Alan Lightman, 1992): short chapters, each a town where time behaves in one different way.
- *Braid* (2008): a game whose mechanics are its argument about time, with little text, placed apart from the action.
