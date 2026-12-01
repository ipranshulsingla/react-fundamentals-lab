import { useCounter } from './useCounter.js';

// This file is fine. The bug is in useCounter.js.
function Counter({ label }) {
  const { count, increment } = useCounter();
  return (
    <p>
      {label}: {count} <button onClick={increment}>Add to {label}</button>
    </p>
  );
}

export default function TwoCounters() {
  return (
    <>
      <Counter label="Apples" />
      <Counter label="Pears" />
    </>
  );
}
