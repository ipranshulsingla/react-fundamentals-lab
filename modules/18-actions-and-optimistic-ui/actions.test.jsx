import { describe, it, expect, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readSource } from '../../scripts/source.js';
import NewsletterForm from './NewsletterForm.jsx';
import LikeButton from './LikeButton.jsx';

function deferred() {
  let resolve, reject;
  const promise = new Promise((res, rej) => ((resolve = res), (reject = rej)));
  return { promise, resolve, reject };
}

describe('NewsletterForm', () => {
  it('shows pending state, then success', async () => {
    const d = deferred();
    const subscribe = vi.fn(() => d.promise);
    render(<NewsletterForm subscribe={subscribe} />);
    await userEvent.type(screen.getByLabelText('Email'), 'ada@example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Subscribe' }));
    expect(screen.getByRole('button', { name: 'Subscribing...' })).toBeDisabled();
    expect(subscribe).toHaveBeenCalledWith('ada@example.com');
    await act(async () => d.resolve());
    expect(screen.getByText('Subscribed ada@example.com!')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeEnabled();
  });

  it('shows the error message on failure', async () => {
    const subscribe = vi.fn(() => Promise.reject(new Error('That email is already subscribed')));
    render(<NewsletterForm subscribe={subscribe} />);
    await userEvent.type(screen.getByLabelText('Email'), 'ada@example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Subscribe' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('That email is already subscribed');
  });

  it('uses an Action: no useState and no onSubmit', () => {
    const src = readSource('18-actions-and-optimistic-ui', 'NewsletterForm.jsx').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(src).toMatch(/useActionState\s*\(/);
    expect(src).not.toMatch(/useState\s*\(|onSubmit/);
  });
});

describe('LikeButton', () => {
  it('shows the new count immediately, before the server answers', async () => {
    const d = deferred();
    render(<LikeButton initialLikes={10} sendLike={() => d.promise} />);
    await userEvent.click(screen.getByRole('button', { name: '♥ 10' }));
    expect(screen.getByRole('button', { name: '♥ 11' })).toBeInTheDocument();
    await act(async () => d.resolve());
    expect(screen.getByRole('button', { name: '♥ 11' })).toBeInTheDocument();
  });

  it('rolls back and shows an error when the server fails', async () => {
    const d = deferred();
    render(<LikeButton initialLikes={10} sendLike={() => d.promise} />);
    await userEvent.click(screen.getByRole('button', { name: '♥ 10' }));
    expect(screen.getByRole('button', { name: '♥ 11' })).toBeInTheDocument();
    await act(async () => d.reject(new Error('500')));
    expect(screen.getByRole('button', { name: '♥ 10' })).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Could not like. Try again.');
  });

  it('uses useOptimistic', () => {
    expect(readSource('18-actions-and-optimistic-ui', 'LikeButton.jsx')).toMatch(/useOptimistic\s*\(/);
  });
});
