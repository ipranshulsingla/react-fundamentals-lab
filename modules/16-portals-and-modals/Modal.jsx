/**
 * 🛠 Task A: portal into document.body; role="dialog", aria-modal, aria-labelledby → <h2>;
 * "Close" button; Escape closes; focus Close on open; restore focus on unmount.
 * 🐞 Task B: clicking INSIDE the dialog must not close it.
 */
export default function Modal({ title, onClose, children }) {
  return (
    <div data-testid="overlay" className="overlay" onClick={onClose}>
      <div>
        <h2>{title}</h2>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
