import Button from './Button.jsx';
import ProfileCard from './ProfileCard.jsx';

export default function Playground() {
  return (
    <>
      <p>
        <Button onClick={() => alert('primary')}>Primary</Button> <Button variant="secondary">Secondary</Button>{' '}
        <Button variant="danger" disabled>Disabled danger</Button>
      </p>
      <ProfileCard name="Ada" role="Engineer" onMessage={(n) => alert(`Messaging ${n}`)} />
    </>
  );
}
