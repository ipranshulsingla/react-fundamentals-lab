export const renderLog = { count: 0 };

function SlowList({ items, onSelect }) {
  renderLog.count += 1; // the tests read this. Don't remove it.

  // pretend this is expensive
  const start = performance.now();
  while (performance.now() - start < 2) {
    /* burn 2ms */
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <button onClick={() => onSelect(item.id)}>{item.name}</button>
        </li>
      ))}
    </ul>
  );
}

export default SlowList;
