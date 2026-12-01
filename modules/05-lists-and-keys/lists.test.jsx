import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReorderableList from './ReorderableList.jsx';
import TodoList from './TodoList.jsx';

describe('ReorderableList', () => {
  it('keeps each typed note next to its own item after reversing', async () => {
    render(<ReorderableList />);
    await userEvent.type(screen.getByLabelText('Milk'), 'semi-skimmed');
    await userEvent.click(screen.getByRole('button', { name: 'Reverse' }));

    const rows = screen.getAllByRole('listitem');
    expect(rows[2]).toHaveTextContent('Milk');
    expect(screen.getByLabelText('Milk')).toHaveValue('semi-skimmed');
    expect(screen.getByLabelText('Bread')).toHaveValue('');
  });

  it('does not throw away the rows on re-render (notes survive two reverses)', async () => {
    render(<ReorderableList />);
    await userEvent.type(screen.getByLabelText('Eggs'), 'a dozen');
    await userEvent.click(screen.getByRole('button', { name: 'Reverse' }));
    await userEvent.click(screen.getByRole('button', { name: 'Reverse' }));
    expect(screen.getByLabelText('Eggs')).toHaveValue('a dozen');
  });
});

async function add(text) {
  await userEvent.type(screen.getByLabelText('New todo'), text);
  await userEvent.click(screen.getByRole('button', { name: 'Add' }));
}

describe('TodoList', () => {
  it('adds todos with trimmed text and clears the input', async () => {
    render(<TodoList />);
    await add('  Learn keys  ');
    await add('Learn effects');
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Learn keys');
    expect(screen.getByLabelText('New todo')).toHaveValue('');
  });

  it('ignores blank todos', async () => {
    render(<TodoList />);
    await add('   ');
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('toggles done with the checkbox and marks the <li>', async () => {
    render(<TodoList />);
    await add('Write tests');
    const checkbox = screen.getByLabelText('Write tests');
    expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(screen.getByRole('listitem')).toHaveClass('done');
    await userEvent.click(checkbox);
    expect(screen.getByRole('listitem')).not.toHaveClass('done');
  });

  it('deletes the right todo', async () => {
    render(<TodoList />);
    await add('One');
    await add('Two');
    await add('Three');
    const two = screen.getAllByRole('listitem')[1];
    await userEvent.click(within(two).getByRole('button', { name: 'Delete' }));
    const texts = screen.getAllByRole('listitem').map((li) => li.textContent);
    expect(texts.join('|')).toMatch(/One.*\|.*Three/);
    expect(texts.join('|')).not.toMatch(/Two/);
  });

  it('counts items left', async () => {
    render(<TodoList />);
    expect(screen.getByText('0 items left')).toBeInTheDocument();
    await add('A');
    expect(screen.getByText('1 item left')).toBeInTheDocument();
    await add('B');
    await userEvent.click(screen.getByLabelText('A'));
    expect(screen.getByText('1 item left')).toBeInTheDocument();
    await userEvent.click(screen.getByLabelText('A'));
    expect(screen.getByText('2 items left')).toBeInTheDocument();
  });

  it('keeps a checked item checked when an item above it is deleted (stable keys)', async () => {
    render(<TodoList />);
    await add('First');
    await add('Second');
    await userEvent.click(screen.getByLabelText('Second'));
    await userEvent.click(within(screen.getAllByRole('listitem')[0]).getByRole('button', { name: 'Delete' }));
    expect(screen.getByLabelText('Second')).toBeChecked();
  });
});
