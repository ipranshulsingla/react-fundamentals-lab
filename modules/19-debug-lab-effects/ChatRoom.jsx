import { useEffect, useState } from 'react';

// 🐞 Bug 4: switching rooms keeps you connected to the old one
export default function ChatRoom({ roomId, createConnection }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    setMessages([]);
    const connection = createConnection(roomId);
    connection.onMessage((msg) => setMessages((m) => [...m, msg]));
    connection.connect();
    return () => connection.disconnect();
  }, []);

  return (
    <section>
      <h2>#{roomId}</h2>
      <ul>
        {messages.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </section>
  );
}
