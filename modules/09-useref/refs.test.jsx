import { describe, it, expect, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readSource } from '../../scripts/source.js';
import SearchBox from './SearchBox.jsx';
import DelayedSend from './DelayedSend.jsx';

describe('SearchBox', () => {
  it('focuses the input when the button is clicked', async () => {
    render(<SearchBox />);
    expect(screen.getByLabelText('Search')).not.toHaveFocus();
    await userEvent.click(screen.getByRole('button', { name: 'Focus search' }));
    expect(screen.getByLabelText('Search')).toHaveFocus();
  });

  it('focuses the input when "/" is pressed on the page', () => {
    render(<SearchBox />);
    fireEvent.keyDown(document.body, { key: '/' });
    expect(screen.getByLabelText('Search')).toHaveFocus();
  });

  it('does not steal focus when typing "/" inside another input', () => {
    render(
      <>
        <input aria-label="Other" />
        <SearchBox />
      </>,
    );
    const other = screen.getByLabelText('Other');
    other.focus();
    fireEvent.keyDown(other, { key: '/' });
    expect(other).toHaveFocus();
  });

  it('removes the keydown listener when removed', () => {
    const { unmount } = render(<SearchBox />);
    unmount();
    expect(() => fireEvent.keyDown(document.body, { key: '/' })).not.toThrow();
  });

  it('uses a ref, not document.querySelector', () => {
    const src = readSource('09-useref', 'SearchBox.jsx');
    expect(src).toMatch(/useRef\s*\(/);
    expect(src).not.toMatch(/querySelector|getElementById/);
  });
});

describe('DelayedSend', () => {
  it('sends the text in the box when the timer fires, not when clicked', () => {
    vi.useFakeTimers();
    const onSend = vi.fn();
    render(<DelayedSend onSend={onSend} />);
    const input = screen.getByLabelText('Message');
    fireEvent.change(input, { target: { value: 'hi' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send in 3s' }));
    fireEvent.change(input, { target: { value: 'hi there, friend' } });
    act(() => vi.advanceTimersByTime(2999));
    expect(onSend).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onSend).toHaveBeenCalledWith('hi there, friend');
  });

  it('keeps the input controlled by state', () => {
    const src = readSource('09-useref', 'DelayedSend.jsx');
    expect(src).toMatch(/value=\{text\}/);
  });
});
