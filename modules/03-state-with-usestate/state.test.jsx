import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readSource } from '../../scripts/source.js';
import Counter from './Counter.jsx';
import TripleIncrement from './TripleIncrement.jsx';
import NameEditor from './NameEditor.jsx';

const btn = (name) => screen.getByRole('button', { name });

describe('Counter', () => {
  it('starts at 0 by default', () => {
    render(<Counter />);
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  it('starts at the initial prop', () => {
    render(<Counter initial={5} />);
    expect(screen.getByText('Count: 5')).toBeInTheDocument();
  });

  it('increments and decrements', async () => {
    render(<Counter />);
    await userEvent.click(btn('+'));
    await userEvent.click(btn('+'));
    await userEvent.click(btn('-'));
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });

  it('resets back to the initial value', async () => {
    render(<Counter initial={2} />);
    await userEvent.click(btn('+'));
    await userEvent.click(btn('Reset'));
    expect(screen.getByText('Count: 2')).toBeInTheDocument();
  });

  it('never goes below zero, and "-" is disabled at zero', async () => {
    render(<Counter initial={1} />);
    expect(btn('-')).toBeEnabled();
    await userEvent.click(btn('-'));
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
    expect(btn('-')).toBeDisabled();
  });
});

describe('TripleIncrement', () => {
  it('adds 3 per click', async () => {
    render(<TripleIncrement />);
    await userEvent.click(btn('+3'));
    expect(screen.getByText('Total: 3')).toBeInTheDocument();
    await userEvent.click(btn('+3'));
    expect(screen.getByText('Total: 6')).toBeInTheDocument();
  });

  it('still calls addOne() three times (fix addOne, not handleClick)', () => {
    const src = readSource('03-state-with-usestate', 'TripleIncrement.jsx');
    expect(src.match(/addOne\(\);/g)).toHaveLength(3);
  });
});

describe('NameEditor', () => {
  it('updates the greeting as you type', async () => {
    render(<NameEditor />);
    await userEvent.type(screen.getByLabelText('First name'), 'Ada');
    await userEvent.type(screen.getByLabelText('Last name'), 'Lovelace');
    expect(screen.getByText('Hello, Ada Lovelace')).toBeInTheDocument();
  });

  it('keeps the other field when one changes', async () => {
    render(<NameEditor />);
    await userEvent.type(screen.getByLabelText('Last name'), 'Hopper');
    await userEvent.type(screen.getByLabelText('First name'), 'Grace');
    expect(screen.getByLabelText('Last name')).toHaveValue('Hopper');
    expect(screen.getByText('Hello, Grace Hopper')).toBeInTheDocument();
  });
});
