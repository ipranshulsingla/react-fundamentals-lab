import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SignupForm from './SignupForm.jsx';
import TaskRow from './TaskRow.jsx';

const email = () => screen.getByLabelText('Email');
const password = () => screen.getByLabelText('Password');
const submit = () => screen.getByRole('button', { name: 'Sign up' });

describe('SignupForm', () => {
  it('has labelled, controlled inputs that show what you type', async () => {
    render(<SignupForm onSubmit={() => {}} />);
    await userEvent.type(email(), 'ada@example.com');
    await userEvent.type(password(), 'secret123');
    expect(email()).toHaveValue('ada@example.com');
    expect(password()).toHaveValue('secret123');
  });

  it('hides the password by default and shows it when "Show password" is checked', async () => {
    render(<SignupForm onSubmit={() => {}} />);
    expect(password()).toHaveAttribute('type', 'password');
    await userEvent.click(screen.getByLabelText('Show password'));
    expect(password()).toHaveAttribute('type', 'text');
    await userEvent.click(screen.getByLabelText('Show password'));
    expect(password()).toHaveAttribute('type', 'password');
  });

  it('warns about short passwords only once something is typed', async () => {
    render(<SignupForm onSubmit={() => {}} />);
    expect(screen.queryByRole('alert')).toBeNull();
    await userEvent.type(password(), 'abc');
    expect(screen.getByRole('alert')).toHaveTextContent('Password must be at least 8 characters');
    await userEvent.type(password(), 'defgh');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('disables "Sign up" until the email has @ and the password is 8+ chars', async () => {
    render(<SignupForm onSubmit={() => {}} />);
    expect(submit()).toBeDisabled();
    await userEvent.type(email(), 'ada');
    await userEvent.type(password(), 'longenough');
    expect(submit()).toBeDisabled();
    await userEvent.type(email(), '@example.com');
    expect(submit()).toBeEnabled();
  });

  it('submits { email, password } without reloading, then clears the form', async () => {
    const onSubmit = vi.fn();
    render(<SignupForm onSubmit={onSubmit} />);
    await userEvent.type(email(), 'ada@example.com');
    await userEvent.type(password(), 'secret123');
    await userEvent.click(submit());
    expect(onSubmit).toHaveBeenCalledWith({ email: 'ada@example.com', password: 'secret123' });
    expect(email()).toHaveValue('');
    expect(password()).toHaveValue('');
  });

  it('calls preventDefault on the submit event', async () => {
    render(<SignupForm onSubmit={() => {}} />);
    await userEvent.type(email(), 'a@b.co');
    await userEvent.type(password(), '12345678');
    const form = submit().closest('form');
    let prevented = null;
    form.addEventListener('submit', (e) => {
      // React's handler runs before this one returns to the browser.
      queueMicrotask(() => (prevented = e.defaultPrevented));
    });
    await userEvent.click(submit());
    await Promise.resolve();
    expect(prevented).toBe(true);
  });
});

describe('TaskRow', () => {
  it('calls onOpen when the row is clicked', async () => {
    const onOpen = vi.fn();
    render(<ul><TaskRow title="Write tests" onOpen={onOpen} onDelete={() => {}} /></ul>);
    await userEvent.click(screen.getByText('Write tests'));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it('calls only onDelete when Delete is clicked (the click must not bubble to the row)', async () => {
    const onOpen = vi.fn();
    const onDelete = vi.fn();
    render(<ul><TaskRow title="Write tests" onOpen={onOpen} onDelete={onDelete} /></ul>);
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onOpen).not.toHaveBeenCalled();
  });
});
