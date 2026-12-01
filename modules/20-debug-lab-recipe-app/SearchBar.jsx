import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState('');

  useEffect(() => {
    setTimeout(() => onSearch(text), 300);
  }, [text, onSearch]);

  return (
    <label>
      Search recipes <input value={text} onChange={(e) => setText(e.target.value)} />
    </label>
  );
}
