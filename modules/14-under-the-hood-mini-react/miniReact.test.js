import { describe, it, expect, vi } from 'vitest';
import { fireEvent } from '@testing-library/react';
import { readSource } from '../../scripts/source.js';
import { createElement as h, render, useState, mount } from './miniReact.js';

const text = (v) => ({ type: 'TEXT_ELEMENT', props: { nodeValue: v, children: [] } });

describe('Part 1: createElement', () => {
  it('builds an element object', () => {
    expect(h('div', { id: 'box' })).toEqual({ type: 'div', props: { id: 'box', children: [] } });
  });

  it('handles null props', () => {
    expect(h('p', null)).toEqual({ type: 'p', props: { children: [] } });
  });

  it('wraps strings and numbers as TEXT_ELEMENT', () => {
    expect(h('p', null, 'Count: ', 3).props.children).toEqual([text('Count: '), text(3)]);
  });

  it('keeps element children as they are', () => {
    const child = h('span', null, 'x');
    expect(h('p', null, child).props.children[0]).toBe(child);
  });

  it('drops null, undefined, true and false', () => {
    expect(h('p', null, null, 'a', undefined, false, true).props.children).toEqual([text('a')]);
  });

  it('flattens arrays of children (from .map)', () => {
    const items = ['a', 'b'].map((x) => h('li', null, x));
    expect(h('ul', null, items).props.children).toHaveLength(2);
  });

  it('does not import real React', () => {
    expect(readSource('14-under-the-hood-mini-react', 'miniReact.js')).not.toMatch(/from ['"]react/);
  });
});

describe('Part 2: render', () => {
  it('renders host elements, text and properties', () => {
    const container = document.createElement('div');
    render(h('h1', { className: 'title', id: 'main' }, 'Hello ', h('em', null, 'world')), container);
    expect(container.innerHTML).toBe('<h1 class="title" id="main">Hello <em>world</em></h1>');
  });

  it('attaches event listeners for on* props', () => {
    const container = document.createElement('div');
    const onClick = vi.fn();
    render(h('button', { onClick }, 'Go'), container);
    fireEvent.click(container.querySelector('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(container.querySelector('button').getAttribute('onclick')).toBeNull();
  });

  it('calls function components with their props (including children)', () => {
    const Greeting = vi.fn(({ name, children }) => h('p', null, 'Hi ', name, children));
    const container = document.createElement('div');
    render(h('div', null, h(Greeting, { name: 'Ada' }, '!')), container);
    expect(Greeting).toHaveBeenCalledTimes(1);
    expect(Greeting.mock.calls[0][0]).toMatchObject({ name: 'Ada' });
    expect(container.innerHTML).toBe('<div><p>Hi Ada!</p></div>');
  });

  it('renders nested components', () => {
    const Item = ({ label }) => h('li', null, label);
    const List = ({ items }) => h('ul', null, items.map((label) => h(Item, { label })));
    const container = document.createElement('div');
    render(h(List, { items: ['a', 'b', 'c'] }), container);
    expect(container.innerHTML).toBe('<ul><li>a</li><li>b</li><li>c</li></ul>');
  });
});

describe('Part 3: useState + mount', () => {
  it('renders initial state and re-renders on setState', () => {
    function Counter() {
      const [count, setCount] = useState(0);
      return h('button', { onClick: () => setCount(count + 1) }, 'Count: ', count);
    }
    const container = document.createElement('div');
    mount(Counter, container);
    expect(container.textContent).toBe('Count: 0');
    fireEvent.click(container.querySelector('button'));
    fireEvent.click(container.querySelector('button'));
    expect(container.textContent).toBe('Count: 2');
    expect(container.querySelectorAll('button')).toHaveLength(1);
  });

  it('keeps multiple useState calls in separate slots', () => {
    function Form() {
      const [a, setA] = useState('x');
      const [b, setB] = useState(10);
      return h(
        'div',
        null,
        h('button', { id: 'a', onClick: () => setA(a + 'x') }, a),
        h('button', { id: 'b', onClick: () => setB(b + 1) }, b),
      );
    }
    const container = document.createElement('div');
    mount(Form, container);
    fireEvent.click(container.querySelector('#b'));
    fireEvent.click(container.querySelector('#a'));
    fireEvent.click(container.querySelector('#b'));
    expect(container.querySelector('#a').textContent).toBe('xx');
    expect(container.querySelector('#b').textContent).toBe('12');
  });

  it('supports updater functions', () => {
    let setter;
    function App() {
      const [n, setN] = useState(1);
      setter = setN;
      return h('p', null, n);
    }
    const container = document.createElement('div');
    mount(App, container);
    setter((prev) => prev * 5);
    expect(container.textContent).toBe('5');
  });

  it('a fresh mount starts with fresh state', () => {
    function App() {
      const [n] = useState('fresh');
      return h('p', null, n);
    }
    const container = document.createElement('div');
    mount(App, container);
    expect(container.textContent).toBe('fresh');
  });
});
