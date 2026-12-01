# Module 13 — Rendering & memoization

⏱ ~45 min · 🎯 After this you can say exactly *when* a component re-renders, and fix needless re-renders two ways: by restructuring, and with `memo` / `useMemo` / `useCallback`.

## 1. The idea

### When does a component re-render?

Only three reasons:

1. Its **own state** changed.
2. A **context** it reads changed.
3. Its **parent re-rendered**. ← the one people forget

The third one is the default: when a parent renders, React renders **all of its
children**, whether their props changed or not. Usually that's fine. Rendering is just
calling functions, and React only touches the DOM where the output differs.
It becomes a problem when a child is slow, or renders a big tree.

> "Re-render" ≠ "DOM update". A re-render is React calling your function. If the result
> is the same, the DOM isn't touched.

### Fix 1: restructure (try this first)

If state changes often but only a small part of the UI uses it, **move the state
down** into a small component, so the expensive sibling isn't inside the part that
re-renders. Or pass the expensive part in as `children`: elements created by the
grandparent don't get re-created when the middle component re-renders.

### Fix 2: memoize

`memo(Component)` makes React skip re-rendering a child if **every prop is `Object.is`-equal**
to last time. But objects, arrays and functions created during render are **new every render**:

```jsx
<List items={items.filter(...)} onSelect={() => ...} />  // new array + new function each time → memo is useless
```

So you also stabilize them:

```jsx
const visible = useMemo(() => items.filter(...), [items, query]);   // same array until inputs change
const handleSelect = useCallback(id => setSelected(id), []);        // same function forever
```

`useCallback(fn, deps)` is just `useMemo(() => fn, deps)`.

> **2025+ note:** the **React Compiler** can add this memoization automatically at build time.
> You still need to understand it: to know why the compiler skips some components,
> to read older code, and to review AI-written code that sprinkles `useMemo` everywhere for no reason.
> Memoization costs memory and comparisons. Add it when something is actually slow.

## 2. Predict before you run

```jsx
function Parent() {
  const [n, setN] = useState(0);
  return <><button onClick={() => setN(n + 1)}>{n}</button><Child /></>;
}
```

1. `Child` takes no props. Does it re-render when you click?
2. Same, but `const Child = memo(function Child() {...})`?
3. Same `memo` Child, but rendered as `<Child style={{ color: 'red' }} />`?

## 3. Your task

Both `SlowList.jsx` and `ExpensiveTree.jsx` count their own renders in
`renderLog`. Don't remove that line: the tests read it.

### A. 🐞 Debug: `Dashboard.jsx`

`<Dashboard items={[...]} />` has a click counter, a filter box, and a `SlowList`.
Clicking the counter re-renders `SlowList` every time, even though its data didn't change.

Make clicking the counter **not** re-render `SlowList`, while filtering and selecting still work.
You'll need `memo`, `useMemo` and `useCallback`. (Edit `SlowList.jsx` too if needed.)

### B. 🐞 Debug (no memo allowed): `ColorPanel.jsx`

Typing in the color input re-renders `ExpensiveTree` on every keystroke. Fix it by
**moving state down**, without `memo`, `useMemo` or `useCallback`.
The color must still apply to the preview box.

## 4. Check your work

```bash
npm run check 13
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: Dashboard</summary>

Three things are new on every Dashboard render: the component isn't memoized, the filtered
array is created with `.filter`, and `onSelect` is an inline function. Fix all three.
</details>

<details><summary>Hint 2: ColorPanel</summary>

Which elements actually need `color`? Put those, and the `useState`, into a new `ColorPicker` component.
`ColorPanel` then just renders `<ColorPicker />` and `<ExpensiveTree />` side by side.
</details>

## Go deeper

- [Render and commit](https://react.dev/learn/render-and-commit)
- [`memo`](https://react.dev/reference/react/memo), [`useMemo`](https://react.dev/reference/react/useMemo), [`useCallback`](https://react.dev/reference/react/useCallback)
- [React Compiler](https://react.dev/learn/react-compiler)
