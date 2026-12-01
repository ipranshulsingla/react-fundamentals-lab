import { Suspense } from 'react';
import UserCard from './UserCard.jsx';

/** 🛠 Task A: wrap <UserCard> in <Suspense fallback={<p>Loading user...</p>}>. */
export default function UserSection({ userPromise }) {
  return <UserCard userPromise={userPromise} />;
}

void Suspense; // delete once used
