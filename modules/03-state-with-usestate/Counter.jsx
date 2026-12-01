import { useState } from 'react';

/**
 * Task A:
 * - <p>Count: N</p>, starting at `initial` (default 0)
 * - buttons "+", "-", "Reset" (Reset → back to `initial`)
 * - never below 0; "-" is disabled at 0
 */
export default function Counter({ initial = 0 }) {
  // TODO: replace this plain variable with state
  let count = initial;

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => { count = count + 1; }}>+</button>
    </div>
  );
}

void useState; // delete this line once you use useState
