# Shape Rider build 100: one build number, and the endgame written down

Status: built 10 Dec 2026. No gameplay changes. **Not yet played by Justin.**

## What changed

- **The game's build number was stuck at 88.** `const BUILD` in `index.html` was last bumped in build 88, while the README and the Tune label said 99. Two effects:
  - Bug reports copied from the game said "build 88" for builds 89 to 99.
  - Saved Sounds-editor edits are meant to clear when a new build loads (so every build starts from defaults). That check compares against `BUILD`, so any sound edits made since build 88 survived every build after it. Loading build 100 clears them once.
- **One number in the page.** `const BUILD` is now the only build number in `index.html`. The Tune label reads it instead of having its own typed-in copy.
- **New `tests/build1.js`**, first on the quick-check list. It fails if the README heading and `BUILD` disagree, if a typed-in "build NN" label creeps back into the page, or if `docs/builds/` has no note for the build. A bump now means changing `BUILD` and the README heading, and writing the note; the test will not pass until all three agree.
- **Endgame written into `docs/world-concept.md`** (Justin): gold on every course wins the game; once a course has gold there is no reason to return to it or its town, so both leave the game. Fewer towns near the end is intended, not a dead end. Other late-game features may come later.

## Why

Justin: the build number "keeps coming up", should it stay up to date automatically. A single HTML file has no build step to stamp a number in, so it cannot be fully automatic; one number plus a test that catches drift is the closest.

## What to watch when playing

- The Tune label should say "build 100".
- If you had edited any sounds, they will be back to defaults. That is intended.

## Tests

See the commit message for the quick-check results.

## Play-test status

Justin played build 99 lightly (everything as expected) and confirmed the Reset progress button (build 95) works. Still not thoroughly played: builds 91, 93, 94, 96, 97, 98, 99. The most useful next play-test is build 94's town prices and coin feel.
