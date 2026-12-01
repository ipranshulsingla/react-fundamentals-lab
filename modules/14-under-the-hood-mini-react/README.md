# Module 14 — Under the hood: build a mini React

⏱ ~60 min · 🎯 After this you will have written `createElement`, `render`, and `useState` yourself, and everything in modules 01–13 will click into place.

## 1. The idea

Real React is huge (scheduling, concurrent rendering, reconciliation, many renderers).
But the **core idea fits in about 60 lines**, and writing it removes all the magic:

```
JSX ──compile──► createElement() ──► element objects ──render()──► real DOM nodes
                                                    ▲
                    useState() stores values in a ──┘ per-component list of "slots",
                    and setState() calls render() again
```

You'll build three parts in `miniReact.js`. No React import allowed: this is *your* React.

### Part 1: `createElement(type, props, ...children)`

Returns `{ type, props: { ...props, children: [...] } }`.

- Text and numbers become **text elements**: `{ type: 'TEXT_ELEMENT', props: { nodeValue: 'hi', children: [] } }`.
  (Wrapping them means `render` can treat every child the same way.)
- `null`, `undefined`, `true` and `false` children are **dropped** (that's why `{cond && <X/>}` works).
- Nested arrays of children (from `.map`) are **flattened**.
- `props` may be `null`.

### Part 2: `render(element, container)`

Turns an element into real DOM and appends it to `container`.

- `TEXT_ELEMENT` → `document.createTextNode(nodeValue)`.
- string `type` → `document.createElement(type)`, then for each prop except `children`:
  - names starting with `on` (`onClick`) → `addEventListener('click', handler)`
  - everything else → set it as a property: `dom[name] = value` (that's why `className`, not `class`!)
  - then `render` each child into this new node.
- **function** `type` → it's a component: **call it** with `props`, and render what it returns.
  (This is literally what "React calls your component" means.)

### Part 3: hooks: `useState` and `mount`

`mount(Component, container)` renders `createElement(Component, null)` into `container`.
Hooks need to know *which component* and *which call* they are:

- Keep a module-level array `hooks` and a `hookIndex`.
- Every render, reset `hookIndex = 0`. Each `useState` call takes slot `hooks[hookIndex]`, then does `hookIndex++`.
  - First time: the slot is empty, so store `initialValue` there.
  - `setState(next)` stores the new value in **that slot** (accept an updater function too), then **re-renders**:
    clear `container` and render again from the top.

Now you can see *why* the Rules of Hooks exist: if one `useState` call were skipped
inside an `if`, every later call would read the wrong slot.

(Real React keeps a separate list per component instance and only updates what changed.
Ours keeps one list for the whole app and re-renders everything. That's enough to learn from.)

## 2. Predict before you run

1. In Part 2, why do we set `dom.className = 'x'` and not `dom.class = 'x'`?
2. In Part 3, what goes wrong if you forget to reset `hookIndex` to 0 before each render?

## 3. Your task

🛠 Build all three parts in `miniReact.js`. The tests are in three groups, so you can go part by part:

```bash
npm run check 14
```

Then open `npm run dev` and look at this module's playground: it's a counter app running on **your** React.

## 4. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: flattening and dropping children</summary>

`children.flat(Infinity).filter(c => c !== null && c !== undefined && c !== false && c !== true)`, then map
strings/numbers to text elements.
</details>

<details><summary>Hint 2: event names</summary>

`name.slice(2).toLowerCase()` turns `onClick` into `click`.
</details>

<details><summary>Hint 3: the useState closure</summary>

Capture the slot number in a constant: `const i = hookIndex; hookIndex++;`, and use `hooks[i]` inside `setState`.
Why can't `setState` just use `hookIndex`?
</details>

## Go deeper

- Rodrigo Pombo, [Build your own React](https://pomb.us/build-your-own-react/): the same idea, extended with fibers and reconciliation.
- [Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state) (now you know where state "lives")
