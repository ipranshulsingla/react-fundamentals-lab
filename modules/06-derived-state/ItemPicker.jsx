import { useState } from 'react';

/**
 * Task B: the details panel goes stale when the parent renames the selected item. Fix it.
 */
export default function ItemPicker({ items }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <button onClick={() => setSelected(item)}>{item.name}</button>
          </li>
        ))}
      </ul>
      <section aria-label="details">{selected ? <h3>{selected.name}</h3> : <p>Pick an item</p>}</section>
    </div>
  );
}
