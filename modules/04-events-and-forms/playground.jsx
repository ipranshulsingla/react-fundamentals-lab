import SignupForm from './SignupForm.jsx';
import TaskRow from './TaskRow.jsx';

export default function Playground() {
  return (
    <>
      <SignupForm onSubmit={(data) => alert(JSON.stringify(data))} />
      <ul>
        <TaskRow title="Click me to open" onOpen={() => alert('open')} onDelete={() => alert('delete')} />
      </ul>
    </>
  );
}
