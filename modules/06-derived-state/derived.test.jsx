import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readSource } from '../../scripts/source.js';
import FilterableProductList from './FilterableProductList.jsx';
import ItemPicker from './ItemPicker.jsx';

const products = [
  { id: 1, name: 'Apple', price: 1, inStock: true },
  { id: 2, name: 'Pineapple', price: 3, inStock: false },
  { id: 3, name: 'Banana', price: 2, inStock: true },
  { id: 4, name: 'Cherry', price: 5, inStock: false },
];

const names = () => screen.queryAllByRole('listitem').map((li) => li.textContent);

describe('FilterableProductList', () => {
  it('shows every product as "name — $price" at first', () => {
    render(<FilterableProductList products={products} />);
    expect(names()).toEqual(['Apple — $1', 'Pineapple — $3', 'Banana — $2', 'Cherry — $5']);
    expect(screen.getByText('Showing 4 of 4')).toBeInTheDocument();
  });

  it('filters by name, case-insensitively', async () => {
    render(<FilterableProductList products={products} />);
    await userEvent.type(screen.getByLabelText('Search'), 'APPLE');
    expect(names()).toEqual(['Apple — $1', 'Pineapple — $3']);
    expect(screen.getByText('Showing 2 of 4')).toBeInTheDocument();
  });

  it('combines search with "In stock only"', async () => {
    render(<FilterableProductList products={products} />);
    await userEvent.click(screen.getByLabelText('In stock only'));
    expect(names()).toEqual(['Apple — $1', 'Banana — $2']);
    await userEvent.type(screen.getByLabelText('Search'), 'apple');
    expect(names()).toEqual(['Apple — $1']);
  });

  it('shows "No products found" and no list when nothing matches', async () => {
    render(<FilterableProductList products={products} />);
    await userEvent.type(screen.getByLabelText('Search'), 'zzz');
    expect(screen.getByText('No products found')).toBeInTheDocument();
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByText('Showing 0 of 4')).toBeInTheDocument();
  });

  it('reflects new products from the parent immediately (because it is derived)', () => {
    const { rerender } = render(<FilterableProductList products={products} />);
    rerender(<FilterableProductList products={[...products, { id: 5, name: 'Date', price: 4, inStock: true }]} />);
    expect(names()).toContain('Date — $4');
  });

  it('follows the rules: no useEffect, at most two useState calls', () => {
    const src = readSource('06-derived-state', 'FilterableProductList.jsx').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(src).not.toMatch(/useEffect\s*\(/);
    expect((src.match(/useState\s*\(/g) || []).length).toBeLessThanOrEqual(2);
  });
});

describe('ItemPicker', () => {
  const items = [
    { id: 'a', name: 'Alpha' },
    { id: 'b', name: 'Beta' },
  ];

  it('shows the picked item', async () => {
    render(<ItemPicker items={items} />);
    expect(screen.getByText('Pick an item')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Beta' }));
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Beta');
  });

  it('shows the NEW name when the parent renames the selected item', async () => {
    const { rerender } = render(<ItemPicker items={items} />);
    await userEvent.click(screen.getByRole('button', { name: 'Beta' }));
    rerender(<ItemPicker items={[items[0], { id: 'b', name: 'Beta (renamed)' }]} />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Beta (renamed)');
  });

  it('goes back to "Pick an item" if the selected item disappears', async () => {
    const { rerender } = render(<ItemPicker items={items} />);
    await userEvent.click(screen.getByRole('button', { name: 'Beta' }));
    rerender(<ItemPicker items={[items[0]]} />);
    expect(screen.getByText('Pick an item')).toBeInTheDocument();
  });
});
