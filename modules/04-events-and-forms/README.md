# Module 04 — Events & forms

⏱ ~40 min · 🎯 After this you can explain what a "controlled input" is, why forms reload the page, and how events bubble.

## 1. The idea

### Events

`<button onClick={handleClick}>` hands React a **function**. React calls it later,
with an **event object**, when the click happens. Two classic mistakes:

```jsx
<button onClick={handleClick()}>   // ❌ calls it NOW, during render, passes its return value
<button onClick={handleClick}>     // ✅ passes the function
<button onClick={() => remove(id)}> // ✅ new function that calls remove(id) later
```

React doesn't attach a listener to every button. It attaches **one listener per event
type at the root** of your app and figures out which of your handlers to call.
The event object you get is a cross-browser wrapper (a *SyntheticEvent*) with the
usual `e.target`, `e.preventDefault()`, `e.stopPropagation()`.

**Bubbling:** a click on a button inside a `<div onClick>` fires the button's handler
first, then the div's. `e.stopPropagation()` stops it from going further up.

### Forms

A browser's default for submitting a `<form>` is to **navigate** (reload the page).
In a React app you almost always want `e.preventDefault()` in `onSubmit`.

### Controlled inputs

An input normally keeps its own value inside the DOM. A **controlled** input
gets its value from React state, and every keystroke goes through you:

```jsx
const [email, setEmail] = useState('');
<input value={email} onChange={e => setEmail(e.target.value)} />
```

The loop is: key pressed → `onChange` → `setEmail` → re-render → input shows the new `value`.
If you set `value` but forget `onChange`, the input is frozen: React keeps
putting back the old value. Because the value lives in state, you can validate,
transform or reset it easily.

## 2. Predict before you run

1. `<button onClick={alert('hi')}>`: when does the alert appear?
2. `<input value="fixed" />` with no `onChange`. What happens when you type?
3. A `<form onSubmit={save}>` with a `<button>` inside (no `type`). What does clicking the button do?

## 3. Your task

### A. 🛠 Build: `SignupForm.jsx`

`<SignupForm onSubmit={fn} />`

- A `<form>` with two **controlled** inputs, labelled `Email` and `Password`
  (use `<label>` so the label text is linked to the input).
- A `Show password` checkbox switches the password input between `type="password"` and `type="text"`.
- While the password is not empty and shorter than 8 characters, show
  `<p role="alert">Password must be at least 8 characters</p>`.
- The `Sign up` submit button is **disabled** until the email contains `@` and the password has at least 8 characters.
- On submit: don't reload the page, call `onSubmit({ email, password })`, then clear both fields.

### B. 🐞 Debug: `TaskRow.jsx` (bubbling)

`<TaskRow title="Write tests" onOpen={fn} onDelete={fn} />`

- The whole row (`<li>`) is clickable and calls `onOpen()`.
- Inside it, a `Delete` button calls `onDelete()` and must **not** also open the row.

## 4. Check your work

```bash
npm run check 04
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: labels</summary>

`<label>Email <input ... /></label>` links them. So does `<label htmlFor="email">` + `<input id="email">`.
</details>

<details><summary>Hint 2: what does "valid" depend on?</summary>

Nothing new needs to be stored. `const isValid = email.includes('@') && password.length >= 8;` computed on each render is enough.
</details>

<details><summary>Hint 3: TaskRow</summary>

The button's click event bubbles up to the `<li>`. One method on the event stops that.
</details>

## Go deeper

- [Responding to events](https://react.dev/learn/responding-to-events)
- [`<input>` reference (controlled inputs)](https://react.dev/reference/react-dom/components/input)
