# Module 12 — Custom hooks

⏱ ~40 min · 🎯 After this you can extract reusable logic into a hook, and explain why two components using the same hook **don't** share state.

## 1. The idea

A custom hook is **a function whose name starts with `use` and that calls other hooks**.
That's it. No registration, no magic:

```jsx
function useOnlineStatus() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  return online;
}
```

When `StatusBar` calls `useOnlineStatus()`, it's exactly as if those `useState` and
`useEffect` lines were written **inside `StatusBar`**. So:

- **Hooks share logic, not state.** Two components calling `useCounter()` get two separate counters.
- The `use` prefix tells React's lint rules (and humans) "this calls hooks, so the Rules of Hooks apply".

### The Rules of Hooks, and why they exist

React stores each component's hook data in a **list, in call order**: the first
`useState` is slot 0, the next hook slot 1, etc. It has no other way to know which
`useState` is which. So:

1. Only call hooks **at the top level** of a component or custom hook. Never inside `if`, loops, or after an early `return`.
2. Only call hooks from **components or other hooks**, not regular functions.

If a hook is skipped on one render, every hook after it reads the wrong slot.
(You'll build this list yourself in module 14.)

## 2. Predict before you run

Two `<Counter />` components both call `useCounter()`. You click the first one's `+`.
What does the second one show?

## 3. Your task

### A. 🛠 Build: `useLocalStorage.js`

`const [value, setValue] = useLocalStorage(key, initialValue)`

- Works like `useState`, but the value is saved to `localStorage` under `key` as JSON.
- On first render, use the saved value if there is one, otherwise `initialValue`.
- `setValue` accepts a value **or** an updater function, like `setState`.
- If the stored text isn't valid JSON, fall back to `initialValue` (don't crash).

### B. 🛠 Build: `useDebounce.js`

`const debounced = useDebounce(value, delayMs)`

- Returns `value`, but only after it has stopped changing for `delayMs`.
- Each change restarts the timer. Clean up the pending timer on change and unmount.

### C. 🐞 Debug: `useCounter.js`

`TwoCounters.jsx` renders two counters. Clicking one changes both (and the number
sometimes lags a click behind). The bug is in the hook. Fix it.

## 4. Check your work

```bash
npm run check 12
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: lazy initial state</summary>

`useState(() => { ...read localStorage... })` runs the function only on the first render,
instead of reading storage on every render.
</details>

<details><summary>Hint 2: updater support</summary>

`const next = typeof newValue === 'function' ? newValue(prev) : newValue;`. Do it inside `setStored(prev => ...)`
so it's always based on the latest value. Then save it in an effect that depends on `[key, value]`.
</details>

<details><summary>Hint 3: useDebounce</summary>

State for the debounced value. An effect on `[value, delayMs]` sets a timeout and returns `clearTimeout`.
</details>

## Go deeper

- [Reusing logic with custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
