import { useState } from 'react';
import Comments from './Comments.jsx';
import UserSection from './UserSection.jsx';

const fakeUser = () => new Promise((r) => setTimeout(() => r({ name: 'Ada Lovelace', email: 'ada@example.com' }), 1000));
let calls = 0;
const fakeComments = (postId) => {
  calls += 1;
  console.log(`fetchComments called ${calls} times`);
  return new Promise((r) => setTimeout(() => r([{ id: postId, text: `Comment on post ${postId}` }]), 800));
};

export default function Playground() {
  const [userPromise, setUserPromise] = useState(fakeUser);
  const [postId, setPostId] = useState(1);
  return (
    <>
      <button onClick={() => setUserPromise(fakeUser())}>Reload user</button>
      <UserSection userPromise={userPromise} />
      <hr />
      <button onClick={() => setPostId(postId + 1)}>Next post ({postId})</button>
      <p>Open the console to see how many times comments are fetched.</p>
      <Comments postId={postId} fetchComments={fakeComments} />
    </>
  );
}
