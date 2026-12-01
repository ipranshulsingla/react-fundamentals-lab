import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readSource } from '../../scripts/source.js';
import Dashboard from './Dashboard.jsx';
import { renderLog as listLog } from './SlowList.jsx';
import ColorPanel from './ColorPanel.jsx';
import { renderLog as treeLog } from './ExpensiveTree.jsx';

const items = [
  { id: 1, name: 'Alpha' },
  { id: 2, name: 'Beta' },
  { id: 3, name: 'Gamma' },
];

describe('Dashboard', () => {
  beforeEach(() => (listLog.count = 0));

  it('still renders and filters the list', async () => {
    render(<Dashboard items={items} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    await userEvent.type(screen.getByLabelText('Filter'), 'ga');
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });

  it('still selects an item', async () => {
    render(<Dashboard items={items} />);
    await userEvent.click(screen.getByRole('button', { name: 'Beta' }));
    expect(screen.getByText('Selected: Beta')).toBeInTheDocument();
  });

  it('does NOT re-render SlowList when the unrelated counter is clicked', async () => {
    render(<Dashboard items={items} />);
    const before = listLog.count;
    const counter = screen.getByRole('button', { name: /Clicks/ });
    await userEvent.click(counter);
    await userEvent.click(counter);
    await userEvent.click(counter);
    expect(screen.getByRole('button', { name: 'Clicks: 3' })).toBeInTheDocument();
    expect(listLog.count).toBe(before);
  });

  it('does NOT re-render SlowList when selecting (its props did not change)', async () => {
    render(<Dashboard items={items} />);
    const before = listLog.count;
    await userEvent.click(screen.getByRole('button', { name: 'Alpha' }));
    expect(listLog.count).toBe(before);
  });
});

describe('ColorPanel', () => {
  beforeEach(() => (treeLog.count = 0));

  it('applies the typed color to the preview', async () => {
    render(<ColorPanel />);
    const input = screen.getByLabelText('Color');
    await userEvent.clear(input);
    await userEvent.type(input, 'blue');
    expect(screen.getByTestId('preview')).toHaveStyle({ color: 'rgb(0, 0, 255)' });
  });

  it('does NOT re-render ExpensiveTree while typing', async () => {
    render(<ColorPanel />);
    const before = treeLog.count;
    await userEvent.type(screen.getByLabelText('Color'), 'dish');
    expect(treeLog.count).toBe(before);
  });

  it('uses no memoization (restructure instead)', () => {
    const src = readSource('13-rendering-and-memoization', 'ColorPanel.jsx').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(src).not.toMatch(/\bmemo\(|useMemo|useCallback/);
  });
});
