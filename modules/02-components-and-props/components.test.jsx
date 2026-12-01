import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from './Button.jsx';
import Card from './Card.jsx';
import ProfileCard from './ProfileCard.jsx';

describe('Button', () => {
  it('renders a real <button type="button"> with its children as text', () => {
    render(<Button>Save</Button>);
    const btn = screen.getByRole('button', { name: 'Save' });
    expect(btn).toHaveAttribute('type', 'button');
  });

  it('defaults to the primary variant', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn', 'btn-primary');
  });

  it('uses the given variant', () => {
    render(<Button variant="danger">Delete</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn', 'btn-danger');
    expect(screen.getByRole('button')).not.toHaveClass('btn-primary');
  });

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('forwards disabled (and a disabled button cannot be clicked)', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick} disabled>Go</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('can render elements as children, not only text', () => {
    render(<Button><strong>Bold</strong> move</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Bold move');
    expect(screen.getByText('Bold').tagName).toBe('STRONG');
  });
});

describe('Card', () => {
  it('renders a section.card with the title in an h3', () => {
    const { container } = render(<Card title="Profile">body</Card>);
    expect(container.firstChild.tagName).toBe('SECTION');
    expect(container.firstChild).toHaveClass('card');
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Profile');
  });

  it('puts children inside .card-body', () => {
    const { container } = render(
      <Card title="T">
        <p>First</p>
        <p>Second</p>
      </Card>,
    );
    const body = container.querySelector('.card-body');
    expect(body).not.toBeNull();
    expect(body.querySelectorAll('p')).toHaveLength(2);
  });

  it('renders the footer only when given', () => {
    const { container, rerender } = render(<Card title="T">x</Card>);
    expect(container.querySelector('footer')).toBeNull();
    rerender(<Card title="T" footer={<a href="/edit">Edit</a>}>x</Card>);
    expect(container.querySelector('footer')).toContainElement(screen.getByRole('link', { name: 'Edit' }));
  });
});

describe('ProfileCard', () => {
  it('is built from Card: title, role in a <p>, footer button', () => {
    const { container } = render(<ProfileCard name="Ada" role="Engineer" onMessage={() => {}} />);
    expect(container.querySelector('section.card h3')).toHaveTextContent('Ada');
    expect(container.querySelector('.card-body p')).toHaveTextContent('Engineer');
    const btn = screen.getByRole('button', { name: 'Message Ada' });
    expect(container.querySelector('footer')).toContainElement(btn);
    expect(btn).toHaveClass('btn', 'btn-secondary');
  });

  it('calls onMessage with the name (not the click event)', async () => {
    const onMessage = vi.fn();
    render(<ProfileCard name="Grace" role="Admiral" onMessage={onMessage} />);
    await userEvent.click(screen.getByRole('button', { name: 'Message Grace' }));
    expect(onMessage).toHaveBeenCalledWith('Grace');
  });
});
