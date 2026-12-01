import ConfirmDelete from './ConfirmDelete.jsx';

export default function Playground() {
  return (
    <>
      <style>{`.overlay{position:fixed;inset:0;background:#0008;display:grid;place-items:center}.overlay [role=dialog]{background:Canvas;color:CanvasText;padding:24px;border-radius:12px;min-width:300px}`}</style>
      <ConfirmDelete onConfirm={() => alert('Deleted!')} />
    </>
  );
}
