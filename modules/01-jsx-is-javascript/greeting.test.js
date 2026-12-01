import { describe, it, expect } from 'vitest';
import { readSource } from '../../scripts/source.js';
import { render, screen } from '@testing-library/react';
import { buildGreeting } from './greeting.js';

describe('buildGreeting (no JSX allowed)', () => {
  it('returns a plain object, not DOM: a React element of type "h1"', () => {
    const el = buildGreeting('Ada');
    expect(typeof el).toBe('object');
    expect(el.type).toBe('h1');
  });

  it('has className "greeting"', () => {
    expect(buildGreeting('Ada').props.className).toBe('greeting');
  });

  it('has three children: "Hello, ", a <strong> with the name, and "!"', () => {
    const { children } = buildGreeting('Ada').props;
    expect(children).toHaveLength(3);
    expect(children[0]).toBe('Hello, ');
    expect(children[1].type).toBe('strong');
    expect(children[1].props.children).toBe('Ada');
    expect(children[2]).toBe('!');
  });

  it('renders to the DOM correctly when React renders it', () => {
    render(buildGreeting('Grace'));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hello, Grace!');
  });

  it('does not use JSX syntax (that is the whole point)', () => {
    const src = readSource('01-jsx-is-javascript', 'greeting.js')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, ''); // ignore comments
    expect(src).not.toMatch(/<\s*(h1|strong)/);
  });
});
