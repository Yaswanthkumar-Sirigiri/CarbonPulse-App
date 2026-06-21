import React from 'react';
import { Sun, Moon, Leaf, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Header = () => {
  const { user, theme, toggleTheme } = useApp();

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-600 bg-emerald-100 border-emerald-300 dark:text-emerald-400 dark:bg-emerald-950/40 dark:border-emerald-800';
    if (score >= 50) return 'text-amber-600 bg-amber-100 border-amber-300 dark:text-amber-400 dark:bg-amber-950/40 dark:border-amber-800';
    return 'text-rose-600 bg-rose-100 border-rose-300 dark:text-rose-400 dark:bg-rose-950/40 dark:border-rose-800';
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200/80 dark:border-gray-800/80 glass-effect transition-theme py-4 px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-forest-100 rounded-xl text-forest-600 dark:bg-forest-900/50 dark:text-forest-400">
          <Leaf className="w-6 h-6 animate-pulse-slow" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white leading-none tracking-tight">CarbonPulse</h1>
          <span className="text-xs font-semibold text-forest-500 dark:text-forest-400">Footprint Awareness</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Eco Score Badge */}
        {user && (
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm font-bold ${getScoreColor(user.ecoScore)}`}>
            <span>Eco-Score:</span>
            <span className="text-base">{user.ecoScore}</span>
          </div>
        )}

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-800/60 transition-theme"
          aria-label="Toggle Theme"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        {/* User Profile */}
        {user && (
          <div className="flex items-center gap-3 border-l border-gray-200 dark:border-gray-800 pl-4">
            <div className="w-10 h-10 rounded-xl bg-forest-100 dark:bg-forest-900/50 text-forest-700 dark:text-forest-300 flex items-center justify-center font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-gray-800 dark:text-white">{user.name}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 truncate max-w-[120px]">{user.location}</p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
