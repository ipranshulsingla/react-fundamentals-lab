import { Component, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './playground.css';

// Every module may ship a playground.jsx that shows your work in the browser.
// You never need to edit this file.
const playgrounds = import.meta.glob('../modules/*/playground.jsx', { eager: true });
const entries = Object.entries(playgrounds)
  .map(([file, mod]) => ({ name: file.split('/')[2], Demo: mod.default }))
  .sort((a, b) => a.name.localeCompare(b.name));

class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="error">
          <strong>This module threw an error while rendering.</strong>
          <pre>{String(this.state.error.message)}</pre>
          <p>That is normal before you finish it. Read the message — it usually says exactly what is wrong.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [current, setCurrent] = useState(() => location.hash.slice(1) || entries[0]?.name);
  const active = entries.find((e) => e.name === current);

  function choose(name) {
    location.hash = name;
    setCurrent(name);
  }

  return (
    <div className="layout">
      <nav>
        <h1>React Fundamentals Lab</h1>
        {entries.map((e) => (
          <button key={e.name} className={e.name === current ? 'active' : ''} onClick={() => choose(e.name)}>
            {e.name}
          </button>
        ))}
      </nav>
      <main>
        {active ? (
          <ErrorBoundary key={active.name}>
            <h2>{active.name}</h2>
            <active.Demo />
          </ErrorBoundary>
        ) : (
          <p>Pick a module.</p>
        )}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
