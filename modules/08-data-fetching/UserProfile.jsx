import { useEffect, useState } from 'react';

/**
 * <UserProfile userId={1} fetchUser={fetchUser} />
 * Loading → <p>Loading...</p>
 * Success → <h2>name</h2><p>email</p>
 * Error   → <p role="alert">Error: message</p> + "Retry" button
 * Must ignore responses for an old userId.
 */
export default function UserProfile({ userId, fetchUser }) {
  return <p>Loading...</p>;
}

void useEffect, void useState; // delete once used
