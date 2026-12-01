# Module 05 — Lists & keys

⏱ ~40 min · 🎯 After this you can explain what React does with `key`, and show the bug that `key={index}` causes.

## 1. The idea

### Reconciliation in one paragraph

After every render, React has a **new tree of elements** and the **old one**. It
compares them (this is called *reconciliation*) and only touches the DOM where
something changed. For a single child that's easy: same position, same type →
update it in place. For a **list**, position isn't enough. If you insert an item at
the top, *every* position shifts. How does React know which old `<li>` is which new `<li>`?

### Keys are identity

`key` tells React **"this element is the same thing as the one with this key last time"**.

- Same key in old and new list → React **keeps that component and its DOM node** (and its state!) and updates it.
- Key disappeared → React **destroys** it.
- New key → React **creates** it from scratch.

So a key must be **stable** (same item → same key every render) and **unique among siblings**.
An item's database `id` is perfect.

### Why `key={index}` bites

Index is a *position*, not an *identity*. Reverse `[Milk, Eggs]` and the index keys
are still `0, 1`. React thinks "item 0 is still item 0, it just has a new label",
so it keeps item 0's DOM node, **including whatever the user typed into its `<input>`**,
and just swaps the text next to it. The typed note now sits next to the wrong item.

`key={Math.random()}` is worse: every render every key is new, so React throws away
and rebuilds every row on each render. Inputs lose their text and focus.

Keys aren't passed to your component as a prop. They're for React only.

### Updating arrays immutably

From module 03: never mutate state. For arrays:

| Want to | Use | Not |
| --- | --- | --- |
| add | `[...items, newItem]` | `push` |
| remove | `items.filter(i => i.id !== id)` | `splice` |
| change one | `items.map(i => i.id === id ? { ...i, done: !i.done } : i)` | `items[3].done = true` |
| reorder | `[...items].reverse()` | `items.reverse()` (mutates!) |

## 2. Predict before you run

Open `npm run dev`, pick this module, type a note next to **Milk** in the
reorderable list, then press **Reverse**. Before you press it, write down where
you think your note will end up.

## 3. Your task

### A. 🐞 Debug: `ReorderableList.jsx`

The starter works, but typed notes get attached to the wrong item after **Reverse**.
Fix it. (It's a one-word fix once you understand it. Make sure you understand it.)

### B. 🛠 Build: `TodoList.jsx`

- A form with a text input (labelled `New todo`) and an `Add` button.
  Submitting adds a todo with the trimmed text and clears the input. Blank text is ignored.
- Each todo is an `<li>` with:
  - a checkbox (labelled with the todo's text) that toggles `done`; a done `<li>` gets `className="done"`
  - a `Delete` button that removes it
- Below the list: `<p>N items left</p>` counting todos that are not done (`1 item left` for exactly one).
- Every todo needs a **stable id** for its key. `crypto.randomUUID()` works.
- Never mutate the array or a todo object.

## 4. Check your work

```bash
npm run check 05
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: ReorderableList</summary>

Each item already has something unique and stable on it.
</details>

<details><summary>Hint 2: per-item buttons</summary>

Inside `map`, create the handler with the item's id: `onClick={() => remove(todo.id)}`.
</details>

<details><summary>Hint 3: checkbox labels</summary>

`<label><input type="checkbox" checked={todo.done} onChange={...} /> {todo.text}</label>`
</details>

## Go deeper

- [Rendering lists](https://react.dev/learn/rendering-lists)
- [Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state)
- [Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
