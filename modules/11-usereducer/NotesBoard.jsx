import { useReducer, useState } from 'react';
import { notesReducer } from './notesReducer.js';

// This component is correct. The bugs are in notesReducer.js.
let nextId = 1;

export default function NotesBoard() {
  const [state, dispatch] = useReducer(notesReducer, { notes: [] });
  const [text, setText] = useState('');

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch({ type: 'note_added', id: nextId++, text });
          setText('');
        }}
      >
        <label>
          Note <input value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <button type="submit">Add note</button>
      </form>
      <ul>
        {state.notes.map((note) => (
          <li key={note.id}>
            {note.pinned && '📌 '}
            {note.text}
            <button onClick={() => dispatch({ type: 'note_pinned', id: note.id })}>
              {note.pinned ? 'Unpin' : 'Pin'} {note.text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
