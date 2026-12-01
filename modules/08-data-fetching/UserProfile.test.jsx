import { describe, it, expect, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UserProfile from './UserProfile.jsx';

/** A fake fetchUser whose responses we resolve/reject by hand, in any order. */
function controllableFetch() {
  const pending = [];
  const fetchUser = vi.fn(
    (id) =>
      new Promise((resolve, reject) => {
        pending.push({ id, resolve, reject });
      }),
  );
  const find = (id) => pending.filter((p) => p.id === id).at(-1);
  return {
    fetchUser,
    resolve: (id, user) => act(async () => find(id).resolve(user)),
    reject: (id, msg) => act(async () => find(id).reject(new Error(msg))),
  };
}

const ada = { id: 1, name: 'Ada Lovelace', email: 'ada@example.com' };
const grace = { id: 2, name: 'Grace Hopper', email: 'grace@example.com' };

describe('UserProfile', () => {
  it('shows Loading... and then the user', async () => {
    const api = controllableFetch();
    render(<UserProfile userId={1} fetchUser={api.fetchUser} />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(api.fetchUser).toHaveBeenCalledWith(1);
    await api.resolve(1, ada);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Ada Lovelace');
    expect(screen.getByText('ada@example.com')).toBeInTheDocument();
    expect(screen.queryByText('Loading...')).toBeNull();
  });

  it('shows an error with the message', async () => {
    const api = controllableFetch();
    render(<UserProfile userId={1} fetchUser={api.fetchUser} />);
    await api.reject(1, 'Network down');
    expect(screen.getByRole('alert')).toHaveTextContent('Error: Network down');
  });

  it('Retry fetches again and can succeed', async () => {
    const api = controllableFetch();
    render(<UserProfile userId={1} fetchUser={api.fetchUser} />);
    await api.reject(1, 'Network down');
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(api.fetchUser).toHaveBeenCalledTimes(2);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    await api.resolve(1, ada);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Ada Lovelace');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('fetches again with Loading... when userId changes', async () => {
    const api = controllableFetch();
    const { rerender } = render(<UserProfile userId={1} fetchUser={api.fetchUser} />);
    await api.resolve(1, ada);
    rerender(<UserProfile userId={2} fetchUser={api.fetchUser} />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    await api.resolve(2, grace);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Grace Hopper');
  });

  it('RACE: ignores a slow response for an old userId', async () => {
    const api = controllableFetch();
    const { rerender } = render(<UserProfile userId={1} fetchUser={api.fetchUser} />);
    rerender(<UserProfile userId={2} fetchUser={api.fetchUser} />);
    await api.resolve(2, grace); // the newer request answers first
    await api.resolve(1, ada); // the old, slow one answers last
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Grace Hopper');
  });

  it('RACE: an old request failing does not show an error for the new user', async () => {
    const api = controllableFetch();
    const { rerender } = render(<UserProfile userId={1} fetchUser={api.fetchUser} />);
    rerender(<UserProfile userId={2} fetchUser={api.fetchUser} />);
    await api.reject(1, 'old request failed');
    expect(screen.queryByRole('alert')).toBeNull();
    await api.resolve(2, grace);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Grace Hopper');
  });
});
