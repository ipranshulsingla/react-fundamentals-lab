# Module 07 — useEffect

⏱ ~45 min · 🎯 After this you can explain *when* an effect runs, what the dependency array really means, and why cleanup exists.

## 1. The idea

Rendering must be **pure**: given the same props and state, return the same JSX,
and don't change anything outside. But apps need to touch the outside world:
the document title, timers, browser events, network, a chat connection. That's
what effects are for.

```jsx
useEffect(() => {
  // runs AFTER React has updated the DOM and the browser can paint
  return () => {
    // cleanup: runs before the effect runs again, and when the component goes away
  };
}, [deps]);
```

Think of an effect as **"keep this outside thing in sync with these values"**, not
"run this code on mount".

### The dependency array

After each render, React compares every dependency with its value from the last
render (`Object.is`). If any changed, it runs **cleanup from last time**, then the
**new effect**.

| You write | Effect runs |
| --- | --- |
| `useEffect(fn)` | after **every** render |
| `useEffect(fn, [])` | after the first render only (and cleanup when removed) |
| `useEffect(fn, [a, b])` | after the first render, and whenever `a` or `b` changed |

Dependencies are **not a choice** you make to control timing. Every reactive value
(props, state, things computed from them) that the effect reads **must** be listed.
If you leave one out, the effect keeps seeing the value from the render it was
created in (a **stale closure**).

### Why cleanup matters

Start an interval in an effect and never clear it: when the component is removed
the interval keeps running, calling `setState` on something that's gone. Start
one on every render: you get many intervals running at once. **Every subscription
you start, you stop in the cleanup.**

> In development with `<StrictMode>`, React runs every effect **twice** on mount
> (effect → cleanup → effect) on purpose, to expose missing cleanups.
> If that breaks your component, your cleanup is wrong.

## 2. Predict before you run

Given:

```jsx
function Demo() {
  const [n, setN] = useState(0);
  console.log('render', n);
  useEffect(() => { console.log('effect', n); return () => console.log('cleanup', n); }, [n]);
  return <button onClick={() => setN(n + 1)}>+</button>;
}
```

Write the full log order for: first render, then one click.

## 3. Your task

### A. 🛠 Build: `ClickTitle.jsx`

- A button `Click me`. Keep `document.title` in sync: `Clicked N times` (start: `Clicked 0 times`).
- When the component is removed, set the title back to whatever it was before the component appeared.

### B. 🛠 Build: `Stopwatch.jsx`

- Shows elapsed time as `<p>0.0s</p>` (tenths of a second).
- `Start` starts counting (use `setInterval` every 100 ms inside an effect). While running, the button says `Stop`.
- `Stop` pauses. `Reset` stops and goes back to `0.0s`.
- No interval is left running after stopping or after the component is removed.

### C. 🛠 Build: `WindowWidth.jsx`

- Shows `Width: <window.innerWidth>px` and updates when the window is resized.
- Removes its `resize` listener when the component is removed.

## 4. Check your work

```bash
npm run check 07
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: Stopwatch structure</summary>

State: `tenths` and `isRunning`. Effect depends on `isRunning`: if running, start an interval
that does `setTenths(t => t + 1)` and return a cleanup that clears it.
Why the updater form? What would `tenths` be inside the interval callback otherwise?
</details>

<details><summary>Hint 2: ClickTitle restore</summary>

Read the original title in an effect that runs once, and restore it in that effect's cleanup.
</details>

<details><summary>Hint 3: removing a listener</summary>

`removeEventListener` only works with the **same function** you added. Define the handler inside the effect.
</details>

## Go deeper

- [Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [Lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects)
- [You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect)
