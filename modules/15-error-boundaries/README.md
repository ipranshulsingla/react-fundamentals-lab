# Module 15 — Error boundaries

⏱ ~35 min · 🎯 After this you can stop one broken component from blanking the whole page, and explain which errors a boundary can and can't catch.

## 1. The idea

If a component **throws while rendering**, React can't produce a UI for that part
of the tree. By default it **unmounts the whole app**: a blank white page.

An **error boundary** is a component that catches errors thrown by components
**below it while they render**, and shows a fallback instead:

```jsx
<ErrorBoundary fallback={<p>Chart failed to load</p>}>
  <Chart />           {/* if this throws during render, only this part is replaced */}
</ErrorBoundary>
<Sidebar />           {/* keeps working */}
```

Error boundaries are still written as **class components**. It's one of the few
places you need a class, because they use two lifecycle methods that have no hook version:

```jsx
class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; } // render phase: switch to fallback
  componentDidCatch(error, info) { /* side effects: log to a monitoring service */ }
  render() { return this.state.error ? this.props.fallback : this.props.children; }
}
```

### What a boundary does NOT catch

Boundaries work by catching errors **during rendering** (and lifecycle/effects). They do **not** catch:

- errors in **event handlers** (`onClick` runs later, outside rendering)
- errors in **async code** (`setTimeout`, promise `.then`)
- errors in the boundary itself

For those you use ordinary `try/catch` and put the error **into state**, which then renders an error UI.

> Many teams use the `react-error-boundary` package. It's the same thing with more features.
> Writing one yourself once is how you understand it.

## 2. Predict before you run

1. A button's `onClick` does `throw new Error('x')`. It's inside an `<ErrorBoundary>`. What does the user see?
2. Two sibling widgets, each in its own boundary. One throws while rendering. What happens to the other?

## 3. Your task

### A. 🛠 Build: `ErrorBoundary.jsx`

`<ErrorBoundary fallback={(error, reset) => <...>} onError={fn}>children</ErrorBoundary>`

- Renders `children` normally.
- When a child throws during render: calls `fallback(error, reset)` and renders its result.
- Calls `onError(error)` (if given) once per caught error.
- Calling `reset()` clears the error and tries rendering `children` again.

### B. 🐞 Debug: `SaveButton.jsx`

`<SaveButton save={asyncFn} />` is wrapped in an `ErrorBoundary`, but when `save()`
fails nothing happens: no message, and an unhandled rejection in the console.
Fix it so a failure shows `<p role="alert">Save failed: <message></p>`, and a success shows `Saved!`.
While saving, the button says `Saving...` and is disabled.

## 4. Check your work

```bash
npm run check 15
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: reset</summary>

`reset = () => this.setState({ error: null })`. Define it as a class field arrow function so `this` is right.
</details>

<details><summary>Hint 2: SaveButton</summary>

`async function handleClick() { setStatus('saving'); try { await save(); setStatus('saved'); } catch (e) { ... } }`
</details>

## Go deeper

- [Catching rendering errors with an error boundary](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
- [react-error-boundary](https://github.com/bvaughn/react-error-boundary)
