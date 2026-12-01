# Module 03 — State with useState

⏱ ~40 min · 🎯 After this you can explain why a normal variable doesn't update the screen, what a "snapshot" is, and when you need `setX(x => ...)`.

## 1. The idea

Try this. It doesn't work:

```jsx
function Counter() {
  let count = 0;
  return <button onClick={() => { count = count + 1; }}>{count}</button>;
}
```

Two reasons, and both matter:

1. **Changing a local variable doesn't tell React anything.** React has no idea it should
   call `Counter` again, so the screen never changes.
2. **Even if React re-rendered, `count` would be 0 again**, because rendering means
   calling `Counter()` from scratch, and the first line sets `count = 0`.

`useState` fixes both:

```jsx
const [count, setCount] = useState(0);
```

- React stores the value **outside your function**, attached to this component's spot in the tree.
  On every call it hands you back the current value.
- `setCount(5)` does two things: it **queues** the new value and **schedules a re-render**.
  It does **not** change the `count` variable you already have.

### State is a snapshot

Inside one render, `count` is a **constant**. Every function created during that render
(like your click handler) sees that same value. So:

```jsx
// count is 0 in this render
setCount(count + 1); // queue: "set to 1"
setCount(count + 1); // queue: "set to 1"
setCount(count + 1); // queue: "set to 1"
// next render: count is 1, not 3
```

Pass a function instead and React feeds each one the **latest queued value**:

```jsx
setCount(c => c + 1); // 0 → 1
setCount(c => c + 1); // 1 → 2
setCount(c => c + 1); // 2 → 3
```

### React compares with `Object.is`

When you call `setX(next)`, React skips the re-render if `Object.is(prev, next)`.
If you **mutate** an object and pass the same object back, it's the same reference, so
React thinks nothing changed. Always create a **new** object or array:
`setUser({ ...user, first: 'Ada' })`.

## 2. Predict before you run

1. Clicking a button whose handler is `setCount(count + 1); console.log(count);` when `count` is 4. What is logged?
2. Handler: `setCount(count + 5); setCount(c => c + 1);` starting from 0. Result after one click?
3. `user.first = 'Ada'; setUser(user);` Does the screen update?

## 3. Your task

### A. 🛠 Build: `Counter.jsx`

- Shows `Count: N` in a `<p>`, starting at the `initial` prop (default `0`).
- Buttons: `+`, `-`, `Reset`. Reset goes back to `initial`.
- The count never goes below 0. At 0, the `-` button is **disabled**.

### B. 🐞 Debug: `TripleIncrement.jsx`

The starter already has a bug: clicking `+3` only adds 1.
**Fix `addOne`. Don't touch `handleClick`** (it must still call `addOne()` three times).

### C. 🐞 Debug: `NameEditor.jsx`

The starter keeps `{ first, last }` in one state object, but typing in the inputs
doesn't update the greeting. Find out why (log `Object.is(...)`), then fix it so
the `<p>` shows `Hello, <first> <last>` as you type.

## 4. Check your work

```bash
npm run check 03
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: disabling</summary>

`<button disabled={count === 0}>`. The guard in the handler is still a good idea too.
</details>

<details><summary>Hint 2: TripleIncrement</summary>

Read "State is a snapshot" again. There's a form of the setter that receives the previous value.
</details>

<details><summary>Hint 3: NameEditor</summary>

`{ ...name, first: e.target.value }` creates a new object with everything copied and one field replaced.
</details>

## Go deeper

- [State: a component's memory](https://react.dev/learn/state-a-components-memory)
- [State as a snapshot](https://react.dev/learn/state-as-a-snapshot)
- [Queueing a series of state updates](https://react.dev/learn/queueing-a-series-of-state-updates)
- [Updating objects in state](https://react.dev/learn/updating-objects-in-state)
