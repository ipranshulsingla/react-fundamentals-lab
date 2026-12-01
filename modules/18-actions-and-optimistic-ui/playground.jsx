import LikeButton from './LikeButton.jsx';
import NewsletterForm from './NewsletterForm.jsx';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const subscribe = async (email) => {
  await wait(1000);
  if (!email.includes('@')) throw new Error('Please enter a valid email');
};
const sendLike = async () => {
  await wait(1200);
  if (Math.random() < 0.4) throw new Error('Server error');
};

export default function Playground() {
  return (
    <>
      <NewsletterForm subscribe={subscribe} />
      <hr />
      <p>The server takes 1.2s and fails 40% of the time.</p>
      <LikeButton initialLikes={10} sendLike={sendLike} />
    </>
  );
}
