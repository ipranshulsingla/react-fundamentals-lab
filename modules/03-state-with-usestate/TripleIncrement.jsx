import { useState } from 'react';

/**
 * Task B: clicking "+3" only adds 1. Fix addOne(). Do NOT change handleClick.
 */
export default function TripleIncrement() {
  const [count, setCount] = useState(0);

  function addOne() {
    setCount(count + 1);
  }

  function handleClick() {
    addOne();
    addOne();
    addOne();
  }

  return (
    <div>
      <p>Total: {count}</p>
      <button onClick={handleClick}>+3</button>
    </div>
  );
}
