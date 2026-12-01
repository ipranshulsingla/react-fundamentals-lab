# Module 20 — 🐞 Debug lab: the Recipe Box app

⏱ ~60 min · 🎯 The final exam. A small, realistic app spread over several files, with **five bugs** from five different modules. You get the bug reports. You find the causes.

This is what most of your job will look like once AI writes the first draft:
code that *almost* works, written by someone else, and a list of things users say are wrong.

## The app

```
RecipeApp.jsx        owns the recipes state; search, sort, favorites count, "Clear favorites"
├── SearchBar.jsx    text input that tells the app what to search for (debounced)
└── RecipeList.jsx   sorts + filters, renders a RecipeCard per recipe
    └── RecipeCard.jsx   title, ★ favorite toggle, Delete button
```

Run it: `npm run dev` → **20-debug-lab-recipe-app**. Keep the browser console open.

## The bug reports (from users and teammates)

| # | Report |
| --- | --- |
| 🐞 1 | "When I open Recipe Box the list is empty. The console has a red warning about updating a component while rendering a different one." |
| 🐞 2 | "The *Favorites: N* counter is stuck at whatever it was when the page loaded. Starring things doesn't change it." |
| 🐞 3 | "I clicked *Clear favorites* and the stars are still lit up on the cards. The data says they're not favorites though." |
| 🐞 4 | "If I tick *Sort A–Z* and untick it again, the original order never comes back." |
| 🐞 5 | "Analytics shows a search event for every single letter typed: 'p', 'pa', 'pas', 'past', 'pasta'. It's meant to fire once, after the user stops typing." |

Bug 1 hides the others: fix it first.

## Rules

- **Fix causes, not symptoms.** Each fix is small (1–5 lines). If you're rewriting a whole file, stop and rethink.
- Don't change how components are wired together (their props) unless the fix requires it.
- Use the debugging method from module 19: reproduce → read the error → log → hypothesis → fix → explain.
- For each bug, name the module that taught the concept behind it.

## Check your work

```bash
npm run check 20
```

The tests are grouped by bug number, so you can see which ones you've fixed.

## Explain it back

NOTES.md has a table to fill in: cause, fix, which module's concept, and how you'd catch it in a code review.

## Hints (only after a real attempt)

<details><summary>Bug 1</summary>Look at every `onClick=` in the component files. Is each one a function, or a function *call*? (Module 04.)</details>
<details><summary>Bug 2</summary>Is the count something you need to store? (Module 06.) And when does that effect run? (Module 07.)</details>
<details><summary>Bug 3</summary>A component copied a prop into its own state on the first render. What happens to that copy when the prop changes later? (Module 06.)</details>
<details><summary>Bug 4</summary>`Array.prototype.sort` sorts *in place*. Whose array is being sorted? (Modules 03 and 05.)</details>
<details><summary>Bug 5</summary>Each keystroke starts a timer. What stops the previous one? (Modules 07 and 12.)</details>
