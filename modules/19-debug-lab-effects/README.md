# Module 19 — 🐞 Debug lab: effects & render loops

⏱ ~45 min · 🎯 After this you can diagnose the four effect bugs that show up most in real code reviews (and in AI-generated code).

This module is **all debugging**. Nothing to build from scratch. Each file is a small
component that "works on my machine" but has one bug. You get the bug report a teammate
would file, not the cause. Finding the cause is the exercise.

## How to debug (use this every time)

1. **Reproduce it.** Run the failing test, or open `npm run dev` → this module. See the bug yourself.
2. **Read the error literally.** React's messages are good. "Too many re-renders" means exactly that.
3. **Make it visible.** `console.log('render', props)` at the top of the component.
   `console.log('effect', deps)` inside the effect and `console.log('cleanup')` in its cleanup.
   Count how many times each runs.
4. **Form one hypothesis** ("the effect runs every render because `options` is new each time"),
   then **check it** before changing code.
5. **Fix the cause, not the symptom.** Silencing a lint warning or adding `if (count > 100) return` isn't a fix.
6. **Explain the fix in one sentence** in NOTES.md. If you can't, you got lucky, not right.

## The bug reports

### 🐞 Bug 1: `Greeting.jsx`

> "The greeting page crashes with *Too many re-renders. React limits the number of renders
> to prevent an infinite loop*. It's just supposed to show the name in capitals."

### 🐞 Bug 2: `SearchResults.jsx`

> "Our search API bill went through the roof. The network tab shows the search endpoint
> being called non-stop while the results page is open, even when nobody types."

### 🐞 Bug 3: `Ticker.jsx`

> "The 'seconds on this page' counter goes from 0 to 1 and then freezes at 1."

### 🐞 Bug 4: `ChatRoom.jsx`

> "When I switch from #general to #random, I still get messages from #general. Reloading the page fixes it."

## Rules

- Keep each component's public behaviour (props and output). Fix the bug, don't rewrite the feature.
- Don't disable the `react-hooks/exhaustive-deps` lint rule to make a problem go away. That rule is usually pointing *at* the bug.

## Check your work

```bash
npm run check 19
```

## Explain it back

For each bug, NOTES.md asks for: the cause, how you found it, the fix, and how to spot it in a code review.

## Hints (one per bug)

<details><summary>Bug 1</summary>Calling a state setter **during render** schedules another render, which calls it again... Is this even state? (Module 06.)</details>

<details><summary>Bug 2</summary>Dependencies are compared with `Object.is`. Is `{ query, limit: 10 }` the same object on the next render?</details>

<details><summary>Bug 3</summary>With `[]`, the interval callback is created once, during the first render. What is `seconds` in that render, forever? (Module 03 snapshot, module 07 stale closure.)</details>

<details><summary>Bug 4</summary>The effect reads `roomId`. When does an effect with `[]` re-run?</details>

## Go deeper

- [Removing effect dependencies](https://react.dev/learn/removing-effect-dependencies)
- [Lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects)
