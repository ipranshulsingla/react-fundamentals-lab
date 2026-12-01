import ColorPanel from './ColorPanel.jsx';
import Dashboard from './Dashboard.jsx';

const items = Array.from({ length: 50 }, (_, i) => ({ id: i, name: `Item ${i}` }));

export default function Playground() {
  return (
    <>
      <p>Tip: open React DevTools → Profiler → "Highlight updates when components render".</p>
      <Dashboard items={items} />
      <hr />
      <ColorPanel />
    </>
  );
}
