import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from './Modal.jsx';
import ConfirmDelete from './ConfirmDelete.jsx';

describe('Modal', () => {
  it('renders into document.body, not inside its parent', () => {
    const { container } = render(
      <div data-testid="parent">
        <Modal title="Hello" onClose={() => {}}>
          content
        </Modal>
      </div>,
    );
    const dialog = screen.getByRole('dialog');
    expect(container.contains(dialog)).toBe(false);
    expect(document.body.contains(dialog)).toBe(true);
  });

  it('is an accessible dialog labelled by its title', () => {
    render(<Modal title="Delete file?" onClose={() => {}}>x</Modal>);
    const dialog = screen.getByRole('dialog', { name: 'Delete file?' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  it('closes on Escape and on the Close button', async () => {
    const onClose = vi.fn();
    render(<Modal title="T" onClose={onClose}>x</Modal>);
    await userEvent.keyboard('{Escape}');
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('removes the Escape listener when unmounted', async () => {
    const onClose = vi.fn();
    const { unmount } = render(<Modal title="T" onClose={onClose}>x</Modal>);
    unmount();
    await userEvent.keyboard('{Escape}');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('moves focus to Close on open and restores it on close', async () => {
    render(<ConfirmDelete onConfirm={() => {}} />);
    const trigger = screen.getByRole('button', { name: 'Delete project' });
    await userEvent.click(trigger);
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it('closes when the overlay itself is clicked', async () => {
    const onClose = vi.fn();
    render(<Modal title="T" onClose={onClose}>x</Modal>);
    await userEvent.click(screen.getByTestId('overlay'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('ConfirmDelete (overlay bug)', () => {
  it('does NOT close when clicking or typing inside the dialog', async () => {
    const onConfirm = vi.fn();
    render(<ConfirmDelete onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
    await userEvent.click(screen.getByRole('heading', { name: 'Delete project?' }));
    await userEvent.type(screen.getByLabelText('Type DELETE to confirm'), 'DELETE');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
