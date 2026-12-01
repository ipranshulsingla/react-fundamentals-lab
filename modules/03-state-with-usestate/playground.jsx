import Counter from './Counter.jsx';
import NameEditor from './NameEditor.jsx';
import TripleIncrement from './TripleIncrement.jsx';

export default function Playground() {
  return (
    <>
      <h3>Counter</h3>
      <Counter initial={2} />
      <h3>TripleIncrement</h3>
      <TripleIncrement />
      <h3>NameEditor</h3>
      <NameEditor />
    </>
  );
}
