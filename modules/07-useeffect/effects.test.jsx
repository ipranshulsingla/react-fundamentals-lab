import { describe, it, expect, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import ClickTitle from './ClickTitle.jsx';
import Stopwatch from './Stopwatch.jsx';
import WindowWidth from './WindowWidth.jsx';

const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
const tick = (ms) => act(() => vi.advanceTimersByTime(ms));

describe('ClickTitle', () => {
  it('syncs document.title with the click count', () => {
    render(<ClickTitle />);
    expect(document.title).toBe('Clicked 0 times');
    click('Click me');
    click('Click me');
    expect(document.title).toBe('Clicked 2 times');
  });

  it('restores the previous title when removed', () => {
    document.title = 'My App';
    const { unmount } = render(<ClickTitle />);
    click('Click me');
    unmount();
    expect(document.title).toBe('My App');
  });
});

describe('Stopwatch', () => {
  it('starts at 0.0s and counts tenths of a second while running', () => {
    vi.useFakeTimers();
    render(<Stopwatch />);
    expect(screen.getByText('0.0s')).toBeInTheDocument();
    click('Start');
    tick(1500);
    expect(screen.getByText('1.5s')).toBeInTheDocument();
  });

  it('toggles Start/Stop and pauses when stopped', () => {
    vi.useFakeTimers();
    render(<Stopwatch />);
    click('Start');
    tick(500);
    click('Stop');
    tick(2000);
    expect(screen.getByText('0.5s')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
    click('Start');
    tick(300);
    expect(screen.getByText('0.8s')).toBeInTheDocument();
  });

  it('resets to 0.0s and stops', () => {
    vi.useFakeTimers();
    render(<Stopwatch />);
    click('Start');
    tick(700);
    click('Reset');
    tick(1000);
    expect(screen.getByText('0.0s')).toBeInTheDocument();
  });

  it('never runs more than one interval at a time', () => {
    vi.useFakeTimers();
    render(<Stopwatch />);
    click('Start');
    tick(1000);
    expect(vi.getTimerCount()).toBe(1);
    click('Stop');
    expect(vi.getTimerCount()).toBe(0);
  });

  it('leaves no interval running after it is removed', () => {
    vi.useFakeTimers();
    const { unmount } = render(<Stopwatch />);
    click('Start');
    tick(200);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('WindowWidth', () => {
  it('shows the current width and follows resize events', () => {
    window.innerWidth = 1024;
    render(<WindowWidth />);
    expect(screen.getByText('Width: 1024px')).toBeInTheDocument();
    act(() => {
      window.innerWidth = 500;
      window.dispatchEvent(new Event('resize'));
    });
    expect(screen.getByText('Width: 500px')).toBeInTheDocument();
  });

  it('removes the same resize listener it added when removed', () => {
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<WindowWidth />);
    const added = add.mock.calls.filter(([type]) => type === 'resize').map(([, fn]) => fn);
    expect(added.length).toBeGreaterThan(0);
    unmount();
    const removed = remove.mock.calls.filter(([type]) => type === 'resize').map(([, fn]) => fn);
    for (const fn of added) expect(removed).toContain(fn);
  });
});
