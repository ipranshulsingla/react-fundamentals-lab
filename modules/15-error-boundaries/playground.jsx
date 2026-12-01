import { useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import SaveButton from './SaveButton.jsx';

function Bomb() {
  const [explode, setExplode] = useState(false);
  if (explode) throw new Error('The widget exploded');
  return <button onClick={() => setExplode(true)}>Break this widget</button>;
}

const save = () =>
  new Promise((resolve, reject) => setTimeout(() => (Math.random() < 0.5 ? resolve() : reject(new Error('Random failure'))), 800));

export default function Playground() {
  return (
    <>
      <ErrorBoundary
        fallback={(error, reset) => (
          <p>
            Widget crashed: {error.message} <button onClick={reset}>Try again</button>
          </p>
        )}
      >
        <Bomb />
      </ErrorBoundary>
      <p>This text is outside the boundary and should survive.</p>
      <SaveButton save={save} />
    </>
  );
}
