import { useState } from 'react';
import ClickTitle from './ClickTitle.jsx';
import Stopwatch from './Stopwatch.jsx';
import WindowWidth from './WindowWidth.jsx';

export default function Playground() {
  const [show, setShow] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Mount components (untick
        to test cleanup; watch the tab title)
      </label>
      {show && (
        <>
          <h3>ClickTitle</h3>
          <ClickTitle />
          <h3>Stopwatch</h3>
          <Stopwatch />
          <h3>WindowWidth (resize the window)</h3>
          <WindowWidth />
        </>
      )}
    </>
  );
}
