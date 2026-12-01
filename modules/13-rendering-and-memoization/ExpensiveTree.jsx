export const renderLog = { count: 0 };

export default function ExpensiveTree() {
  renderLog.count += 1; // the tests read this. Don't remove it.
  const start = performance.now();
  while (performance.now() - start < 5) {
    /* burn 5ms */
  }
  return <p>I am a very expensive component.</p>;
}
