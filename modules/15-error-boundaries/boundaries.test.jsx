import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import SaveButton from './SaveButton.jsx';

function Bomb({ explode }) {
  if (explode) throw new Error('Boom!');
  return <p>All good</p>;
}

const fallback = (error, reset) => (
  <div>
    <p role="alert">Something broke: {error.message}</p>
    <button onClick={reset}>Try again</button>
  </div>
);

describe('ErrorBoundary', () => {
  beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => {}));

  it('renders children when nothing throws', () => {
    render(
      <ErrorBoundary fallback={fallback}>
        <Bomb />
      </ErrorBoundary>,
    );
    expect(screen.getByText('All good')).toBeInTheDocument();
  });

  it('renders the fallback with the error when a child throws', () => {
    render(
      <ErrorBoundary fallback={fallback}>
        <Bomb explode />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Something broke: Boom!');
  });

  it('only replaces its own subtree', () => {
    render(
      <>
        <ErrorBoundary fallback={fallback}>
          <Bomb explode />
        </ErrorBoundary>
        <p>Sidebar still here</p>
      </>,
    );
    expect(screen.getByText('Sidebar still here')).toBeInTheDocument();
  });

  it('calls onError with the error', () => {
    const onError = vi.fn();
    render(
      <ErrorBoundary fallback={fallback} onError={onError}>
        <Bomb explode />
      </ErrorBoundary>,
    );
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError.mock.calls[0][0].message).toBe('Boom!');
  });

  it('reset() renders the children again', async () => {
    function App() {
      const [explode, setExplode] = useState(true);
      return (
        <>
          <button onClick={() => setExplode(false)}>Fix it</button>
          <ErrorBoundary fallback={fallback}>
            <Bomb explode={explode} />
          </ErrorBoundary>
        </>
      );
    }
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Fix it' }));
    expect(screen.getByRole('alert')).toBeInTheDocument(); // still showing the fallback
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByText('All good')).toBeInTheDocument();
  });
});

describe('SaveButton', () => {
  function deferred() {
    let resolve, reject;
    const promise = new Promise((res, rej) => ((resolve = res), (reject = rej)));
    return { promise, resolve, reject };
  }

  it('shows "Saving..." while saving, then "Saved!"', async () => {
    const d = deferred();
    render(<SaveButton save={() => d.promise} />);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByRole('button', { name: 'Saving...' })).toBeDisabled();
    await act(async () => d.resolve());
    expect(screen.getByText('Saved!')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
  });

  it('shows the error message when save fails', async () => {
    const d = deferred();
    render(
      <ErrorBoundary fallback={() => <p>boundary fallback</p>}>
        <SaveButton save={() => d.promise} />
      </ErrorBoundary>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await act(async () => d.reject(new Error('Server is down')));
    expect(screen.getByRole('alert')).toHaveTextContent('Save failed: Server is down');
    expect(screen.queryByText('Saved!')).toBeNull();
  });
});
