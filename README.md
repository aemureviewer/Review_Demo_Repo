# Review Demo

A small project for trying AEMU. Nothing here matters, so start, stop, change and merge anything you like.

## What is in it

- `src/` holds two small pieces of code: a greeting and two unit conversions.
- `test/` holds their tests.
- `site/` is a one-page website. `scripts/build.js` copies it into `dist/` and stamps it with a label.

It needs nothing installed beyond Node.js. To try it on a computer: `npm test`, then `npm run build`.

## Actions to try in AEMU

Pick this repository in AEMU, choose an action in the **Action** list, and press **Start**. All of them run on Linux and finish in under a minute unless noted.

| Action | What it shows |
|---|---|
| **Build the demo site** | Runs the tests, builds the site and saves it as a build named `demo-site`. Download it from the run and open `index.html`. It also runs by itself on every push to `main` and on pull requests. |
| **Options demo** | Has three options to fill in before starting: a name, a tick box and a choice. It greets you and saves the greeting as a build. |
| **Slow demo** | Counts down for 30, 90 or 180 seconds. Use it to watch a run in progress, open its Console, and try **Cancel run**. |
| **Failing demo** | Fails on purpose, so you can see a failed run, read why in the Console, and try **Run failed jobs again**. Untick **Make it fail** to see it pass. |
| **Two versions** | Runs the tests on two versions of Node.js side by side, then a third job that waits for both. |
| **AEMU session** | AEMU's own action. Pick a platform (an iPhone simulator, an Android emulator, Windows, macOS or Linux) and press Start to get a machine with a live screen. |

## Branches to try

- `feature/night-theme` changes the page's colours. It merges into `main` cleanly.
- `feature/kilometres` adds a conversion and its test. It merges into `main` cleanly.
- `conflict/greeting` changes the same line of the greeting that `main` also changed, so merging it into `main` reports a conflict. AEMU undoes the attempt and leaves the repository as it was.

Pushing to `main`, or merging into it, starts **Build the demo site** on its own.
