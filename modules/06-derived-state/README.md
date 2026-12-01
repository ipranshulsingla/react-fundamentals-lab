# Module 06 — Derived state & conditional rendering

⏱ ~30 min · 🎯 After this you can spot state that shouldn't exist, and explain why "store the id, not the object" prevents stale data.

## 1. The idea

Every render, your component function runs top to bottom. That means **any value
you can calculate from props and state, you can just calculate**, right there in
the function body:

```jsx
const visible = products.filter(p => p.name.includes(query)); // ✅ derived, always correct
```

A very common beginner (and AI) pattern is to store it in state instead and
"keep it in sync" with an effect:

```jsx
const [visible, setVisible] = useState(products);          // ❌
useEffect(() => { setVisible(products.filter(...)) }, [products, query]);
```

This is worse in every way:

- **Two renders instead of one.** The first renders with the *old* `visible` (wrong for a moment), then the effect fixes it.
- **More code, more bugs.** Forget a dependency and it silently goes stale.
- **Two sources of truth** that can disagree.

The rule: **state is the minimum data that can't be computed.** Before adding
`useState`, ask: "can I compute this from what I already have?"

If the calculation is genuinely slow, you can cache it with `useMemo` (module 13).
That's an optimization, not a different idea.

### Store the id, not the copy

If the user picks an item from a list, store `selectedId`, and derive the item:

```jsx
const selected = items.find(i => i.id === selectedId);
```

If you store a **copy of the object** instead, and the list later changes (renamed,
price updated), your copy is stale and the UI shows old data.

### Conditional rendering patterns

```jsx
if (items.length === 0) return <p>Nothing here</p>;  // early return
{isOpen ? <Panel /> : <Closed />}                    // either/or
{error && <p role="alert">{error}</p>}               // maybe (careful with 0!)
```

## 2. Predict before you run

1. A component has `firstName` and `lastName` in state. Should `fullName` be state? Why?
2. With the `useEffect` sync pattern above, how many times does the component render after typing one letter?

## 3. Your task

### A. 🛠 Build: `FilterableProductList.jsx`

`<FilterableProductList products={[{ id, name, price, inStock }]} />`

- A search input labelled `Search`. Shows only products whose name contains the text (case-insensitive).
- A checkbox labelled `In stock only`.
- Each visible product is an `<li>` showing `<name> — $<price>`.
- If nothing matches, show `<p>No products found</p>` instead of the list.
- Show `<p>Showing X of Y</p>`.
- **Rules (checked by the tests):** no `useEffect`, and at most **two** `useState` calls.

### B. 🐞 Debug: `ItemPicker.jsx`

`<ItemPicker items={[{ id, name }]} />` lets you click an item to see it in a details panel.
The starter stores a copy of the clicked item. When the parent renames that item,
the details panel keeps showing the old name. Fix it by storing the id.

## 4. Check your work

```bash
npm run check 06
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: case-insensitive match</summary>

`p.name.toLowerCase().includes(query.toLowerCase())`
</details>

<details><summary>Hint 2: what are your two pieces of state?</summary>

Only the things the *user* controls: the search text and the checkbox. Everything else is derived.
</details>

## Go deeper

- [Choosing the state structure](https://react.dev/learn/choosing-the-state-structure)
- [You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Conditional rendering](https://react.dev/learn/conditional-rendering)
