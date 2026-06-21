import React from 'react';
import { Fingerprint, HelpCircle, ShieldAlert, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CarbonDnaProfile = () => {
  const { activities } = useApp();

  const getDnaProfile = () => {
    if (!activities || activities.length === 0) {
      return {
        archetype: 'The Clean Canvas',
        description: 'You haven\'t logged enough activities to construct your carbon footprint DNA. Start logging your transport, diet, and utility usage!',
        strength: 'No carbon data registered yet.',
        focus: 'Log your first activity in the Calculator page.',
        color: 'text-gray-500 bg-gray-100 dark:bg-gray-800 dark:text-gray-400'
      };
    }

    // Sum emissions by category
    const sums = { transportation: 0, food: 0, energy: 0, shopping: 0, waste: 0 };
    activities.forEach(act => {
      if (sums[act.category] !== undefined) {
        sums[act.category] += Number(act.emissions) || 0;
      }
    });

    let topCategory = 'none';
    let maxVal = 0;
    Object.keys(sums).forEach(cat => {
      if (sums[cat] > maxVal) {
        maxVal = sums[cat];
        topCategory = cat;
      }
    });

    const total = Object.values(sums).reduce((a, b) => a + b, 0);

    if (total < 15) {
      return {
        archetype: 'Green Eco-Guardian',
        description: 'Your carbon footprints are extremely minimal. You practice conscious consumption, low energy usage, and rely on sustainable transit options.',
        strength: 'Highly energy efficient commute and low-waste diet.',
        focus: 'Keep leading by example! Join the community challenges to inspire others.',
        color: 'text-emerald-700 bg-emerald-100 border-emerald-300 dark:text-emerald-400 dark:bg-emerald-950/40 dark:border-emerald-800'
      };
    }

    if (topCategory === 'transportation') {
      return {
        archetype: 'Transit Traveler',
        description: 'Your travel emissions compose the largest block of your carbon DNA. Private driving, high commutes, and flight frequencies are driving up your score.',
        strength: 'Low emissions in diet and shopping categories.',
        focus: 'Substitute short trips with public transit, carpooling, or electric autos.',
        color: 'text-blue-700 bg-blue-100 border-blue-300 dark:text-blue-400 dark:bg-blue-950/40 dark:border-blue-800'
      };
    }

    if (topCategory === 'food') {
      return {
        archetype: 'High-Impact Consumer',
        description: 'Meat-heavy meals and dairy-intensive food choices are the dominant features of your environmental fingerprint.',
        strength: 'Sustainable travel habits and local shopping patterns.',
        focus: 'Integrate vegetarian/vegan days. Try local legumes, lentils, and grains.',
        color: 'text-orange-700 bg-orange-100 border-orange-300 dark:text-orange-400 dark:bg-orange-950/40 dark:border-orange-800'
      };
    }

    if (topCategory === 'energy') {
      return {
        archetype: 'Power Grid Consumer',
        description: 'Your household energy logs (electricity, LPG) represent your largest carbon source. High AC cooling runtimes contribute heavily.',
        strength: 'Conscious travel and diet selection.',
        focus: 'Adjust AC temperatures to 24°C, use solar heating, and switch off standby power.',
        color: 'text-amber-700 bg-amber-100 border-amber-300 dark:text-amber-400 dark:bg-amber-950/40 dark:border-amber-800'
      };
    }

    if (topCategory === 'shopping') {
      return {
        archetype: 'High-Street Buyer',
        description: 'Electronics, clothing, and single-use plastic wrap package shipments represent the main components of your DNA.',
        strength: 'Moderate energy usage at home.',
        focus: 'Avoid fast fashion, buy second-hand, and shop local fresh food markets (like Rythu Bazar).',
        color: 'text-indigo-700 bg-indigo-100 border-indigo-300 dark:text-indigo-400 dark:bg-indigo-950/40 dark:border-indigo-800'
      };
    }

    return {
      archetype: 'General Consumer',
      description: 'Your carbon footprints are spread evenly across multiple lifestyle categories. There is no single dominant impact source.',
      strength: 'Balanced lifestyle without excessive spikes.',
      focus: 'Optimize the easiest categories first—like diet swaps and turning off idle bulbs.',
      color: 'text-forest-700 bg-forest-100 border-forest-300 dark:text-forest-400 dark:bg-forest-950/40 dark:border-forest-800'
    };
  };

  const dna = getDnaProfile();

  return (
    <div className="glass-card rounded-2xl p-6 border border-gray-200/60 dark:border-gray-800/60 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <Fingerprint className="w-6 h-6 text-forest-600" /> Carbon DNA Profile
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Analyzing your environmental fingerprint and lifestyle patterns.
          </p>
        </div>
        
        <span className={`px-4 py-1.5 rounded-xl border text-sm font-bold shadow-sm ${dna.color}`}>
          {dna.archetype}
        </span>
      </div>

      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          {dna.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-150 dark:border-gray-700">
          <div className="flex items-start gap-2.5">
            <Award className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="block text-xs font-bold text-gray-400 uppercase tracking-wide">Key Strength</span>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{dna.strength}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="block text-xs font-bold text-gray-400 uppercase tracking-wide">Primary Target Focus</span>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{dna.focus}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
