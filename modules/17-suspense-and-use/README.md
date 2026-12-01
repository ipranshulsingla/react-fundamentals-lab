# Module 17 — Suspense, `use` and lazy loading

⏱ ~40 min · 🎯 After this you can explain what "suspending" means, read a promise with `use`, and say why a promise created during render loops forever.

## 1. The idea

In module 08 you tracked `loading / error / success` by hand in every component.
React 19 offers another model: a component can **read a promise directly** with `use`,
and **while it isn't resolved yet, the component "suspends"**:

```jsx
function UserName({ userPromise }) {
  const user = use(userPromise);   // not ready? React stops rendering this component here
  return <h2>{user.name}</h2>;
}

<Suspense fallback={<p>Loading user...</p>}>
  <UserName userPromise={userPromise} />
</Suspense>
```

Under the hood, "suspending" is roughly: `use` sees a pending promise and **throws it**.
The nearest `<Suspense>` above catches it, shows its `fallback`, waits for the promise,
then **renders the component again from the top**. This time `use` returns the value.

That has one huge consequence:

> **The promise must be the same object on every render.**

If you write `use(fetchComments())` inside the component, every retry calls
`fetchComments()` again, creating a **new** pending promise, which suspends again,
forever. The promise has to be created **outside** the suspending component: in a
parent (held in state), in a loader, or in a cache. (Frameworks and libraries like
TanStack Query do the caching for you. Now you know why they must.)

If the promise **rejects**, the error is thrown at that spot, so the nearest
**error boundary** (module 15) catches it.

### `lazy`: suspending on code

`const Chart = lazy(() => import('./Chart.jsx'))` splits `Chart` into a separate
file that is downloaded the first time it renders. Same mechanism: it suspends until the
code arrives, so it needs a `<Suspense>` above it.

## 2. Predict before you run

1. Two components inside **one** `<Suspense>`. One is ready, one is waiting. What do you see?
2. What do you see if there's no `<Suspense>` anywhere above a component that suspends?

## 3. Your task

### A. 🛠 Build: `UserCard.jsx` and `UserSection.jsx`

- `UserCard({ userPromise })` reads the user with `use` and renders `<h2>{name}</h2><p>{email}</p>`.
- `UserSection({ userPromise })` wraps `UserCard` in `<Suspense fallback={<p>Loading user...</p>}>`.

### B. 🐞 Debug: `Comments.jsx`

`<Comments postId={1} fetchComments={fn} />` shows "Loading comments..." forever, and
`fetchComments` is called again and again. Fix it so `fetchComments` is called **once per postId**
and the comments appear. Keep using `use` and `Suspense`.

## 4. Check your work

```bash
npm run check 17
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: Comments</summary>

Split it in two: a parent `Comments` that **creates** the promise (and keeps it the same across renders),
and a child `CommentList` that **reads** it with `use`, inside `<Suspense>`.
</details>

<details><summary>Hint 2: keeping a promise stable per postId</summary>

`useMemo(() => fetchComments(postId), [postId, fetchComments])` in the parent. The parent itself
never suspends, so its memo survives. (A real app would use a cache or a library.)
</details>

## Go deeper

- [`use`](https://react.dev/reference/react/use)
- [`<Suspense>`](https://react.dev/reference/react/Suspense)
- [`lazy`](https://react.dev/reference/react/lazy)
