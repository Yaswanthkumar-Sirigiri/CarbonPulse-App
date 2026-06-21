// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { Header } from './Header';

// Mock context variables
vi.mock('../../context/AppContext', () => ({
  useApp: vi.fn(() => ({
    user: { id: "1", name: "Jane Doe", location: "Vijayawada, AP", ecoScore: 85 },
    theme: 'light',
    toggleTheme: vi.fn()
  }))
}));

afterEach(() => {
  cleanup();
});

describe('Header Layout Component', () => {
  it('renders branding title and carbon tags', () => {
    render(<Header />);
    
    expect(screen.getByText('CarbonPulse')).toBeDefined();
    expect(screen.getByText('Footprint Awareness')).toBeDefined();
  });

  it('renders user profile details and eco score badge status', () => {
    render(<Header />);
    
    expect(screen.getByText('Jane Doe')).toBeDefined();
    expect(screen.getByText('Vijayawada, AP')).toBeDefined();
    expect(screen.getByText('85')).toBeDefined();
  });
});
