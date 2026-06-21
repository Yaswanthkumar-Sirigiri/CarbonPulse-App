import { describe, it, expect } from 'vitest';
import { askEcoAdvisor } from './aiAdvisor';

describe('AI Eco-Advisor Recommendation Engine', () => {
  it('generates a detailed weekly report based on logged inputs', async () => {
    const mockActivities = [
      { category: 'transportation', emissions: 12.5 },
      { category: 'food', emissions: 6.3 }
    ];
    const response = await askEcoAdvisor('weekly summary report', mockActivities, []);
    
    expect(response).toContain('Your Carbon DNA Weekly Analysis');
    expect(response).toContain('Highest Impact Area');
    expect(response).toContain('YOUR COMMUTING CHOICES');
  });

  it('handles diet warnings specifically if food emissions dominate', async () => {
    const mockActivities = [
      { category: 'food', emissions: 32.5 },
      { category: 'transportation', emissions: 2.1 }
    ];
    const response = await askEcoAdvisor('Analyze my footprint and give me a weekly report', mockActivities, []);
    
    expect(response).toContain('Your Carbon DNA Weekly Analysis');
    expect(response).toContain('YOUR DIET FOOTPRINT');
  });

  it('returns transport-focused insights upon travel queries', async () => {
    const response = await askEcoAdvisor('how can I reduce car emissions?', [], []);
    
    expect(response).toContain('Transportation Insights');
    expect(response).toContain('petrol car releases about');
  });

  it('returns food-focused insights upon diet queries', async () => {
    const response = await askEcoAdvisor('what is the carbon footprint of meat?', [], []);
    
    expect(response).toContain('Plant-Powered Eating');
    expect(response).toContain('Red meat dishes average');
  });

  it('returns energy-focused insights upon utility queries', async () => {
    const response = await askEcoAdvisor('how can I save AC electricity?', [], []);
    
    expect(response).toContain('Energy Conservation');
    expect(response).toContain('Andhra Pradesh');
  });

  it('returns default helper directions for random queries', async () => {
    const response = await askEcoAdvisor('hello there eco advisor', [], []);
    
    expect(response).toContain('AI Eco-Advisor');
    expect(response).toContain('Ask me specific questions');
  });
});
