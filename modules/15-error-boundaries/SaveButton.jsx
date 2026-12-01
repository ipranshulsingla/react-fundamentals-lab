/**
 * 🐞 Task B: failures are silently lost. Show "Save failed: <message>", "Saved!", and "Saving..." states.
 */
export default function SaveButton({ save }) {
  function handleClick() {
    save();
  }

  return <button onClick={handleClick}>Save</button>;
}
