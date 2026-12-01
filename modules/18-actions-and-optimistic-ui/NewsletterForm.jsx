import { useActionState } from 'react';

/**
 * 🛠 Task A: useActionState; uncontrolled input name="email" labelled "Email";
 * "Subscribe" / "Subscribing..." (disabled); success <p>Subscribed email!</p>; failure <p role="alert">.
 */
export default function NewsletterForm({ subscribe }) {
  return (
    <form>
      <label>
        Email <input />
      </label>
      <button type="submit">Subscribe</button>
    </form>
  );
}

void useActionState; // delete once used
