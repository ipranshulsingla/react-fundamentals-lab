import { useEffect, useRef } from 'react';
import { createElement as h, mount, useState } from './miniReact.js';

// This counter runs on YOUR mini React, not the real one.
function MiniCounter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('world');
  return h(
    'div',
    null,
    h('p', null, 'Hello, ', name, '! Count: ', count),
    h('button', { onClick: () => setCount((c) => c + 1) }, '+1'),
    h('button', { onClick: () => setName(name === 'world' ? 'React' : 'world') }, 'Toggle name'),
  );
}

export default function Playground() {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.innerHTML = '';
    mount(MiniCounter, ref.current);
  }, []);
  return <div ref={ref} />;
}
