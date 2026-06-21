// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { CarbonCard } from './CarbonCard';

afterEach(() => {
  cleanup();
});

describe('CarbonCard UI Component', () => {
  it('renders title, value, and unit details correctly', () => {
    render(
      <CarbonCard 
        category="transportation" 
        title="Transport Commutes" 
        value={15.45} 
        unit="kg CO2" 
      />
    );
    
    expect(screen.getByText('Transport Commutes')).toBeDefined();
    expect(screen.getByText('15.45')).toBeDefined();
    expect(screen.getByText('kg CO2')).toBeDefined();
  });

  it('renders decrease change label successfully', () => {
    render(
      <CarbonCard 
        category="food" 
        title="Diet Stats" 
        value={3.2} 
        unit="kg CO2" 
        change={20} 
        changeType="decrease" 
      />
    );
    
    expect(screen.getByText('-20% vs avg')).toBeDefined();
  });

  it('renders increase change label successfully', () => {
    render(
      <CarbonCard 
        category="energy" 
        title="Utility Energy" 
        value={40.2} 
        unit="kg CO2" 
        change={10} 
        changeType="increase" 
      />
    );
    
    expect(screen.getByText('+10% vs avg')).toBeDefined();
  });
});
