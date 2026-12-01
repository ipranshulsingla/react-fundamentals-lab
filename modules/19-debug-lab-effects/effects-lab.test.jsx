import { describe, it, expect, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import Greeting from './Greeting.jsx';
import SearchResults from './SearchResults.jsx';
import Ticker from './Ticker.jsx';
import ChatRoom from './ChatRoom.jsx';

describe('Bug 1: Greeting', () => {
  it('renders without an infinite loop', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<Greeting name="Ada" />);
    expect(screen.getByRole('heading')).toHaveTextContent('HELLO, ADA');
  });

  it('follows the name prop', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { rerender } = render(<Greeting name="Ada" />);
    rerender(<Greeting name="Grace" />);
    expect(screen.getByRole('heading')).toHaveTextContent('HELLO, GRACE');
  });
});

describe('Bug 2: SearchResults', () => {
  it('calls search once per query, not on every render', async () => {
    const search = vi.fn(async ({ query }) => [`${query} 1`, `${query} 2`]);
    const { rerender } = render(<SearchResults query="react" search={search} />);
    expect(await screen.findByText('react 1')).toBeInTheDocument();
    await act(async () => {});
    expect(search).toHaveBeenCalledTimes(1);
    expect(search).toHaveBeenCalledWith({ query: 'react', limit: 10 });

    rerender(<SearchResults query="hooks" search={search} />);
    expect(await screen.findByText('hooks 1')).toBeInTheDocument();
    await act(async () => {});
    expect(search).toHaveBeenCalledTimes(2);
  });
});

describe('Bug 3: Ticker', () => {
  it('keeps counting', () => {
    vi.useFakeTimers();
    render(<Ticker />);
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByText('Seconds on this page: 3')).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByText('Seconds on this page: 5')).toBeInTheDocument();
  });

  it('runs only one interval', () => {
    vi.useFakeTimers();
    render(<Ticker />);
    act(() => vi.advanceTimersByTime(3000));
    expect(vi.getTimerCount()).toBe(1);
  });
});

describe('Bug 4: ChatRoom', () => {
  function fakeServer() {
    const live = new Set();
    const createConnection = vi.fn((roomId) => {
      let handler = () => {};
      const conn = {
        roomId,
        onMessage: (fn) => (handler = fn),
        connect: () => live.add(conn),
        disconnect: () => live.delete(conn),
        receive: (msg) => handler(msg),
      };
      return conn;
    });
    const send = (roomId, msg) =>
      act(() => [...live].filter((c) => c.roomId === roomId).forEach((c) => c.receive(msg)));
    return { createConnection, live, send };
  }

  it('reconnects when the room changes, and only to the new room', () => {
    const server = fakeServer();
    const { rerender } = render(<ChatRoom roomId="general" createConnection={server.createConnection} />);
    server.send('general', 'hi from general');
    expect(screen.getByText('hi from general')).toBeInTheDocument();

    rerender(<ChatRoom roomId="random" createConnection={server.createConnection} />);
    expect([...server.live].map((c) => c.roomId)).toEqual(['random']);

    server.send('general', 'should not appear');
    server.send('random', 'hi from random');
    expect(screen.queryByText('should not appear')).toBeNull();
    expect(screen.getByText('hi from random')).toBeInTheDocument();
  });

  it('disconnects when removed', () => {
    const server = fakeServer();
    const { unmount } = render(<ChatRoom roomId="general" createConnection={server.createConnection} />);
    unmount();
    expect(server.live.size).toBe(0);
  });
});
