# React Fundamentals Lab

**Short, hand-written exercises that teach what React is actually doing.**

AI can write a React component in two seconds. It can't make you understand why
it works, why it re-renders, or why it broke. This lab is for that part.

- **20 modules**, about **30–60 minutes each**. No big project to build.
- Each module is **one concept**, explained from the inside, with **1–3 small exercises**.
- Two kinds of exercise, because you need both skills at work:
  - **🛠 Build:** write a component, hook or function **from scratch** from a written spec.
  - **🐞 Debug:** you get **existing code that's broken** and a bug report. Find the cause and fix it.
    This is most of the job once AI writes the first draft.
- Automated **tests are the spec**. When they're green, you're done with the code.
- You then **explain it back** in your own words. That's how you know you actually learned it.
- **You write every line by hand. No AI.** See [HOW-TO-LEARN.md](HOW-TO-LEARN.md) for why, and for the rules.

---

## Quick start

You need Node.js 20 or newer.

```bash
npm install
```

```bash
npm run check 01
```

It fails. Good: you haven't written anything yet. Open `modules/01-jsx-is-javascript/README.md` and start.

## The loop for every module

```
 READ the README ──► PREDICT the answers ──► WRITE the code by hand
        ▲                                            │
        │                                            ▼
 EXPLAIN it back in NOTES.md ◄── green tests ◄── npm run check NN
```

| Command | What it does |
| --- | --- |
| `npm run check 03` | Run the tests for module 03 only |
| `npm run check 03 --watch` | Re-run module 03's tests every time you save |
| `npm run progress` | Show a progress bar for every module |
| `npm run dev` | Open a browser playground where you can click around in your components |

## The modules

| # | Module | You'll learn | Exercises |
| --- | --- | --- | --- |
| 01 | [JSX is JavaScript](modules/01-jsx-is-javascript) | JSX compiles to function calls that return plain objects | 🛠🛠 |
| 02 | [Components & props](modules/02-components-and-props) | Components are functions; props are their arguments; `children` | 🛠🛠🛠 |
| 03 | [State with useState](modules/03-state-with-usestate) | Why state triggers a re-render, snapshots, updater functions | 🛠🐞🐞 |
| 04 | [Events & forms](modules/04-events-and-forms) | Controlled inputs, synthetic events, `preventDefault`, bubbling | 🛠🐞 |
| 05 | [Lists & keys](modules/05-lists-and-keys) | How keys drive reconciliation, and the bug index keys cause | 🐞🛠 |
| 06 | [Derived state](modules/06-derived-state) | Compute during render instead of syncing extra state | 🛠🐞 |
| 07 | [useEffect](modules/07-useeffect) | Effects synchronize with things outside React; cleanup | 🛠🛠🛠 |
| 08 | [Data fetching](modules/08-data-fetching) | Loading/error states and the race condition everybody ships | 🛠 |
| 09 | [useRef](modules/09-useref) | DOM access and values that survive renders without causing them | 🛠🐞 |
| 10 | [Lifting state & context](modules/10-lifting-state-and-context) | Where state should live and how to share it | 🛠🛠 |
| 11 | [useReducer](modules/11-usereducer) | Pure reducers, actions, immutable updates | 🛠🛠🐞 |
| 12 | [Custom hooks](modules/12-custom-hooks) | Reusable stateful logic; hooks share logic, not state | 🛠🛠🐞 |
| 13 | [Rendering & memoization](modules/13-rendering-and-memoization) | When components re-render; `memo`, `useMemo`, `useCallback`, moving state down | 🐞🐞 |
| 14 | [Build a mini React](modules/14-under-the-hood-mini-react) | Write `createElement`, `render` and `useState` yourself | 🛠 |
| 15 | [Error boundaries](modules/15-error-boundaries) | Containing crashes; what boundaries can't catch | 🛠🐞 |
| 16 | [Portals & modals](modules/16-portals-and-modals) | `createPortal`, accessible dialogs, focus, React-tree event bubbling | 🛠🐞 |
| 17 | [Suspense & `use`](modules/17-suspense-and-use) | Suspending on promises, why promises must be stable, `lazy` | 🛠🐞 |
| 18 | [Actions & optimistic UI](modules/18-actions-and-optimistic-ui) | React 19 `useActionState`, `<form action>`, `useOptimistic` | 🛠🐞 |
| 19 | [🐞 Debug lab: effects](modules/19-debug-lab-effects) | The four effect bugs you'll meet most in code review | 🐞🐞🐞🐞 |
| 20 | [🐞 Debug lab: Recipe Box](modules/20-debug-lab-recipe-app) | Final exam: a multi-file app with five bugs from five modules | 🐞🐞🐞🐞🐞 |

Do them in order. Each one assumes the ones before it. Modules 01–14 are the core;
15–18 cover the rest of everyday modern React; 19–20 put your debugging skills to the test.

## How the repo is laid out

```
modules/
  03-state-with-usestate/
    README.md          ← the lesson + your task. Start here.
    NOTES.md           ← you write your "explain it back" answers here
    Counter.jsx        ← starter file: YOU edit this
    Counter.test.jsx   ← the spec: read it, don't edit it
    playground.jsx     ← shows your component in `npm run dev`
solutions.vault        ← reference answers, encrypted. Mentors unlock them (see MENTOR.md)
scripts/               ← the check/progress tooling; you never need to touch it
```

## For mentors and team leads

See [MENTOR.md](MENTOR.md) for how to run this with a group, how to review the
"explain it back" answers, and how to check that every test is passable
(`npm run verify-solutions`). The reference solutions are in an encrypted
file, `solutions.vault`; mentors get the password separately.

## License

[MIT](LICENSE)
