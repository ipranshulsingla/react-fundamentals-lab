# How to learn with this lab

## Why no AI?

You will use AI every day at work. That's fine. But AI writes code you then have
to **read, review, debug and own**. If you never built the mental model of how
React works, you can't tell when AI's code is subtly wrong. And with React, it
very often is: stale state, missing effect cleanup, wrong keys, races in data
fetching, needless re-renders. Every one of those is a module here.

Doing it by hand for a few hours is the cheapest way to build that model.
Watching an AI do it doesn't build it, for the same reason watching someone lift
weights doesn't make you stronger.

## The rules (honor code)

1. **No AI writing or explaining code for you** in this repo: no Copilot, Cursor
   Tab, ChatGPT, Claude or similar. The `.vscode/settings.json` in this repo
   switches off inline AI completions in VS Code. If you use another editor,
   turn them off yourself.
2. **Do use the official docs:** [react.dev](https://react.dev) and
   [MDN](https://developer.mozilla.org). Reading docs is a skill too.
3. **Don't edit the `.test.jsx` files.** They are the spec. If a test seems
   wrong, read it again slowly; it is usually telling you something.
4. **There are no answers to peek at.** The reference solutions are encrypted in
   `solutions.vault`, and only mentors have the password. If you're still stuck
   after three honest attempts, ask your mentor to walk you through the solution.
   Then close it and **type your own version from memory**.
5. **Predict before you run.** Every README has a "Predict" section. Write your
   guess in `NOTES.md` *before* checking. Being wrong is where the learning is.
6. **Explain it back.** A module is finished when the tests pass *and* you can
   answer its "Explain it back" questions without looking anything up.

## How to read a failing test

```
 FAIL  modules/03-state-with-usestate/Counter.test.jsx > Counter > does not go below zero
 Error: expect(element).toHaveTextContent()
 Expected element to have text content:  Count: 0
 Received:                               Count: -1
```

- The line with `>` tells you **which requirement** failed.
- `Expected` vs `Received` tells you **what your code did instead**.
- Open the test file and find that test by name. It shows exactly what the user
  clicked or typed.

## Build exercises vs. debug exercises

**🛠 Build:** start from the spec in the README, not from the tests. Sketch the state
you need and the JSX on paper first. Then write code, then run the tests.

**🐞 Debug:** don't start editing. First **reproduce** the bug (run the test or open the
playground), then **explain the cause in one sentence**, *then* fix it. Module 19 has the
full debugging method. A fix you can't explain is a guess that happened to work.

## When you're stuck

1. Re-read the module README's "The idea" section.
2. Add `console.log` in your component and run `npm run check NN` again. The
   logs show up in the terminal. Try logging *every time the component renders*.
3. Open `npm run dev` and click around in the playground.
4. Open the **Hints** section at the bottom of the README. One hint at a time.
5. Ask a human: a mentor or a teammate. Explaining your problem out loud often
   solves it.
6. After three honest attempts: ask a mentor to go through the solution with you, then write it yourself.

## Pace

One module a day is a great pace. Two is fine. Five in a row means you're
probably skipping the "explain it back" step.
