import { useState } from 'react';
import SlowList from './SlowList.jsx';

/**
 * 🐞 Task A: clicking "Clicks: N" re-renders SlowList every time. Stop that.
 */
export default function Dashboard({ items }) {
  const [clicks, setClicks] = useState(0);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const visible = items.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()));
  const selected = items.find((i) => i.id === selectedId);

  return (
    <div>
      <button onClick={() => setClicks(clicks + 1)}>Clicks: {clicks}</button>
      <label>
        Filter <input value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <p>Selected: {selected ? selected.name : 'none'}</p>
      <SlowList items={visible} onSelect={(id) => setSelectedId(id)} />
    </div>
  );
}
