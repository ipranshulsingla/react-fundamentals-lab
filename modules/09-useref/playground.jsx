import DelayedSend from './DelayedSend.jsx';
import SearchBox from './SearchBox.jsx';

export default function Playground() {
  return (
    <>
      <h3>SearchBox (press "/" anywhere)</h3>
      <SearchBox />
      <h3>DelayedSend (click, then keep typing)</h3>
      <DelayedSend onSend={(t) => alert(`Sent: ${t}`)} />
    </>
  );
}
