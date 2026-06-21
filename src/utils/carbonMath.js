// Emission factors (kg CO2 per unit)
export const FACTORS = {
  transportation: {
    car_petrol: 0.23,
    car_diesel: 0.20,
    car_cng: 0.15,
    car_electric: 0.05,
    public_bus: 0.04,
    electric_auto: 0.03,
    cycle_walk: 0.0
  },
  food: {
    meat_heavy: 2.10,
    avg_meat: 1.50,
    vegetarian: 0.65,
    vegan: 0.35
  },
  energy: {
    electricity: 0.47, // AP grid average
    lpg: 1.50, // per kg
    wood_biomass: 0.10
  },
  shopping: {
    clothing: 5.75, // per item
    electronics: 25.0, // per item
    packaging: 0.50 // per item
  },
  waste: {
    landfill: 0.90, // per kg
    recycled: 0.15, // per kg
    composted: 0.05 // per kg
  }
};

/**
 * Calculates transport emissions
 * @param {string} type 
 * @param {number} distance 
 * @returns {number} emissions in kg CO2
 */
export const calculateTransportEmissions = (type, distance) => {
  const rate = FACTORS.transportation[type] !== undefined ? FACTORS.transportation[type] : 0.23;
  return Number((rate * Math.max(0, Number(distance) || 0)).toFixed(2));
};

/**
 * Calculates food emissions
 * @param {string} type 
 * @param {number} mealsCount 
 * @returns {number} emissions in kg CO2
 */
export const calculateFoodEmissions = (type, mealsCount) => {
  const rate = FACTORS.food[type] !== undefined ? FACTORS.food[type] : 0.65;
  return Number((rate * Math.max(0, Number(mealsCount) || 0)).toFixed(2));
};

/**
 * Calculates energy emissions
 * @param {string} type 
 * @param {number} value 
 * @returns {number} emissions in kg CO2
 */
export const calculateEnergyEmissions = (type, value) => {
  const rate = FACTORS.energy[type] !== undefined ? FACTORS.energy[type] : 0.47;
  return Number((rate * Math.max(0, Number(value) || 0)).toFixed(2));
};

/**
 * Calculates shopping emissions
 * @param {string} type 
 * @param {number} count 
 * @returns {number} emissions in kg CO2
 */
export const calculateShoppingEmissions = (type, count) => {
  const rate = FACTORS.shopping[type] !== undefined ? FACTORS.shopping[type] : 0.50;
  return Number((rate * Math.max(0, Number(count) || 0)).toFixed(2));
};

/**
 * Calculates waste emissions
 * @param {string} type 
 * @param {number} weight 
 * @returns {number} emissions in kg CO2
 */
export const calculateWasteEmissions = (type, weight) => {
  const rate = FACTORS.waste[type] !== undefined ? FACTORS.waste[type] : 0.90;
  return Number((rate * Math.max(0, Number(weight) || 0)).toFixed(2));
};

/**
 * Computes dynamic Eco-Score (0-100)
 * @param {number} totalEmissions 
 * @param {number} completedGoalsCount 
 * @param {number} joinedChallengesCount 
 * @param {number} badgesCount 
 * @returns {number} score between 10 and 100
 */
export const computeEcoScore = (totalEmissions, completedGoalsCount, joinedChallengesCount, badgesCount) => {
  let score = 100;
  
  // Subtract for emissions logged: -1 point per 2 kg of CO2
  const penalty = Math.round((Number(totalEmissions) || 0) / 2);
  score -= penalty;

  // Add points for positive habits
  score += (completedGoalsCount * 5);
  score += (joinedChallengesCount * 3);
  score += (badgesCount * 5);

  // Bound score between 10 and 100
  return Math.max(10, Math.min(100, score));
};
