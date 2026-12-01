import { useEffect, useState } from 'react';

// 🐞 Bug 3: goes 0 → 1, then freezes
export default function Ticker() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(seconds + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <p>Seconds on this page: {seconds}</p>;
}
