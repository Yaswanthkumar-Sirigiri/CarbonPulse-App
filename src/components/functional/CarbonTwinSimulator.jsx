import React, { useState, useEffect } from 'react';
import { ToggleLeft, Zap, Smile, Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CarbonTwinSimulator = () => {
  const { activities, user } = useApp();
  
  // Sliders state
  const [cycleDays, setCycleDays] = useState(0); // Days replacing driving with walk/cycle (average 10km per day)
  const [vegDays, setVegDays] = useState(0); // Days replacing meat meals with vegetarian (average 3 meals/day)
  const [acHours, setAcHours] = useState(0); // Hours reducing AC daily
  const [bagsAvoided, setBagsAvoided] = useState(0); // Plastic packaging items avoided weekly

  // Results
  const [savedWeekly, setSavedWeekly] = useState(0);
  const [savedYearly, setSavedYearly] = useState(0);
  const [simulatedScore, setSimulatedScore] = useState(0);

  // Carbon savings coefficients (kg CO2)
  const SAVINGS = {
    commute_per_day: 10 * 0.23, // 10km * 0.23 kg CO2/km (replacing petrol sedan)
    diet_per_day: 3 * (1.50 - 0.65), // 3 meals * difference between avg meat (1.5) and vegetarian (0.65)
    ac_per_hour: 0.59, // 1.25 kW * 1 hour * 0.47 kg CO2/kWh
    bags_per_item: 0.50 // 0.5 kg CO2 per single use packaging item
  };

  useEffect(() => {
    // 1. Calculate savings
    const cycleSavings = cycleDays * SAVINGS.commute_per_day;
    const dietSavings = vegDays * SAVINGS.diet_per_day;
    const energySavings = acHours * 7 * SAVINGS.ac_per_hour; // weekly
    const shoppingSavings = bagsAvoided * SAVINGS.bags_per_item;

    const totalWeekly = cycleSavings + dietSavings + energySavings + shoppingSavings;
    const totalYearly = totalWeekly * 52;

    setSavedWeekly(Number(totalWeekly.toFixed(2)));
    setSavedYearly(Number(totalYearly.toFixed(1)));

    // 2. Calculate simulated eco score
    if (user) {
      // Award simulated points for green efforts: +2 points per kg CO2 saved weekly
      const scoreBoost = Math.round(totalWeekly / 1.5);
      const simulated = Math.min(100, user.ecoScore + scoreBoost);
      setSimulatedScore(simulated);
    }
  }, [cycleDays, vegDays, acHours, bagsAvoided, user]);

  return (
    <div className="glass-card rounded-2xl p-6 border border-gray-200/60 dark:border-gray-800/60 space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <ToggleLeft className="w-6 h-6 text-forest-600" /> Carbon Twin Simulator
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Perform scenario analysis to see how small habits offset your annual footprint before making lifestyle changes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Sliders Control Panel */}
        <div className="space-y-5">
          {/* Slider 1: Commuting */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-gray-700 dark:text-gray-300">Substitute Drive with Cycle/Bus</span>
              <span className="text-forest-600 dark:text-forest-400 font-bold">{cycleDays} days / week</span>
            </div>
            <input
              type="range"
              min="0"
              max="7"
              value={cycleDays}
              onChange={(e) => setCycleDays(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-forest-600"
            />
            <span className="text-[10px] text-gray-400 dark:text-gray-500 block">Replaces ~10km driving per day.</span>
          </div>

          {/* Slider 2: Veg Days */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-gray-700 dark:text-gray-300">Vegetarian / Vegan Diet Only</span>
              <span className="text-forest-600 dark:text-forest-400 font-bold">{vegDays} days / week</span>
            </div>
            <input
              type="range"
              min="0"
              max="7"
              value={vegDays}
              onChange={(e) => setVegDays(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-forest-600"
            />
            <span className="text-[10px] text-gray-400 dark:text-gray-500 block">Swaps out beef/poultry dishes for regional veg meals.</span>
          </div>

          {/* Slider 3: AC cooling hours */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-gray-700 dark:text-gray-300">Reduce AC Usage (Thermostat / off)</span>
              <span className="text-forest-600 dark:text-forest-400 font-bold">{acHours} hours / day</span>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              value={acHours}
              onChange={(e) => setAcHours(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-forest-600"
            />
            <span className="text-[10px] text-gray-400 dark:text-gray-500 block">Saves electricity grid emissions in regional AP weather.</span>
          </div>

          {/* Slider 4: Shopping items avoided */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-gray-700 dark:text-gray-300">Avoid Single-Use Packaging</span>
              <span className="text-forest-600 dark:text-forest-400 font-bold">{bagsAvoided} items / week</span>
            </div>
            <input
              type="range"
              min="0"
              max="20"
              value={bagsAvoided}
              onChange={(e) => setBagsAvoided(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-forest-600"
            />
            <span className="text-[10px] text-gray-400 dark:text-gray-500 block">Using canvas shopping bags and sorting glass/paper.</span>
          </div>
        </div>

        {/* Projected Simulation Results */}
        <div className="bg-forest-50/50 dark:bg-gray-800/40 border border-forest-100 dark:border-gray-700 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Projected Impact Offset</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-800/60 p-4 rounded-xl border border-gray-100 dark:border-gray-700/60">
                <span className="block text-2xl font-black text-forest-600 dark:text-forest-400">{savedWeekly} kg</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">Saved Weekly</span>
              </div>
              
              <div className="bg-white dark:bg-gray-800/60 p-4 rounded-xl border border-gray-100 dark:border-gray-700/60">
                <span className="block text-2xl font-black text-forest-600 dark:text-forest-400">{savedYearly} kg</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">Saved Yearly</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-gray-200/60 dark:border-gray-700/60">
              <div className="p-2.5 bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 rounded-xl">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-gray-400 dark:text-gray-500 block font-medium">Eco-Score Outlook</span>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-200">
                  Projected to rise from <span className="text-amber-500">{user?.ecoScore || 0}</span> to{' '}
                  <span className="text-emerald-500 font-extrabold">{simulatedScore}</span> / 100
                </span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            {savedWeekly > 0 ? (
              <div className="flex gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                <Smile className="w-4 h-4 flex-shrink-0" />
                <span>
                  Amazing! This scenario would reduce your environmental impact by {(savedWeekly * 10).toFixed(0)} points. Swap these habits in real life to earn achievements!
                </span>
              </div>
            ) : (
              <div className="flex gap-2 text-xs font-semibold text-gray-400">
                <Heart className="w-4 h-4 flex-shrink-0" />
                <span>Adjust the sliders above to preview how lifestyle swaps can offset your carbon emissions.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
