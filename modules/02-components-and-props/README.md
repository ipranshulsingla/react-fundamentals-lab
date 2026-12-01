# Module 02 — Components & props

⏱ ~30 min · 🎯 After this you can explain what a component *is*, where props come from, and what `children` really is.

## 1. The idea

A component is **just a function that returns React elements**:

```jsx
function Badge({ label }) {
  return <span className="badge">{label}</span>;
}
```

When you write `<Badge label="new" />`, JSX turns it into
`createElement(Badge, { label: 'new' })`. Notice the type is the **function
itself**, not a string. When React renders that element it **calls your function**
with the props object and uses whatever it returns.

Rendering = React calling your function. Re-rendering = React calling it **again**.
Remember this; every later module depends on it.

Rules that follow from "props are function arguments":

- **Props are read-only.** You never assign to `props.x`. Changing data is what state is for (module 03).
- **Lowercase tags are HTML, capitalized tags are components.** `<button>` is the DOM element,
  `<Button>` is your function. That's why component names must start with a capital.
- **`children` is just a prop.** Whatever you put between the tags lands in `props.children`:

```jsx
<Card title="Hi"><p>Body</p></Card>
// same as
createElement(Card, { title: 'Hi' }, <p>Body</p>)   // → props.children === <p>Body</p>
```

- **Default values** are plain JS default parameters: `function Button({ variant = 'primary' })`.
- **Any prop can hold an element**, not only `children`. That's how you make "slots" (`footer={<a>…</a>}`).

## 2. Predict before you run

1. `function hello() { return <p>hi</p> }` then `<hello />`. What appears in the DOM?
2. In `<Card>Text</Card>`, what is `props.children`? And in `<Card><b>A</b><b>B</b></Card>`?
3. If a parent passes `onClick={handleSave}`, and your component puts `{...props}` on a `<button>`, what happens on click?

## 3. Your task

### A. 🛠 Build: `Button.jsx`

`<Button variant="danger" onClick={fn} disabled>Delete</Button>`

- Renders a real `<button>` with `type="button"`.
- Its text is whatever is passed as `children`.
- `className` is `btn btn-<variant>`; `variant` defaults to `primary`.
- Forwards `onClick` and `disabled` to the `<button>`.

### B. 🛠 Build: `Card.jsx`

`<Card title="Profile" footer={<a href="/edit">Edit</a>}>...anything...</Card>`

- Renders `<section className="card">`.
- Inside: an `<h3>` with the title, then `<div className="card-body">` holding the children.
- If (and only if) `footer` is given, render it inside a `<footer>` after the body.

### C. 🛠 Build: `ProfileCard.jsx`: composition

Build a card **out of your own components** (don't repeat their markup):

`<ProfileCard name="Ada" role="Engineer" onMessage={fn} />`

- Uses `<Card>` with `title={name}`.
- Body: a `<p>` with the role.
- Footer: a `<Button>` (variant `secondary`) saying `Message Ada` that calls `onMessage` with the name.

## 4. Check your work

```bash
npm run check 02
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: building the class name</summary>

A template string: `` className={`btn btn-${variant}`} ``.
</details>

<details><summary>Hint 2: calling a prop with an argument</summary>

`onClick={onMessage}` would call it with the click *event*. You need `onClick={() => onMessage(name)}`.
</details>

## Go deeper

- [Your first component](https://react.dev/learn/your-first-component)
- [Passing props to a component](https://react.dev/learn/passing-props-to-a-component)
