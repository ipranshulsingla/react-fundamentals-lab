/**
 * Task C: 🐞 there are two bugs in this reducer. NotesBoard.jsx is fine.
 * State: { notes: [{ id, text, pinned }] }
 */
export function notesReducer(state, action) {
  switch (action.type) {
    case 'note_added': {
      state.notes.push({ id: action.id, text: action.text, pinned: false });
      return state;
    }
    case 'note_pinned': {
      return {
        ...state,
        notes: state.notes.map((note) => (note.id === action.id ? { ...note, pinned: !note.pinned } : { ...note, pinned: false })),
      };
    }
    case 'note_deleted': {
      return { ...state, notes: state.notes.filter((note) => note.id !== action.id) };
    }
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}
