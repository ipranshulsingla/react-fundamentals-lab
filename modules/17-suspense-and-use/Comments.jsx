import { Suspense, use } from 'react';

/**
 * 🐞 Task B: stuck on "Loading comments..." and fetchComments is called over and over. Fix it.
 */
function CommentList({ postId, fetchComments }) {
  const comments = use(fetchComments(postId));
  return (
    <ul>
      {comments.map((c) => (
        <li key={c.id}>{c.text}</li>
      ))}
    </ul>
  );
}

export default function Comments({ postId, fetchComments }) {
  return (
    <Suspense fallback={<p>Loading comments...</p>}>
      <CommentList postId={postId} fetchComments={fetchComments} />
    </Suspense>
  );
}
