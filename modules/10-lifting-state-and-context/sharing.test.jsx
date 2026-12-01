import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readSource } from '../../scripts/source.js';
import TemperatureConverter from './TemperatureConverter.jsx';
import { ThemeProvider, useTheme } from './ThemeContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import ThemedPanel from './ThemedPanel.jsx';

const c = () => screen.getByLabelText('Celsius');
const f = () => screen.getByLabelText('Fahrenheit');

describe('TemperatureConverter', () => {
  it('converts Celsius to Fahrenheit as you type', async () => {
    render(<TemperatureConverter />);
    await userEvent.type(c(), '100');
    expect(f()).toHaveValue('212');
  });

  it('converts Fahrenheit to Celsius and keeps what you typed', async () => {
    render(<TemperatureConverter />);
    await userEvent.type(f(), '32');
    expect(c()).toHaveValue('0');
    expect(f()).toHaveValue('32');
  });

  it('rounds to one decimal place', async () => {
    render(<TemperatureConverter />);
    await userEvent.type(c(), '37');
    expect(f()).toHaveValue('98.6');
    await userEvent.clear(f());
    await userEvent.type(f(), '100');
    expect(c()).toHaveValue('37.8');
  });

  it('switches direction when you edit the other input', async () => {
    render(<TemperatureConverter />);
    await userEvent.type(c(), '10');
    await userEvent.clear(f());
    await userEvent.type(f(), '212');
    expect(c()).toHaveValue('100');
  });

  it('empties the other input for empty or invalid values', async () => {
    render(<TemperatureConverter />);
    await userEvent.type(c(), '5');
    await userEvent.clear(c());
    expect(f()).toHaveValue('');
    await userEvent.type(c(), 'abc');
    expect(f()).toHaveValue('');
  });

  it('TemperatureInput has no state of its own', () => {
    const src = readSource('10-lifting-state-and-context', 'TemperatureConverter.jsx');
    const inputFn = src.slice(src.indexOf('function TemperatureInput'), src.indexOf('export default'));
    expect(inputFn).not.toMatch(/useState\s*\(/);
  });
});

function Deeply({ children }) {
  return (
    <section>
      <article>
        <div>{children}</div>
      </article>
    </section>
  );
}

describe('Theme context', () => {
  it('provides "light" by default to deeply nested components, without props', () => {
    render(
      <ThemeProvider>
        <ThemedPanel>
          <Deeply>
            <ThemeToggle />
          </Deeply>
        </ThemedPanel>
      </ThemeProvider>,
    );
    expect(screen.getByRole('button')).toHaveTextContent('Switch to dark mode');
    expect(screen.getByRole('button').closest('[data-theme]')).toHaveAttribute('data-theme', 'light');
  });

  it('toggles for every consumer at once', async () => {
    const { container } = render(
      <ThemeProvider>
        <ThemedPanel>
          <Deeply>
            <ThemeToggle />
          </Deeply>
        </ThemedPanel>
        <ThemedPanel>other panel</ThemedPanel>
      </ThemeProvider>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveTextContent('Switch to light mode');
    const panels = container.querySelectorAll('[data-theme]');
    expect(panels).toHaveLength(2);
    panels.forEach((p) => expect(p).toHaveAttribute('data-theme', 'dark'));
    await userEvent.click(screen.getByRole('button'));
    panels.forEach((p) => expect(p).toHaveAttribute('data-theme', 'light'));
  });

  it('accepts an initialTheme', () => {
    render(
      <ThemeProvider initialTheme="dark">
        <ThemeToggle />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button')).toHaveTextContent('Switch to light mode');
  });

  it('separate providers are independent', async () => {
    render(
      <>
        <ThemeProvider>
          <ThemeToggle />
        </ThemeProvider>
        <ThemeProvider>
          <ThemeToggle />
        </ThemeProvider>
      </>,
    );
    const [first, second] = screen.getAllByRole('button');
    await userEvent.click(first);
    expect(first).toHaveTextContent('Switch to light mode');
    expect(second).toHaveTextContent('Switch to dark mode');
  });

  it('useTheme throws a helpful error outside a provider', () => {
    function Orphan() {
      useTheme();
      return null;
    }
    const original = console.error;
    console.error = () => {};
    try {
      expect(() => render(<Orphan />)).toThrow('useTheme must be used inside <ThemeProvider>');
    } finally {
      console.error = original;
    }
  });
});
