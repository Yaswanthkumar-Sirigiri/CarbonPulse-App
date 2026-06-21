import React from 'react';
import { Leaf, Car, Flame, ShoppingBag, Trash2 } from 'lucide-react';

const icons = {
  transportation: Car,
  food: Leaf,
  energy: Flame,
  shopping: ShoppingBag,
  waste: Trash2,
  total: Leaf
};

const categoryColors = {
  transportation: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300',
  food: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300',
  energy: 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300',
  shopping: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300',
  waste: 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300',
  total: 'bg-forest-50 text-forest-600 dark:bg-forest-950/40 dark:text-forest-300'
};

export const CarbonCard = ({ category, title, value, unit, change, changeType = 'decrease' }) => {
  const Icon = icons[category] || Leaf;
  const colorClass = categoryColors[category] || categoryColors.total;

  return (
    <div className="glass-card rounded-2xl p-6 transition-theme hover:translate-y-[-2px] hover:shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${colorClass}`}>
          <Icon className="w-6 h-6" />
        </div>
        {change !== undefined && (
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            changeType === 'decrease'
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300'
              : 'bg-red-100 text-red-800 dark:bg-red-950/30 dark:text-red-300'
          }`}>
            {changeType === 'decrease' ? '-' : '+'}{change}% vs avg
          </span>
        )}
      </div>
      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</h3>
      <div className="flex items-baseline gap-1 mt-2">
        <span className="text-3xl font-bold text-gray-800 dark:text-white transition-theme">{value}</span>
        <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">{unit}</span>
      </div>
    </div>
  );
};
