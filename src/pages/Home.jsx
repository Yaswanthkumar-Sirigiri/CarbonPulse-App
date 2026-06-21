import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Shield, Globe, Award, Sparkles, ArrowRight, Activity, Cpu } from 'lucide-react';

export const Home = () => {
  const navigate = useNavigate();
  const [quickKm, setQuickKm] = useState(15);
  const [quickFuel, setQuickFuel] = useState('petrol');
  const [quickCo2, setQuickCo2] = useState(3.45);

  const calculateQuickCommute = (km, fuel) => {
    let rate = 0.23; // petrol
    if (fuel === 'diesel') rate = 0.20;
    if (fuel === 'electric') rate = 0.05;
    if (fuel === 'transit') rate = 0.04;
    setQuickCo2(Number((km * rate).toFixed(2)));
  };

  const handleKmChange = (val) => {
    setQuickKm(val);
    calculateQuickCommute(val, quickFuel);
  };

  const handleFuelChange = (val) => {
    setQuickFuel(val);
    calculateQuickCommute(quickKm, val);
  };

  return (
    <div className="min-h-screen bg-earth-50 dark:bg-gray-950 transition-theme overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-forest-400/10 dark:bg-forest-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[600px] h-[600px] bg-emerald-400/10 dark:bg-emerald-900/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-forest-200 bg-forest-50/50 text-forest-700 dark:border-forest-900/40 dark:bg-forest-950/40 dark:text-forest-400 text-xs font-bold uppercase tracking-wider animate-bounce">
            <Sparkles className="w-4.5 h-4.5 text-forest-500" /> Virtual Prompt Wars Challenge
          </div>
          
          <h2 className="text-4xl sm:text-6xl font-black text-gray-800 dark:text-white leading-none tracking-tight">
            Track, Simulate, & <span className="text-forest-600 dark:text-forest-400">Neutralize</span> Your Carbon Footprint
          </h2>
          
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-xl leading-relaxed mx-auto lg:mx-0">
            CarbonPulse matches real-time carbon tracking with Gemini AI intelligence, gamified challenges, and twin scenario modeling to optimize your ecological footprint.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-4 bg-forest-600 hover:bg-forest-700 text-white font-bold rounded-2xl shadow-lg shadow-forest-600/20 flex items-center justify-center gap-2 transition-theme text-base"
            >
              Enter Dashboard <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/about')}
              className="px-8 py-4 border border-gray-200 bg-white hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold rounded-2xl shadow-sm transition-theme text-base"
            >
              Learn Methodology
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200 dark:border-gray-800 max-w-md mx-auto lg:mx-0">
            <div>
              <span className="block text-2xl font-black text-gray-800 dark:text-white">100%</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Client Side</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-gray-800 dark:text-white">Gemini</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">AI-Powered</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-gray-800 dark:text-white">CO₂</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Accurate math</span>
            </div>
          </div>
        </div>

        {/* Quick Calculator Panel / Visual Hero */}
        <div className="flex-1 w-full max-w-md">
          <div className="glass-card rounded-3xl p-6 border border-gray-200/80 dark:border-gray-800/80 shadow-2xl relative">
            <div className="absolute top-3 right-3 p-2 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-300 rounded-xl">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>

            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">Quick Impact Preview</h3>
            <p className="text-xs text-gray-400 mb-6">Estimate your transport carbon footprint in seconds.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase">Commute Distance: {quickKm} km</label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={quickKm}
                  onChange={(e) => handleKmChange(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-forest-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase">Fuel / Transit Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'petrol', label: 'Petrol Sedan' },
                    { id: 'diesel', label: 'Diesel Car' },
                    { id: 'electric', label: 'Electric EV' },
                    { id: 'transit', label: 'APSRTC Bus' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleFuelChange(opt.id)}
                      className={`py-2 px-3 rounded-xl border text-xs font-bold transition-theme ${
                        quickFuel === opt.id
                          ? 'border-forest-600 bg-forest-50 dark:bg-forest-950/30 text-forest-700 dark:text-forest-400'
                          : 'border-gray-250 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-forest-50/50 dark:bg-gray-800/40 border border-forest-100 dark:border-gray-700 rounded-2xl text-center">
                <span className="block text-3xl font-black text-forest-600 dark:text-forest-400 leading-none">
                  {quickCo2} <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">kg CO₂</span>
                </span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-1 block">Projected emissions for this single trip.</span>
              </div>

              <button
                onClick={() => navigate('/calculator')}
                className="w-full py-3 bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 dark:hover:bg-gray-600 text-white font-bold text-xs rounded-xl uppercase tracking-wider transition-theme"
              >
                Log Full Profile Details
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="bg-white dark:bg-gray-900/40 border-y border-gray-200 dark:border-gray-800 py-16 px-6 transition-theme">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h3 className="text-2xl sm:text-4xl font-extrabold text-gray-800 dark:text-white">Engineered to Stand Out</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              Innovative gamification and environmental twin models configured for prompt-engineering competitions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 border border-gray-150 dark:border-gray-800 rounded-2xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 flex items-center justify-center">
                <Cpu className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-gray-800 dark:text-white">AI Eco-Advisor</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Connects to Google Gemini API (or falls back to an advanced local rule analyzer) to review activity diaries and generate targeted reports.
              </p>
            </div>

            <div className="p-6 border border-gray-150 dark:border-gray-800 rounded-2xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 flex items-center justify-center">
                <Globe className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-gray-800 dark:text-white">Carbon Twin Simulator</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Evaluate prospective offsets. Adjust sliders representing vehicle fuel swaps, AC timers, and diet types to observe direct score fluctuations.
              </p>
            </div>

            <div className="p-6 border border-gray-150 dark:border-gray-800 rounded-2xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-gray-800 dark:text-white">Gamified Achievements</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Dynamic Eco-Score ranking updates dynamically. Lock-in achievements and badges by meeting weekly budget targets or joining challenges.
              </p>
            </div>

            <div className="p-6 border border-gray-150 dark:border-gray-800 rounded-2xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-gray-800 dark:text-white">Zero Setup Backend</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Full compatibility with mock JSON Server, compiling in seconds with built-in fallbacks if database servers are disconnected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200 dark:border-gray-900 text-center text-xs text-gray-400 dark:text-gray-500 bg-white/20 dark:bg-transparent">
        <p>© 2026 CarbonPulse Platform. Configured for Virtual Prompt Wars Challenge 3.</p>
      </footer>
    </div>
  );
};
