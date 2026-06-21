import { describe, it, expect } from 'vitest';
import { 
  calculateTransportEmissions,
  calculateFoodEmissions,
  calculateEnergyEmissions,
  calculateShoppingEmissions,
  calculateWasteEmissions,
  computeEcoScore
} from './carbonMath';

describe('Carbon Calculation Logic', () => {
  it('should calculate transport emissions accurately', () => {
    // Petrol Sedan: 0.23 kg/km * 15km = 3.45 kg
    expect(calculateTransportEmissions('car_petrol', 15)).toBe(3.45);
    // CNG: 0.15 kg/km * 20km = 3.00 kg
    expect(calculateTransportEmissions('car_cng', 20)).toBe(3.00);
    // Walking: 0 kg
    expect(calculateTransportEmissions('cycle_walk', 10)).toBe(0);
    // Electric rickshaw: 0.03 kg/km * 10km = 0.30 kg
    expect(calculateTransportEmissions('electric_auto', 10)).toBe(0.30);
  });

  it('should calculate food emissions accurately', () => {
    // Meat Heavy: 2.10 * 3 meals = 6.30 kg
    expect(calculateFoodEmissions('meat_heavy', 3)).toBe(6.30);
    // Vegetarian: 0.65 * 3 meals = 1.95 kg
    expect(calculateFoodEmissions('vegetarian', 3)).toBe(1.95);
    // Vegan: 0.35 * 2 meals = 0.70 kg
    expect(calculateFoodEmissions('vegan', 2)).toBe(0.70);
  });

  it('should calculate energy emissions accurately', () => {
    // Electricity: 0.47 * 20 kWh = 9.40 kg
    expect(calculateEnergyEmissions('electricity', 20)).toBe(9.40);
    // LPG Gas: 1.50 * 14.2 kg = 21.30 kg
    expect(calculateEnergyEmissions('lpg', 14.2)).toBe(21.30);
  });

  it('should calculate shopping emissions accurately', () => {
    // Electronics: 25.0 * 1 item = 25.00 kg
    expect(calculateShoppingEmissions('electronics', 1)).toBe(25.00);
    // Apparel: 5.75 * 2 items = 11.50 kg
    expect(calculateShoppingEmissions('clothing', 2)).toBe(11.50);
  });

  it('should calculate waste emissions accurately', () => {
    // Landfill: 0.90 * 5 kg = 4.50 kg
    expect(calculateWasteEmissions('landfill', 5)).toBe(4.50);
    // Recycle: 0.15 * 10 kg = 1.50 kg
    expect(calculateWasteEmissions('recycled', 10)).toBe(1.50);
  });

  it('should calculate eco-score based on dynamic variables', () => {
    // Low emissions, high positive actions
    // totalEmissions = 10kg, penalty = 5 points -> Score = 100 - 5 = 95
    // Completed goals = 1 (+5) -> 100
    // Joined challenges = 1 (+3) -> 103 -> Clamp to 100
    expect(computeEcoScore(10, 1, 1, 0)).toBe(100);

    // High emissions, low positive actions
    // totalEmissions = 60kg, penalty = 30 points -> Score = 70
    // Completed goals = 0
    // Badges = 1 (+5) -> 75
    expect(computeEcoScore(60, 0, 0, 1)).toBe(75);
  });
});
