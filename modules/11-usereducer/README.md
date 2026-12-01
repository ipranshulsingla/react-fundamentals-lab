# Module 11 — useReducer

⏱ ~40 min · 🎯 After this you can write a pure reducer, explain why it must not mutate, and know when a reducer beats several `useState`s.

## 1. The idea

When state updates get complicated (several related values, many ways to change
them), spreading `setX` calls across event handlers gets messy. A **reducer** moves
all the "how does state change?" logic into **one pure function**:

```js
function reducer(state, action) {
  switch (action.type) {
    case 'added':   return [...state, action.item];
    case 'removed': return state.filter(i => i.id !== action.id);
    default:        throw new Error('Unknown action: ' + action.type);
  }
}

const [items, dispatch] = useReducer(reducer, []);
dispatch({ type: 'added', item });   // event handlers just *describe* what happened
```

What React does with it is simple. Roughly:

```js
function useReducer(reducer, initialState) {
  const [state, setState] = useState(initialState);
  const dispatch = action => setState(prev => reducer(prev, action));
  return [state, dispatch];
}
```

So everything from module 03 still applies:

- The reducer must be **pure**: same `(state, action)` → same result, no side effects (no fetch, no `Math.random`, no `Date.now`).
- It must **return a new object** when something changed. If you mutate and return the same object, `Object.is` says "no change" and React skips the render.
- Pure functions are **easy to test without React**. You'll do exactly that.

Benefits: all transitions are in one readable place, handlers get tiny, and you can
log every action to see how state evolved.

## 2. Predict before you run

```js
const state = { items: [] };
const next = reducer(state, { type: 'added', item: x });
```

If the reducer did `state.items.push(x); return state;`, what is `next === state`? What does React do?

## 3. Your task

### A. 🛠 Build: `cartReducer.js`

State shape: `{ items: [{ id, name, price, quantity }] }`. Implement `cartReducer(state, action)`:

| action | effect |
| --- | --- |
| `{ type: 'item_added', product: { id, name, price } }` | add with `quantity: 1`, or `+1` if already in the cart |
| `{ type: 'item_removed', id }` | remove it |
| `{ type: 'quantity_changed', id, quantity }` | set quantity; `0` or less removes the item |
| `{ type: 'cart_cleared' }` | empty the cart |
| anything else | `throw new Error('Unknown action: <type>')` |

Never mutate `state` or anything inside it. Also export `getTotal(state)` → sum of `price × quantity`.

### B. 🛠 Build: `ShoppingCart.jsx`

`<ShoppingCart products={[...]} />` uses `useReducer(cartReducer, { items: [] })`.

- For each product, an `Add <name>` button.
- Each cart line is an `<li>`: `<name> × <quantity>` plus `+`, `-` and `Remove` buttons (accessible names `Increase <name>`, `Decrease <name>`, `Remove <name>`; use `aria-label`).
- `<p>Total: $<total></p>` using `getTotal`, formatted with 2 decimals.
- A `Clear cart` button.

### C. 🐞 Debug: `notesReducer.js`

`NotesBoard.jsx` uses `notesReducer`. Adding notes "doesn't work" and pinning
sometimes changes the wrong thing. There are **two bugs in the reducer**. The
component is fine. Find and fix them.

## 4. Check your work

```bash
npm run check 11
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: updating one item in an array</summary>

`items.map(i => i.id === id ? { ...i, quantity } : i)`
</details>

<details><summary>Hint 2: debugging a reducer</summary>

Call it directly in a test or the console: `const s1 = notesReducer(s0, action); console.log(s1 === s0, s0)`.
</details>

## Go deeper

- [Extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)
- [`useReducer` reference](https://react.dev/reference/react/useReducer)
