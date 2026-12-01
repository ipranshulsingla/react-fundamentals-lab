# Mentor guide

## Running it with a group

- Ask each learner to fork or clone the repo and work on their own branch.
- Suggested pace: one or two modules a day, with a 15-minute check-in.
- The check-in is the important part: **ask the "Explain it back" questions from
  the module's `NOTES.md` out loud.** Passing tests prove the code works; the
  conversation proves they understand it.

## What good answers sound like

You are listening for *mechanism*, not vocabulary. For example, for
"Why does `setCount(count + 1)` three times only add 1?":

- Weak: "Because state is async."
- Strong: "`count` is a constant for this render, say 0. Each call schedules
  'set it to 0 + 1'. React applies all three on the next render, and they all
  say 1. The updater form `c => c + 1` gets the latest queued value instead."

If the answer is weak, ask them to predict the result of a small variation,
then run it.

## Proving the tests are passable

The reference answers are encrypted in `solutions.vault` (AES-256-GCM, with the key
derived from a password using scrypt), so learners can't peek. Share the password with
mentors only, through a private channel. Never put it in the repo, an issue or a commit message.

Unlock them into `solutions/` (the folder is git-ignored, so it can't be committed by accident):

```bash
npm run solutions:unlock
```

Then run the whole test suite against the solutions instead of the learner's files:

```bash
npm run verify-solutions
```

It should be fully green. Run it after changing any test.

If you change or add a solution, encrypt the folder again and commit the new `solutions.vault`:

```bash
npm run solutions:lock
```

To change the password, unlock with the old one, then lock with the new one.
For scripts or CI, set the password in the `SOLUTIONS_PASSWORD` environment variable
instead of typing it.

## Adding a module

1. Create `modules/NN-name/` with `README.md`, `NOTES.md`, starter files,
   `*.test.jsx` and optionally `playground.jsx`.
2. Put the reference answer at `solutions/NN-name/` using the **same file names**, then run `npm run solutions:lock`.
3. Follow the README shape of the existing modules: The idea → Predict → Your
   task → Check → Explain it back → Hints → Go deeper.
4. Keep exercises under 45 minutes. One concept per module.
5. Starter files should fail the tests but render without crashing where
   possible, so the playground stays usable.
