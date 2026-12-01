import { useState } from 'react';
import UserProfile from './UserProfile.jsx';

const users = {
  1: { id: 1, name: 'Ada Lovelace', email: 'ada@example.com' },
  2: { id: 2, name: 'Grace Hopper', email: 'grace@example.com' },
  3: { id: 3, name: 'Linus Torvalds', email: 'linus@example.com' },
};

// User 1 is deliberately slow (2s) and user 3 fails, so you can see the race and the error state.
function fakeFetchUser(id) {
  const delay = id === 1 ? 2000 : 300;
  return new Promise((resolve, reject) =>
    setTimeout(() => (id === 3 ? reject(new Error('User 3 is unavailable')) : resolve(users[id])), delay),
  );
}

export default function Playground() {
  const [userId, setUserId] = useState(1);
  return (
    <>
      <p>
        Click 1 then quickly 2. User 1 takes 2 seconds. With the race bug, Ada will replace Grace.
      </p>
      {[1, 2, 3].map((id) => (
        <button key={id} onClick={() => setUserId(id)} disabled={id === userId}>
          User {id}
        </button>
      ))}
      <UserProfile userId={userId} fetchUser={fakeFetchUser} />
    </>
  );
}
