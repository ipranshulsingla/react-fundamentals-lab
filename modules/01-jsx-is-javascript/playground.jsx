import { buildGreeting } from './greeting.js';
import UserList from './UserList.jsx';

export default function Playground() {
  return (
    <>
      {buildGreeting('you')}
      <hr />
      <UserList users={[{ id: 1, name: 'Ada', isAdmin: true }, { id: 2, name: 'Linus' }]} />
      <UserList users={[]} />
    </>
  );
}
