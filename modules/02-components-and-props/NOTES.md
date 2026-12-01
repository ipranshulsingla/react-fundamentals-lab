# Module 02 notes

## My predictions

1. `<hello />` renders →
2. `props.children` for `Text` / for two `<b>`s →
3. Spreading props on `<button>` →

What I got wrong, and why:

## Explain it back

1. What does React do with `createElement(Card, props)` when it renders? When does it call `Card`?
2. Why must component names start with a capital letter?
3. Why are props read-only? What would go wrong if a child changed its parent's data directly?
4. What is `children`? Name another way to pass an element into a component.
5. Why `onClick={() => onMessage(name)}` and not `onClick={onMessage(name)}`?
