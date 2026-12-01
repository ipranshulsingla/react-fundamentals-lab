import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import RecipeApp from './RecipeApp.jsx';
import SearchBar from './SearchBar.jsx';
import { RECIPES } from './recipes.js';

const fresh = () => RECIPES.map((r) => ({ ...r }));
const titles = () => screen.queryAllByRole('listitem').map((li) => li.querySelector('span').textContent);
const star = (title) => screen.getByRole('button', { name: `Favorite ${title}` });

beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => {}));

describe('🐞 1: list is empty on load', () => {
  it('shows every recipe on load', () => {
    render(<RecipeApp initialRecipes={fresh()} />);
    expect(titles()).toEqual(['Tomato soup', 'Pasta carbonara', 'Banana bread', 'Pad thai']);
  });

  it('Delete removes only that recipe', () => {
    render(<RecipeApp initialRecipes={fresh()} />);
    const card = screen.getAllByRole('listitem')[1];
    fireEvent.click(within(card).getByRole('button', { name: 'Delete' }));
    expect(titles()).toEqual(['Tomato soup', 'Banana bread', 'Pad thai']);
  });
});

describe('🐞 2: favorites counter is stuck', () => {
  it('updates when recipes are starred and unstarred', () => {
    render(<RecipeApp initialRecipes={fresh()} />);
    expect(screen.getByText('Favorites: 1')).toBeInTheDocument();
    fireEvent.click(star('Pad thai'));
    expect(screen.getByText('Favorites: 2')).toBeInTheDocument();
    fireEvent.click(star('Tomato soup'));
    expect(screen.getByText('Favorites: 1')).toBeInTheDocument();
  });
});

describe('🐞 3: stars stay lit after "Clear favorites"', () => {
  it('turns every star off', () => {
    render(<RecipeApp initialRecipes={fresh()} />);
    fireEvent.click(star('Pad thai'));
    fireEvent.click(screen.getByRole('button', { name: 'Clear favorites' }));
    for (const r of RECIPES) expect(star(r.title)).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText('Favorites: 0')).toBeInTheDocument();
  });
});

describe('🐞 4: unsorting does not restore the order', () => {
  it('restores the original order after unticking Sort A–Z', () => {
    const initial = fresh();
    render(<RecipeApp initialRecipes={initial} />);
    const sort = screen.getByLabelText('Sort A–Z');
    fireEvent.click(sort);
    expect(titles()).toEqual(['Banana bread', 'Pad thai', 'Pasta carbonara', 'Tomato soup']);
    fireEvent.click(sort);
    expect(titles()).toEqual(['Tomato soup', 'Pasta carbonara', 'Banana bread', 'Pad thai']);
    expect(initial.map((r) => r.id)).toEqual([1, 2, 3, 4]); // nobody touched the caller's array either
  });
});

describe('🐞 5: search fires on every keystroke', () => {
  it('calls onSearch once, with the final text, after typing stops', () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    act(() => vi.advanceTimersByTime(300));
    onSearch.mockClear();
    const input = screen.getByLabelText('Search recipes');
    for (const value of ['p', 'pa', 'pas', 'past', 'pasta']) {
      fireEvent.change(input, { target: { value } });
      act(() => vi.advanceTimersByTime(100));
    }
    act(() => vi.advanceTimersByTime(300));
    expect(onSearch.mock.calls).toEqual([['pasta']]);
  });

  it('filters the list in the app after the delay', () => {
    vi.useFakeTimers();
    render(<RecipeApp initialRecipes={fresh()} />);
    fireEvent.change(screen.getByLabelText('Search recipes'), { target: { value: 'pa' } });
    act(() => vi.advanceTimersByTime(300));
    expect(titles()).toEqual(['Pasta carbonara', 'Pad thai']);
  });
});
