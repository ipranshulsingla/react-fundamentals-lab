import { useState } from 'react';
import FilterableProductList from './FilterableProductList.jsx';
import ItemPicker from './ItemPicker.jsx';

const products = [
  { id: 1, name: 'Apple', price: 1, inStock: true },
  { id: 2, name: 'Pineapple', price: 3, inStock: false },
  { id: 3, name: 'Banana', price: 2, inStock: true },
];

export default function Playground() {
  const [items, setItems] = useState([
    { id: 'a', name: 'Alpha' },
    { id: 'b', name: 'Beta' },
  ]);
  return (
    <>
      <FilterableProductList products={products} />
      <hr />
      <button onClick={() => setItems(items.map((i) => ({ ...i, name: i.name + '!' })))}>Rename all (parent)</button>
      <ItemPicker items={items} />
    </>
  );
}
