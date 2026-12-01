# Module 16 — Portals & modals

⏱ ~40 min · 🎯 After this you can build an accessible modal, and explain why events from a portal bubble through the *React* tree, not the DOM tree.

## 1. The idea

A modal must sit **on top of everything**. If it's rendered deep inside a card with
`overflow: hidden` or a low `z-index`, CSS can clip or hide it. A **portal** lets a
component render its DOM **somewhere else** (usually `document.body`) while staying
in the same place in the **React** tree:

```jsx
import { createPortal } from 'react-dom';

function Modal({ children }) {
  return createPortal(<div className="overlay">{children}</div>, document.body);
}
```

### The surprising part: events and context follow the React tree

Even though the modal's DOM is a child of `<body>`, React treats it as a child of
the component that rendered it. So:

- It can read **context** from its React parents.
- A click inside it **bubbles to its React parents' `onClick` handlers**, even though
  in the DOM those parents aren't its ancestors.

That second one causes real bugs (you're about to fix one).

### What makes a modal accessible

- `role="dialog"`, `aria-modal="true"`, and a label (`aria-labelledby` pointing at its title).
- **Escape** closes it.
- When it opens, **focus moves into it**. When it closes, focus **returns** to whatever opened it.
  Keyboard and screen-reader users otherwise get lost.

> The native `<dialog>` element with `showModal()` handles much of this for you now.
> Building it once by hand teaches you what it's doing.

## 2. Predict before you run

```jsx
<div onClick={() => console.log('card clicked')}>
  <Modal><button>Inside modal</button></Modal>
</div>
```

The modal is portaled to `<body>`. You click "Inside modal". Is "card clicked" logged?

## 3. Your task

### A. 🛠 Build: `Modal.jsx`

`<Modal title="Delete file?" onClose={fn}>children</Modal>`. Rendered only while open (the parent decides).

- Portal into `document.body`.
- Structure: an overlay `<div data-testid="overlay">` containing `<div role="dialog" aria-modal="true" aria-labelledby=...>`
  with an `<h2>` title, the children, and a `Close` button.
- **Escape** key (listen on `document`) calls `onClose`. Clean up the listener.
- On open, focus the `Close` button. On unmount, give focus back to the element that was focused before it opened.

### B. 🐞 Debug: overlay clicks in `Modal.jsx`

`Modal.jsx` is used by `ConfirmDelete.jsx`. The designer wants: clicking the dark
overlay **outside** the dialog closes it. Someone added `onClick={onClose}` to the overlay
(it's already in the starter). Now clicking **anything inside** the dialog also closes it,
including typing in its input. Fix it in `Modal.jsx` so only clicks directly on the overlay close it.

## 4. Check your work

```bash
npm run check 16
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: label id</summary>

`useId()` gives you a unique id for `aria-labelledby` / the `<h2 id>`.
</details>

<details><summary>Hint 2: restoring focus</summary>

In an effect that runs once: `const previous = document.activeElement; closeRef.current.focus(); return () => previous?.focus();`
</details>

<details><summary>Hint 3: overlay clicks</summary>

`e.target` is what was actually clicked. `e.currentTarget` is the element whose handler is running.
</details>

## Go deeper

- [`createPortal`](https://react.dev/reference/react-dom/createPortal)
- [WAI-ARIA dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [`<dialog>` on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)
