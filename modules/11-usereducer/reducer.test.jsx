import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { cartReducer, getTotal } from './cartReducer.js';
import { notesReducer } from './notesReducer.js';
import ShoppingCart from './ShoppingCart.jsx';
import NotesBoard from './NotesBoard.jsx';

const apple = { id: 'a', name: 'Apple', price: 0.5 };
const bread = { id: 'b', name: 'Bread', price: 2.25 };

/** Deep-freezes an object so any mutation throws in strict mode (ES modules are strict). */
function freeze(obj) {
  Object.values(obj).forEach((v) => typeof v === 'object' && v !== null && freeze(v));
  return Object.freeze(obj);
}

describe('cartReducer (pure function, no React)', () => {
  const empty = freeze({ items: [] });

  it('adds a new product with quantity 1', () => {
    const next = cartReducer(empty, { type: 'item_added', product: apple });
    expect(next.items).toEqual([{ ...apple, quantity: 1 }]);
  });

  it('increments quantity when the product is already in the cart', () => {
    const one = freeze(cartReducer(empty, { type: 'item_added', product: apple }));
    const two = cartReducer(one, { type: 'item_added', product: apple });
    expect(two.items).toEqual([{ ...apple, quantity: 2 }]);
  });

  it('removes an item', () => {
    const state = freeze({ items: [{ ...apple, quantity: 1 }, { ...bread, quantity: 2 }] });
    expect(cartReducer(state, { type: 'item_removed', id: 'a' }).items).toEqual([{ ...bread, quantity: 2 }]);
  });

  it('changes quantity, and removes the item at 0 or below', () => {
    const state = freeze({ items: [{ ...apple, quantity: 1 }, { ...bread, quantity: 2 }] });
    expect(cartReducer(state, { type: 'quantity_changed', id: 'b', quantity: 5 }).items[1].quantity).toBe(5);
    expect(cartReducer(state, { type: 'quantity_changed', id: 'b', quantity: 0 }).items).toHaveLength(1);
  });

  it('clears the cart', () => {
    const state = freeze({ items: [{ ...apple, quantity: 1 }] });
    expect(cartReducer(state, { type: 'cart_cleared' }).items).toEqual([]);
  });

  it('never mutates (state is deeply frozen in these tests, so mutation throws)', () => {
    const state = freeze({ items: [{ ...apple, quantity: 1 }] });
    expect(() => cartReducer(state, { type: 'item_added', product: apple })).not.toThrow();
    expect(() => cartReducer(state, { type: 'item_added', product: bread })).not.toThrow();
    expect(() => cartReducer(state, { type: 'quantity_changed', id: 'a', quantity: 3 })).not.toThrow();
    expect(state.items[0].quantity).toBe(1);
  });

  it('throws on unknown actions', () => {
    expect(() => cartReducer(empty, { type: 'nope' })).toThrow('Unknown action: nope');
  });

  it('getTotal sums price × quantity', () => {
    expect(getTotal({ items: [] })).toBe(0);
    expect(getTotal({ items: [{ ...apple, quantity: 3 }, { ...bread, quantity: 2 }] })).toBe(6);
  });
});

describe('ShoppingCart', () => {
  const total = () => screen.getByText(/^Total:/);

  it('adds products and shows lines and total', async () => {
    render(<ShoppingCart products={[apple, bread]} />);
    expect(total()).toHaveTextContent('Total: $0.00');
    await userEvent.click(screen.getByRole('button', { name: 'Add Apple' }));
    await userEvent.click(screen.getByRole('button', { name: 'Add Apple' }));
    await userEvent.click(screen.getByRole('button', { name: 'Add Bread' }));
    const lines = screen.getAllByRole('listitem');
    expect(lines[0]).toHaveTextContent('Apple × 2');
    expect(lines[1]).toHaveTextContent('Bread × 1');
    expect(total()).toHaveTextContent('Total: $3.25');
  });

  it('increases, decreases, removes and clears', async () => {
    render(<ShoppingCart products={[apple, bread]} />);
    await userEvent.click(screen.getByRole('button', { name: 'Add Apple' }));
    await userEvent.click(screen.getByRole('button', { name: 'Add Bread' }));
    await userEvent.click(screen.getByRole('button', { name: 'Increase Apple' }));
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Apple × 2');
    await userEvent.click(screen.getByRole('button', { name: 'Decrease Apple' }));
    await userEvent.click(screen.getByRole('button', { name: 'Decrease Apple' }));
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    await userEvent.click(screen.getByRole('button', { name: 'Remove Bread' }));
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
    await userEvent.click(screen.getByRole('button', { name: 'Add Bread' }));
    await userEvent.click(screen.getByRole('button', { name: 'Clear cart' }));
    expect(total()).toHaveTextContent('Total: $0.00');
  });
});

describe('notesReducer (debug)', () => {
  it('returns a NEW state object when a note is added, without mutating', () => {
    const state = freeze({ notes: [] });
    let next;
    expect(() => (next = notesReducer(state, { type: 'note_added', id: 1, text: 'hi' }))).not.toThrow();
    expect(next).not.toBe(state);
    expect(next.notes).toEqual([{ id: 1, text: 'hi', pinned: false }]);
  });

  it('pinning one note does not change the others', () => {
    const state = freeze({
      notes: [
        { id: 1, text: 'a', pinned: true },
        { id: 2, text: 'b', pinned: false },
      ],
    });
    const next = notesReducer(state, { type: 'note_pinned', id: 2 });
    expect(next.notes).toEqual([
      { id: 1, text: 'a', pinned: true },
      { id: 2, text: 'b', pinned: true },
    ]);
  });

  it('works in the real component', async () => {
    render(<NotesBoard />);
    await userEvent.type(screen.getByLabelText('Note'), 'first');
    await userEvent.click(screen.getByRole('button', { name: 'Add note' }));
    await userEvent.type(screen.getByLabelText('Note'), 'second');
    await userEvent.click(screen.getByRole('button', { name: 'Add note' }));
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    await userEvent.click(screen.getByRole('button', { name: 'Pin first' }));
    await userEvent.click(screen.getByRole('button', { name: 'Pin second' }));
    expect(screen.getByRole('button', { name: 'Unpin first' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Unpin second' })).toBeInTheDocument();
  });
});
