import { describe, it, expect, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import UserSection from './UserSection.jsx';
import Comments from './Comments.jsx';

function deferred() {
  let resolve;
  const promise = new Promise((res) => (resolve = res));
  return { promise, resolve };
}

describe('UserSection / UserCard', () => {
  it('shows the fallback, then the user', async () => {
    const d = deferred();
    await act(async () => render(<UserSection userPromise={d.promise} />));
    expect(screen.getByText('Loading user...')).toBeInTheDocument();
    await act(async () => d.resolve({ name: 'Ada', email: 'ada@example.com' }));
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Ada');
    expect(screen.getByText('ada@example.com')).toBeInTheDocument();
    expect(screen.queryByText('Loading user...')).toBeNull();
  });

  it('renders immediately-resolved data too', async () => {
    const promise = Promise.resolve({ name: 'Grace', email: 'g@example.com' });
    await act(async () => render(<UserSection userPromise={promise} />));
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Grace');
  });
});

describe('Comments (debug)', () => {
  const comments = { 1: [{ id: 'a', text: 'First!' }], 2: [{ id: 'b', text: 'Nice post' }] };

  it('fetches once and shows the comments', async () => {
    const fetchComments = vi.fn((postId) => new Promise((r) => setTimeout(() => r(comments[postId]), 10)));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    await act(async () => render(<Comments postId={1} fetchComments={fetchComments} />));
    expect(await screen.findByText('First!', {}, { timeout: 1000 })).toBeInTheDocument();
    expect(fetchComments).toHaveBeenCalledTimes(1);
  });

  it('fetches again when postId changes', async () => {
    const fetchComments = vi.fn((postId) => Promise.resolve(comments[postId]));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    let view;
    await act(async () => (view = render(<Comments postId={1} fetchComments={fetchComments} />)));
    await act(async () => view.rerender(<Comments postId={2} fetchComments={fetchComments} />));
    expect(await screen.findByText('Nice post')).toBeInTheDocument();
    expect(fetchComments).toHaveBeenCalledTimes(2);
  });
});
