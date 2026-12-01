# Module 08 — Data fetching (and the race condition)

⏱ ~40 min · 🎯 After this you can fetch data in an effect, show loading and error states, and explain (and fix) the race condition that most hand-rolled fetching code has.

## 1. The idea

Fetching is synchronizing with something outside React (a server), so it goes in
an effect. Every fetch has **three states** you must render: loading, error, success.

```jsx
useEffect(() => {
  setStatus('loading');
  fetchUser(userId)
    .then(user => { setUser(user); setStatus('success'); })
    .catch(err => { setError(err.message); setStatus('error'); });
}, [userId]);
```

### The race condition

That code has a bug that shows up in real apps all the time:

```
t=0ms    userId=1  → request A starts (slow: 800ms)
t=100ms  userId=2  → request B starts (fast: 100ms)
t=200ms  B resolves → shows user 2   ✅
t=800ms  A resolves → shows user 1   ❌ but the user is looking at 2!
```

Responses don't come back in the order you asked. Nothing in the code above says
"ignore answers to old questions".

### The fix: cleanup marks old requests as stale

Remember: when `userId` changes, React runs the **previous effect's cleanup** before
the next effect. Use that:

```jsx
useEffect(() => {
  let ignore = false;
  fetchUser(userId).then(user => { if (!ignore) setUser(user); });
  return () => { ignore = true; };   // "the answer to this request no longer matters"
}, [userId]);
```

Each effect run has its **own** `ignore` variable (a closure). The cleanup for
request A flips A's flag, so A's late answer is dropped. With real `fetch` you can
also pass an `AbortController` signal and call `controller.abort()` in cleanup, which
actually cancels the network request.

> In real projects you'll usually use a library (TanStack Query, SWR, your
> framework's loader) that handles caching, retries and races for you. You still
> need to understand this to debug them, and to review AI code that doesn't use one.

## 2. Predict before you run

With the buggy version, `userId` goes 1 → 2 quickly, request for 1 is slower.
What does the screen show at the end? What would the user think?

## 3. Your task

### 🛠 Build: `UserProfile.jsx`

`<UserProfile userId={1} fetchUser={fetchUser} />`

`fetchUser(id)` returns a Promise that resolves to `{ id, name, email }` or rejects with an `Error`.
(It's passed as a prop so tests can control timing. In an app it would call `fetch`.)

- While loading: `<p>Loading...</p>`
- On success: `<h2>{name}</h2>` and `<p>{email}</p>`
- On failure: `<p role="alert">Error: {message}</p>` and a `Retry` button that fetches again.
- When `userId` changes, show `Loading...` again and fetch the new user.
- **Race-proof:** a response for an old `userId` must never be shown.
- No state updates after the component is removed.

## 4. Check your work

```bash
npm run check 08
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: one status value</summary>

Instead of `isLoading` + `hasError` booleans (which can contradict each other), keep
one `status`: `'loading' | 'success' | 'error'`.
</details>

<details><summary>Hint 2: Retry</summary>

An effect re-runs when a dependency changes. What if there were a piece of state whose only
job is to change when the user clicks Retry? (e.g. `attempt`, incremented on click.)
</details>

## Go deeper

- [Fetching data with effects](https://react.dev/learn/synchronizing-with-effects#fetching-data)
- [You might not need an effect: fetching data](https://react.dev/learn/you-might-not-need-an-effect#fetching-data)
- [AbortController on MDN](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
