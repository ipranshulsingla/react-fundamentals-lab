import { useState } from 'react';
import TwoCounters from './TwoCounters.jsx';
import { useDebounce } from './useDebounce.js';
import { useLocalStorage } from './useLocalStorage.js';

export default function Playground() {
  const [name, setName] = useLocalStorage('playground-name', '');
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 500);
  return (
    <>
      <label>
        Saved name (reload the page) <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <p>
        <label>
          Type fast <input value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>{' '}
        debounced: <strong>{debounced}</strong>
      </p>
      <TwoCounters />
    </>
  );
}
