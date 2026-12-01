# Module 01 — JSX is JavaScript

⏱ ~30 min · 🎯 After this you can explain what `<h1>Hi</h1>` *becomes* and why `{0 && <p/>}` prints a `0`.

## 1. The idea

Browsers don't understand JSX. Before your code runs, a compiler (Vite uses one
under the hood) rewrites every JSX tag into a **function call**:

```jsx
// what you write
const el = <h1 className="title">Hello, {name}</h1>;

// what actually runs (classic form, still valid and easier to read)
const el = React.createElement('h1', { className: 'title' }, 'Hello, ', name);
```

And `createElement` doesn't touch the page. It just returns a **plain object**
describing what you want:

```js
{ type: 'h1', props: { className: 'title', children: ['Hello, ', 'Ada'] }, key: null, ... }
```

This object is called a **React element**. React later reads these objects and
works out what DOM to create or change. So:

- JSX is an **expression**. You can store it in a variable, return it, put it in an array.
- `{ }` inside JSX holds any JavaScript **expression** (not statements like `if` or `for`).
- `className` instead of `class` because these are JS object keys, and `class` is a JS keyword.
- A component must return **one** root, because a function returns one value.
  `<>...</>` (a Fragment) groups siblings without adding a DOM node.
- `true`, `false`, `null` and `undefined` render nothing. **Numbers render**, including `0`.

## 2. Predict before you run

Write your guesses in `NOTES.md` first. Then test them: put the code in
`playground.jsx` (or a `console.log` in a test) and look.

1. What does `typeof <div />` evaluate to?
2. What does `<div>{['a', 'b', 'c']}</div>` render?
3. `const count = 0;` What does `<div>{count && <p>You have messages</p>}</div>` render?
4. What is `(<p>Hi</p>).props.children`?

## 3. Your task

### A. 🛠 Build: `greeting.js`: write an element **without JSX**

Implement `buildGreeting(name)` using `createElement` only (the file is `.js`, so JSX isn't even allowed).
It must return the element for:

```html
<h1 class="greeting">Hello, <strong>{name}</strong>!</h1>
```

- type `h1`, prop `className: "greeting"`
- children, in order: the text `"Hello, "`, a `strong` element containing `name`, and the text `"!"`

### B. 🛠 Build: `UserList.jsx`: render a list with JSX

`<UserList users={[{ id: 1, name: 'Ada', isAdmin: true }, ...]} />`

- Renders a `<ul>` with one `<li>` per user, showing the user's name.
- Admins get a `<span>` reading `admin` inside their `<li>`, after the name.
- Each `<li>` has a `key` (use the user's `id`).
- If the list is empty, render `<p>No users yet</p>` **instead of** the `<ul>`.
- Above the list (in both cases) render `<h2>Users (N)</h2>` where N is the count.
  Don't wrap the two in a `<div>`: use a Fragment.

## 4. Check your work

```bash
npm run check 01
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md) without looking anything up.

## Hints

<details><summary>Hint 1: createElement signature</summary>

`createElement(type, props, child1, child2, ...)`. Children can be strings or other elements.
Pass `null` for props if there are none.
</details>

<details><summary>Hint 2: lists</summary>

`users.map(user => <li key={user.id}>...</li>)` returns an array of elements, and React can render arrays.
</details>

<details><summary>Hint 3: either/or rendering</summary>

Use a ternary: `{users.length === 0 ? <p>...</p> : <ul>...</ul>}`.
</details>

## Go deeper

- [Writing markup with JSX](https://react.dev/learn/writing-markup-with-jsx)
- [JavaScript in JSX with curly braces](https://react.dev/learn/javascript-in-jsx-with-curly-braces)
- [`createElement` reference](https://react.dev/reference/react/createElement)
