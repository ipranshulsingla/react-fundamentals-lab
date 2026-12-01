// 🐞 Task C: two components using this hook are linked. Why? Fix it.
import { useReducer } from 'react';

let count = 0;

export function useCounter() {
  // forces a re-render
  const [, forceRender] = useReducer((x) => x + 1, 0);

  function increment() {
    count = count + 1;
    forceRender();
  }

  return { count, increment };
}
