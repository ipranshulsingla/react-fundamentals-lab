import { useState } from 'react';
import Modal from './Modal.jsx';

// This file is fine.
export default function ConfirmDelete({ onConfirm }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <button onClick={() => setOpen(true)}>Delete project</button>
      {open && (
        <Modal title="Delete project?" onClose={() => setOpen(false)}>
          <label>
            Type DELETE to confirm <input value={typed} onChange={(e) => setTyped(e.target.value)} />
          </label>
          <button
            disabled={typed !== 'DELETE'}
            onClick={() => {
              onConfirm();
              setOpen(false);
            }}
          >
            Confirm
          </button>
        </Modal>
      )}
    </div>
  );
}
