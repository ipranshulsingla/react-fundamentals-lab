import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import UserList from './UserList.jsx';

const users = [
  { id: 1, name: 'Ada', isAdmin: true },
  { id: 2, name: 'Linus', isAdmin: false },
  { id: 3, name: 'Grace', isAdmin: false },
];

describe('UserList', () => {
  it('shows a heading with the number of users', () => {
    render(<UserList users={users} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Users (3)');
  });

  it('renders one list item per user, in order', () => {
    render(<UserList users={users} />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveTextContent('Ada');
    expect(items[1]).toHaveTextContent('Linus');
    expect(items[2]).toHaveTextContent('Grace');
  });

  it('marks only admins with an "admin" badge', () => {
    render(<UserList users={users} />);
    const [ada, linus] = screen.getAllByRole('listitem');
    expect(within(ada).getByText('admin').tagName).toBe('SPAN');
    expect(within(linus).queryByText('admin')).toBeNull();
  });

  it('shows "No users yet" and no list when empty', () => {
    render(<UserList users={[]} />);
    expect(screen.getByText('No users yet')).toBeInTheDocument();
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Users (0)');
  });

  it('uses a Fragment: heading and list are direct siblings, no wrapper div', () => {
    const { container } = render(<UserList users={users} />);
    expect(container.firstChild.tagName).toBe('H2');
    expect(container.children).toHaveLength(2);
  });

  it('gives every item a key (React warns in the console otherwise)', () => {
    const errors = [];
    const original = console.error;
    console.error = (...args) => errors.push(args.join(' '));
    try {
      render(<UserList users={users} />);
    } finally {
      console.error = original;
    }
    expect(errors.join('\n')).not.toMatch(/unique "key" prop/);
  });
});
