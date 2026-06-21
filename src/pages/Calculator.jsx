import React from 'react';
import { CarbonCalculatorForm } from '../components/functional/CarbonCalculatorForm';
import { HelpCircle } from 'lucide-react';

export const Calculator = () => {
  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-black text-gray-800 dark:text-white leading-none tracking-tight">Carbon Calculator</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Log your activities to calculate their environmental footprint in real-time.
        </p>
      </div>

      <CarbonCalculatorForm />

      {/* Calculator FAQs / Guidance Accordion */}
      <div className="glass-card rounded-2xl p-6 border border-gray-200/60 dark:border-gray-800/60 space-y-4">
        <h3 className="text-base font-bold text-gray-800 dark:text-white flex items-center gap-1.5">
          <HelpCircle className="w-5 h-5 text-forest-600" /> Calculation Methodology Guidance
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-gray-500 dark:text-gray-400 leading-relaxed pt-2">
          <div className="space-y-1">
            <h4 className="font-bold text-gray-700 dark:text-gray-300">🚗 Transportation</h4>
            <p>
              Calculated based on average emissions per kilometer. A standard petrol car releases roughly 0.23 kg CO2/km, CNG cars emit 0.15 kg, while public buses drop to 0.04 kg due to shared capacity. Walking/cycling is carbon free.
            </p>
          </div>
          
          <div className="space-y-1">
            <h4 className="font-bold text-gray-700 dark:text-gray-300">🥗 Diet & Agriculture</h4>
            <p>
              Food calculations account for farming methods and shipping supply chains. Red meat heavily outputs methane, producing roughly 2.1 kg CO2 per meal. Vegetarian choices average 0.65 kg CO2, and vegans sink to 0.35 kg.
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="font-bold text-gray-700 dark:text-gray-300">⚡ Home Utilities</h4>
            <p>
              Utility energy draws on regional grid carbon intensities. In Andhra Pradesh, India, electricity averages 0.47 kg CO2 per kWh. Refined LPG gas produces roughly 1.5 kg CO2 per kilogram burned.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
