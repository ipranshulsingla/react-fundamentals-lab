import { useState } from 'react';

/**
 * Task B: should send the text that is in the box WHEN THE TIMER FIRES. It doesn't. Fix it with a ref.
 */
export default function DelayedSend({ onSend }) {
  const [text, setText] = useState('');

  function handleClick() {
    setTimeout(() => {
      onSend(text);
    }, 3000);
  }

  return (
    <div>
      <label>
        Message <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <button onClick={handleClick}>Send in 3s</button>
    </div>
  );
}
