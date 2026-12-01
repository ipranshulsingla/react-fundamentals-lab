# Module 18 — Actions & optimistic UI (React 19)

⏱ ~45 min · 🎯 After this you can handle a form submit with `useActionState`, show pending state, and make the UI respond instantly with `useOptimistic`.

## 1. The idea

### Transitions and Actions

In module 04 you wrote `onSubmit`, `preventDefault`, a `status` state, `try/catch`... for
every form. React 19 packages that pattern as **Actions**: async functions that React runs
inside a **transition** and tracks for you.

```jsx
const [state, formAction, isPending] = useActionState(
  async (previousState, formData) => {
    // runs when the form submits; whatever you return becomes the new `state`
    const email = formData.get('email');
    try { await subscribe(email); return { ok: true, email }; }
    catch (e) { return { ok: false, error: e.message }; }
  },
  null, // initial state
);

<form action={formAction}>
  <input name="email" />
  <button disabled={isPending}>{isPending ? 'Subscribing...' : 'Subscribe'}</button>
</form>
```

What React does for you:

- Passing a **function** to `<form action>` means React handles the submit: no page reload, no `preventDefault`.
- It builds a **`FormData`** from the inputs' `name`s. The inputs can be **uncontrolled**.
- `isPending` is `true` from submit until your async function finishes.
- Submissions are **queued**, so a double-click doesn't run two in parallel with the wrong state.
- After a successful action, React **resets the form** fields.

### Optimistic updates

Some actions almost always succeed (like, star, rename). Waiting 500 ms for the server
before showing the change feels laggy. **Optimistic UI** shows the expected result
immediately and rolls back if the server fails:

```jsx
const [likes, setLikes] = useState(initialLikes);
const [optimisticLikes, addOptimisticLike] = useOptimistic(likes, (current, delta) => current + delta);

function handleClick() {
  startTransition(async () => {
    addOptimisticLike(1);        // screen shows likes + 1 right away
    try {
      await sendLike();
      startTransition(() => setLikes(l => l + 1));   // make it real
    } catch { /* nothing to undo */ }
  });                            // when the transition ends, optimistic state is thrown away
}
```

> Why the second `startTransition`? State updates that happen **after an `await`** are no
> longer automatically part of the transition (a current React limitation), so you wrap them again.

The trick: the optimistic value only lives **while the transition is running**. When it ends,
React goes back to the real `likes`. If you updated `likes`, the change sticks. If the request
failed and you didn't, it **rolls back automatically**.

## 2. Predict before you run

1. A form uses `action={formAction}`. Does the page reload on submit? Why not?
2. With `useOptimistic`, the request fails and you don't touch real state. What does the user see after it fails?

## 3. Your task

### A. 🛠 Build: `NewsletterForm.jsx`

`<NewsletterForm subscribe={asyncFn} />` with `useActionState`:

- An **uncontrolled** input `name="email"` labelled `Email`, and a submit button.
- While pending, the button says `Subscribing...` and is disabled; otherwise `Subscribe`.
- On success: `<p>Subscribed <email>!</p>`. On failure (`subscribe` rejects): `<p role="alert"><message></p>`.
- No `useState`, no `onSubmit`: let the Action do it.

### B. 🐞 Debug: `LikeButton.jsx`

Users report: "the like button feels broken. I click and nothing happens for a second."
The starter waits for `sendLike()` before updating. Make it **optimistic** with `useOptimistic`:

- Clicking shows the new count (`♥ 11`) **immediately**.
- If `sendLike()` succeeds, it stays. If it fails, it goes back (`♥ 10`) and shows `<p role="alert">Could not like. Try again.</p>`.

## 4. Check your work

```bash
npm run check 18
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: reading the input</summary>

`formData.get('email')`. The input needs `name="email"`.
</details>

<details><summary>Hint 2: where does startTransition come from?</summary>

`import { startTransition } from 'react'` (or `const [isPending, startTransition] = useTransition()`).
`addOptimistic` must be called **inside** a transition or action, otherwise React warns and ignores it.
</details>

## Go deeper

- [`useActionState`](https://react.dev/reference/react/useActionState)
- [`useOptimistic`](https://react.dev/reference/react/useOptimistic)
- [`<form>` with actions](https://react.dev/reference/react-dom/components/form)
- [`useTransition`](https://react.dev/reference/react/useTransition)
