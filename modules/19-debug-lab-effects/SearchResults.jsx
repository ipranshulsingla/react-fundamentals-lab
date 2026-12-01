import { useEffect, useState } from 'react';

// 🐞 Bug 2: the search endpoint is called non-stop
export default function SearchResults({ query, search }) {
  const [results, setResults] = useState([]);
  const options = { query, limit: 10 };

  useEffect(() => {
    let ignore = false;
    search(options).then((data) => {
      if (!ignore) setResults(data);
    });
    return () => {
      ignore = true;
    };
  }, [options, search]);

  return (
    <ul>
      {results.map((r) => (
        <li key={r}>{r}</li>
      ))}
    </ul>
  );
}
