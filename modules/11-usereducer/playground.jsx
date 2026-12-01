import NotesBoard from './NotesBoard.jsx';
import ShoppingCart from './ShoppingCart.jsx';

export default function Playground() {
  return (
    <>
      <h3>ShoppingCart</h3>
      <ShoppingCart
        products={[
          { id: 'a', name: 'Apple', price: 0.5 },
          { id: 'b', name: 'Bread', price: 2.25 },
        ]}
      />
      <h3>NotesBoard (buggy until you fix notesReducer)</h3>
      <NotesBoard />
    </>
  );
}
