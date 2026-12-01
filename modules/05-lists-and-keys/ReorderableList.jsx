import { useState } from 'react';

const INITIAL = [
  { id: 'milk', label: 'Milk' },
  { id: 'eggs', label: 'Eggs' },
  { id: 'bread', label: 'Bread' },
];

/**
 * Task A: type a note next to "Milk", press Reverse. Where did the note go? Fix it.
 */
export default function ReorderableList() {
  const [items, setItems] = useState(INITIAL);

  return (
    <div>
      <button onClick={() => setItems([...items].reverse())}>Reverse</button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <label>
              {item.label} <input placeholder="note" />
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
