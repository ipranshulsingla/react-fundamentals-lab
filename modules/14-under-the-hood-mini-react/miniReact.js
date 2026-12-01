// Your own React. Do NOT import from 'react' here.

/** Part 1: return { type, props: { ...props, children } } (see README). */
export function createElement(type, props, ...children) {
  throw new Error('createElement is not implemented yet');
}

/** Part 2: turn an element into DOM nodes and append them to container. */
export function render(element, container) {
  throw new Error('render is not implemented yet');
}

/** Part 3: hooks. */
let hooks = [];
let hookIndex = 0;

export function useState(initialValue) {
  throw new Error('useState is not implemented yet');
}

/** Render createElement(Component, null) into container. setState must re-render it. */
export function mount(Component, container) {
  throw new Error('mount is not implemented yet');
}

void hooks, void hookIndex; // delete once used
