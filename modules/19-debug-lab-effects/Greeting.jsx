import { useState } from 'react';

// 🐞 Bug 1: "Too many re-renders"
export default function Greeting({ name }) {
  const [upperName, setUpperName] = useState('');
  setUpperName(name.toUpperCase());

  return <h1>HELLO, {upperName}</h1>;
}
