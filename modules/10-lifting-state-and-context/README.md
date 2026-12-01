# Module 10 — Lifting state & context

⏱ ~45 min · 🎯 After this you can decide *where* a piece of state should live, and explain what Context does and doesn't do.

## 1. The idea

### Data flows down

Props go from parent to child. A child can't reach up and change a parent's
state, and siblings can't see each other's state. So when **two components need
the same data**, you move ("lift") the state up to their **closest common parent**,
pass the value down as props, and pass **functions** down so children can ask for changes:

```
        <Converter>            ← owns: { scale, value }
        /          \
<TemperatureInput>  <TemperatureInput>
  value, onChange     value, onChange   ← no state of their own
```

This gives you a **single source of truth**. The two inputs can never disagree,
because there's only one value; each input just displays it differently.

### When props get tedious: Context

If a value is needed by many components at many depths (theme, current user, locale),
passing it through every layer ("prop drilling") gets noisy. Context lets a parent
make a value available to **everything below it**:

```jsx
const ThemeContext = createContext(null);        // 1. create

<ThemeContext.Provider value={{ theme, toggle }}> // 2. provide (in a parent)
  <App />
</ThemeContext.Provider>

const { theme } = useContext(ThemeContext);      // 3. read (any depth below)
```

Under the hood: `useContext` walks up the tree to the **nearest** Provider and
reads its `value`. When that `value` changes (`Object.is`), React re-renders every
component that reads it.

Context is **not** state management by itself. It's a delivery mechanism. The
state still lives in a component (with `useState`), which passes it into the Provider.

A common pattern is to wrap the context in a small custom hook that also fails
loudly if someone forgot the Provider.

## 2. Predict before you run

1. Two sibling `<Counter />`s each with their own `useState`. Click one. Does the other change?
2. `useContext(ThemeContext)` in a component that is **not** inside any Provider. What do you get?

## 3. Your task

### A. 🛠 Build: `TemperatureConverter.jsx`

- Two inputs labelled `Celsius` and `Fahrenheit`. Typing in one updates the other.
- Converted values are rounded to 1 decimal place, with no trailing `.0` (100 °C → `212`, 37 °C → `98.6`).
- Empty input → the other one is empty. Non-number input → the other one is empty.
- Write a `TemperatureInput` component (in the same file) that has **no state**: it gets `label`, `value`, `onChange` as props. Use it for both inputs.
- The converter stores **only** what the user last typed and in which scale. The other value is derived (module 06!).

### B. 🛠 Build: Theme context: `ThemeContext.jsx`, `ThemeToggle.jsx`, `ThemedPanel.jsx`

- `ThemeContext.jsx` exports:
  - `ThemeProvider`: holds `theme` state (`'light'` by default, or an `initialTheme` prop) and provides `{ theme, toggleTheme }`.
  - `useTheme()`: returns that value. If used outside a provider, it **throws** `Error('useTheme must be used inside <ThemeProvider>')`.
- `ThemeToggle.jsx`: a button that says `Switch to dark mode` or `Switch to light mode` and toggles.
- `ThemedPanel.jsx`: `<div data-theme={theme}>` wrapping its children.
- Neither component takes the theme as a prop.

## 4. Check your work

```bash
npm run check 10
```

## 5. Explain it back

Answer the questions in [NOTES.md](NOTES.md).

## Hints

<details><summary>Hint 1: converter state</summary>

`const [temp, setTemp] = useState({ scale: 'c', value: '' })`. Then
`celsius = temp.scale === 'c' ? temp.value : convert(temp.value, toCelsius)`.
</details>

<details><summary>Hint 2: rounding without trailing .0</summary>

`String(Math.round(n * 10) / 10)`. `Number` drops the `.0` for you.
</details>

<details><summary>Hint 3: throwing from useTheme</summary>

Create the context with `createContext(null)`. If `useContext` gives `null`, no Provider was found.
</details>

## Go deeper

- [Sharing state between components](https://react.dev/learn/sharing-state-between-components)
- [Passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context)
