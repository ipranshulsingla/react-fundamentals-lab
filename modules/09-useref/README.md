# Module 09 — useRef

⏱ ~30 min · 🎯 After this you can explain the difference between a ref and state, and use refs for DOM access and for "latest value" problems.

## 1. The idea

`useRef(initial)` gives you a plain object `{ current: initial }` that React keeps
**the same object across every render** of this component.

| | `useState` | `useRef` |
| --- | --- | --- |
| Survives re-renders? | yes | yes |
| Changing it re-renders? | **yes** (`setX`) | **no** (`ref.current = x`) |
| Read during render? | yes | avoid it: it isn't part of the "snapshot" |
| Typical use | what's on screen | DOM nodes, timer ids, "latest value" for callbacks |

Under the hood you can think of `useRef` as:

```js
function useRef(initial) {
  const [ref] = useState({ current: initial }); // same object forever, never "set"
  return ref;
}
```

### Use 1: reaching a DOM node

```jsx
const inputRef = useRef(null);
<input ref={inputRef} />
// after React creates the <input>, it sets inputRef.current = that DOM node
inputRef.current.focus();
```

React fills in `ref.current` during commit (after render), so use it in event
handlers or effects, not in the render body.

### Use 2: escaping the snapshot

From module 03, a handler sees state *from the render it was created in*. If a
`setTimeout` fires 3 seconds later, it still sees the old values. A ref is one
shared box, so whatever you put in `.current` most recently is what you read later.

## 2. Predict before you run

```jsx
const renders = useRef(0);
renders.current += 1;
return <p>Rendered {renders.current} times</p>;
```

1. Click a button that does `renders.current += 10` (and nothing else). Does the number on screen change?
2. Then something else causes a re-render. What number shows now?

## 3. Your task

### A. 🛠 Build: `SearchBox.jsx`

- An input labelled `Search` and a button `Focus search`. Clicking the button focuses the input.
- Pressing `/` anywhere on the page (when you're *not* already typing in an input)
  also focuses the input. Listen on `window` for `keydown` in an effect, and clean up.

### B. 🐞 Debug: `DelayedSend.jsx`

`<DelayedSend onSend={fn} />` has a message input and a `Send in 3s` button.
The intent: 3 seconds after clicking, send **whatever is in the box at that moment**
(the user may keep typing during the delay). The starter sends the text from the
moment of the click instead. Fix it with a ref. Keep the input controlled.

## 4. Check your work

```bash
npm run check 09
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: "not already typing"</summary>

In the keydown handler, `e.target.tagName` tells you what has focus. Ignore `INPUT` and `TEXTAREA`.
Call `e.preventDefault()` so the `/` isn't typed into the box.
</details>

<details><summary>Hint 2: DelayedSend</summary>

Keep `latestText = useRef('')`. In `onChange`, update both the state and `latestText.current`.
Read `latestText.current` inside the timeout.
</details>

## Go deeper

- [Referencing values with refs](https://react.dev/learn/referencing-values-with-refs)
- [Manipulating the DOM with refs](https://react.dev/learn/manipulating-the-dom-with-refs)
