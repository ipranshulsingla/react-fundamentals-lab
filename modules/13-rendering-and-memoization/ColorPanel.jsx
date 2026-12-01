import { useState } from 'react';
import ExpensiveTree from './ExpensiveTree.jsx';

/**
 * 🐞 Task B: typing re-renders ExpensiveTree. Fix by moving state down. No memo/useMemo/useCallback.
 */
export default function ColorPanel() {
  const [color, setColor] = useState('red');

  return (
    <div>
      <label>
        Color <input value={color} onChange={(e) => setColor(e.target.value)} />
      </label>
      <div data-testid="preview" style={{ color }}>
        Preview
      </div>
      <ExpensiveTree />
    </div>
  );
}
