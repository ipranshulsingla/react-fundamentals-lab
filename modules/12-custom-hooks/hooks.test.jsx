import { describe, it, expect, vi } from 'vitest';
import { act, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLocalStorage } from './useLocalStorage.js';
import { useDebounce } from './useDebounce.js';
import TwoCounters from './TwoCounters.jsx';

describe('useLocalStorage', () => {
  it('uses initialValue when nothing is stored', () => {
    const { result } = renderHook(() => useLocalStorage('name', 'Ada'));
    expect(result.current[0]).toBe('Ada');
  });

  it('reads an existing stored value (as JSON)', () => {
    localStorage.setItem('prefs', JSON.stringify({ dark: true }));
    const { result } = renderHook(() => useLocalStorage('prefs', { dark: false }));
    expect(result.current[0]).toEqual({ dark: true });
  });

  it('updates the value and saves it as JSON', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0));
    act(() => result.current[1](5));
    expect(result.current[0]).toBe(5);
    expect(localStorage.getItem('count')).toBe('5');
  });

  it('supports updater functions based on the latest value', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0));
    act(() => {
      result.current[1]((n) => n + 1);
      result.current[1]((n) => n + 1);
    });
    expect(result.current[0]).toBe(2);
    expect(localStorage.getItem('count')).toBe('2');
  });

  it('survives a "page reload" (a fresh mount reads what was saved)', () => {
    const first = renderHook(() => useLocalStorage('todo', []));
    act(() => first.result.current[1](['learn hooks']));
    first.unmount();
    const second = renderHook(() => useLocalStorage('todo', []));
    expect(second.result.current[0]).toEqual(['learn hooks']);
  });

  it('falls back to initialValue on invalid JSON', () => {
    localStorage.setItem('broken', '{not json');
    const { result } = renderHook(() => useLocalStorage('broken', 'fallback'));
    expect(result.current[0]).toBe('fallback');
  });
});

describe('useDebounce', () => {
  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('a', 300));
    expect(result.current).toBe('a');
  });

  it('only updates after the value stops changing for the delay', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(({ v }) => useDebounce(v, 300), { initialProps: { v: 'a' } });
    rerender({ v: 'ab' });
    act(() => vi.advanceTimersByTime(200));
    rerender({ v: 'abc' });
    act(() => vi.advanceTimersByTime(200));
    expect(result.current).toBe('a'); // still waiting: the timer restarted
    act(() => vi.advanceTimersByTime(100));
    expect(result.current).toBe('abc');
  });

  it('cleans up the pending timer on unmount', () => {
    vi.useFakeTimers();
    const { rerender, unmount } = renderHook(({ v }) => useDebounce(v, 300), { initialProps: { v: 'a' } });
    rerender({ v: 'b' });
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('useCounter (debug)', () => {
  it('gives each component its own counter', async () => {
    render(<TwoCounters />);
    await userEvent.click(screen.getByRole('button', { name: 'Add to Apples' }));
    await userEvent.click(screen.getByRole('button', { name: 'Add to Apples' }));
    await userEvent.click(screen.getByRole('button', { name: 'Add to Pears' }));
    expect(screen.getByText(/^Apples:/)).toHaveTextContent('Apples: 2');
    expect(screen.getByText(/^Pears:/)).toHaveTextContent('Pears: 1');
  });

  it('starts from zero every time it is mounted', () => {
    render(<TwoCounters />);
    expect(screen.getByText(/^Apples:/)).toHaveTextContent('Apples: 0');
  });
});
