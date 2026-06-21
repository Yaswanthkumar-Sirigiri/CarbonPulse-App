// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { CarbonTwinSimulator } from './CarbonTwinSimulator';

// Mock AppContext state to prevent server requests
vi.mock('../../context/AppContext', () => ({
  useApp: vi.fn(() => ({
    user: { id: "1", name: "Jane Doe", ecoScore: 78 },
    activities: []
  }))
}));

afterEach(() => {
  cleanup();
});

describe('CarbonTwinSimulator UI Component', () => {
  it('renders scenario sliders and result boards', () => {
    render(<CarbonTwinSimulator />);
    
    expect(screen.getByText('Carbon Twin Simulator')).toBeDefined();
    expect(screen.getByText('Substitute Drive with Cycle/Bus')).toBeDefined();
    expect(screen.getByText('Avoid Single-Use Packaging')).toBeDefined();
    expect(screen.getByText('Saved Weekly')).toBeDefined();
    expect(screen.getByText('Saved Yearly')).toBeDefined();
  });

  it('projects savings accurately upon slider movements', () => {
    render(<CarbonTwinSimulator />);
    
    const sliders = screen.getAllByRole('slider');
    expect(sliders).toHaveLength(4);
    
    // Commuting Slider is index 0. Set to 5 days cycling.
    // Commute savings per day: 10 * 0.23 = 2.3 kg CO2
    // 5 days * 2.3 = 11.5 kg CO2 saved weekly.
    fireEvent.change(sliders[0], { target: { value: '5' } });
    expect(screen.getByText('11.5 kg')).toBeDefined();
    
    // Diet Slider is index 1. Set to 3 days veggie.
    // Diet savings per day: 3 * (1.50 - 0.65) = 2.55 kg CO2
    // Total should be 11.5 + (3 * 2.55) = 11.5 + 7.65 = 19.15 kg CO2 saved.
    fireEvent.change(sliders[1], { target: { value: '3' } });
    expect(screen.getByText('19.15 kg')).toBeDefined();
  });
});
