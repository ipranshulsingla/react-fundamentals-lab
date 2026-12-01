import { useState } from 'react';

/**
 * Task C: typing doesn't update the greeting. Why? Fix it.
 */
export default function NameEditor() {
  const [name, setName] = useState({ first: '', last: '' });

  function handleFirst(e) {
    name.first = e.target.value;
    setName(name);
  }

  function handleLast(e) {
    name.last = e.target.value;
    setName(name);
  }

  return (
    <div>
      <label>
        First name <input value={name.first} onChange={handleFirst} />
      </label>
      <label>
        Last name <input value={name.last} onChange={handleLast} />
      </label>
      <p>
        Hello, {name.first} {name.last}
      </p>
    </div>
  );
}
