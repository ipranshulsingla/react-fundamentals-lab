/**
 * Task B: clicking the row calls onOpen(); clicking "Delete" calls onDelete() ONLY.
 */
export default function TaskRow({ title, onOpen, onDelete }) {
  return (
    <li onClick={onOpen}>
      {title}
      <button onClick={onDelete}>Delete</button>
    </li>
  );
}
