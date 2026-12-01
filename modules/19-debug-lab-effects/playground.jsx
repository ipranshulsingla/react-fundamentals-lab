import { useState } from 'react';
import ChatRoom from './ChatRoom.jsx';
import Greeting from './Greeting.jsx';
import SearchResults from './SearchResults.jsx';
import Ticker from './Ticker.jsx';

let searchCalls = 0;
const search = async ({ query }) => {
  searchCalls += 1;
  console.log(`search() call #${searchCalls}`);
  await new Promise((r) => setTimeout(r, 200));
  return [`${query} result 1`, `${query} result 2`];
};

function createConnection(roomId) {
  let timer;
  let handler = () => {};
  return {
    onMessage: (fn) => (handler = fn),
    connect() {
      console.log(`✅ connected to #${roomId}`);
      timer = setInterval(() => handler(`message in #${roomId} at ${new Date().toLocaleTimeString()}`), 2000);
    },
    disconnect() {
      console.log(`❌ disconnected from #${roomId}`);
      clearInterval(timer);
    },
  };
}

export default function Playground() {
  const [bug, setBug] = useState(null);
  const [room, setRoom] = useState('general');
  return (
    <>
      <p>Open the console. Mount one buggy component at a time:</p>
      {['Greeting', 'SearchResults', 'Ticker', 'ChatRoom'].map((b) => (
        <button key={b} onClick={() => setBug(b)}>
          {b}
        </button>
      ))}
      <hr />
      {bug === 'Greeting' && <Greeting name="Ada" />}
      {bug === 'SearchResults' && <SearchResults query="react" search={search} />}
      {bug === 'Ticker' && <Ticker />}
      {bug === 'ChatRoom' && (
        <>
          <select value={room} onChange={(e) => setRoom(e.target.value)}>
            <option>general</option>
            <option>random</option>
          </select>
          <ChatRoom roomId={room} createConnection={createConnection} />
        </>
      )}
    </>
  );
}
