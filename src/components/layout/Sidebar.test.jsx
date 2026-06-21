// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Sidebar } from './Sidebar';

afterEach(() => {
  cleanup();
});

describe('Sidebar Layout Component', () => {
  it('renders all navigation links when expanded', () => {
    render(
      <MemoryRouter>
        <Sidebar collapsed={false} setCollapsed={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText('Dashboard')).toBeDefined();
    expect(screen.getByText('Calculator')).toBeDefined();
    expect(screen.getByText('Activity Log')).toBeDefined();
    expect(screen.getByText('AI Advisor')).toBeDefined();
    expect(screen.getByText('Community')).toBeDefined();
    expect(screen.getByText('Eco Profile')).toBeDefined();
    expect(screen.getByText('Methodology')).toBeDefined();
  });

  it('hides text labels when collapsed is true', () => {
    render(
      <MemoryRouter>
        <Sidebar collapsed={true} setCollapsed={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.queryByText('Dashboard')).toBeNull();
    expect(screen.queryByText('Calculator')).toBeNull();
  });
});
