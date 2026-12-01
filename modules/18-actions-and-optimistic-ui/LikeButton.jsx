import { useState } from 'react';

/**
 * 🐞 Task B: feels laggy: nothing happens until the server answers. Make it optimistic with useOptimistic.
 * On failure: roll back and show <p role="alert">Could not like. Try again.</p>
 */
export default function LikeButton({ initialLikes, sendLike }) {
  const [likes, setLikes] = useState(initialLikes);

  async function handleClick() {
    await sendLike();
    setLikes(likes + 1);
  }

  return (
    <div>
      <button onClick={handleClick}>♥ {likes}</button>
    </div>
  );
}
