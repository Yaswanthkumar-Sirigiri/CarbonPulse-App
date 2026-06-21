import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, Filter, Trash2, Calendar, FileText, 
  Car, Leaf, Flame, ShoppingBag, ArrowUpDown
} from 'lucide-react';

const icons = {
  transportation: Car,
  food: Leaf,
  energy: Flame,
  shopping: ShoppingBag,
  waste: Trash2
};

const categoryColors = {
  transportation: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-300',
  food: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-300',
  energy: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300',
  shopping: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-300',
  waste: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-300'
};

export const ActivityLog = () => {
  const { activities, deleteActivity } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortField, setSortField] = useState('date'); // date or emissions
  const [sortOrder, setSortOrder] = useState('desc'); // asc or desc

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  // Filter activities
  const filteredActivities = activities
    .filter(act => {
      const matchesSearch = act.notes.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            act.type.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || act.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortField === 'date') {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (sortField === 'emissions') {
        comparison = a.emissions - b.emissions;
      }
      return sortOrder === 'desc' ? -comparison : comparison;
    });

  const totalFilteredEmissions = filteredActivities.reduce((acc, curr) => acc + (Number(curr.emissions) || 0), 0);

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-black text-gray-800 dark:text-white leading-none tracking-tight">Activity Log</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
          Review, sort, filter, and manage your environmental tracking diaries.
        </p>
      </div>

      {/* Filter and Search Bar controls */}
      <div className="glass-card rounded-2xl p-5 border border-gray-200/60 dark:border-gray-800/60 flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Search activities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl pl-9 pr-4 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto items-center justify-end">
          <Filter className="w-4.5 h-4.5 text-gray-400 mr-2" />
          
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-theme ${
              categoryFilter === 'all'
                ? 'bg-forest-600 text-white'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-750'
            }`}
          >
            All
          </button>
          
          {Object.keys(icons).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-theme capitalize ${
                categoryFilter === cat
                  ? 'bg-forest-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-750'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-gray-400 px-2 uppercase tracking-wide">
        <span>Showing {filteredActivities.length} logs</span>
        <span>Filtered Emissions: {totalFilteredEmissions.toFixed(2)} kg CO2</span>
      </div>

      {/* Activities Table */}
      <div className="glass-card rounded-2xl border border-gray-200/60 dark:border-gray-800/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-gray-800/30 border-b border-gray-200 dark:border-gray-850 text-xs font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-4">Log Details</th>
                <th className="py-4 px-4 cursor-pointer hover:text-gray-700 dark:hover:text-white transition-colors" onClick={() => handleSort('date')}>
                  <div className="flex items-center gap-1">
                    Date <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th className="py-4 px-4 cursor-pointer hover:text-gray-700 dark:hover:text-white transition-colors" onClick={() => handleSort('emissions')}>
                  <div className="flex items-center gap-1">
                    Emissions <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150 dark:divide-gray-800 text-sm font-semibold text-gray-700 dark:text-gray-200">
              {filteredActivities.map((act) => {
                const Icon = icons[act.category] || FileText;
                return (
                  <tr key={act.id} className="hover:bg-gray-50/40 dark:hover:bg-gray-800/10 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${categoryColors[act.category] || 'bg-gray-100'}`}>
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <span className="capitalize text-xs font-bold tracking-wider">{act.category}</span>
                      </div>
                    </td>
                    
                    <td className="py-4 px-4">
                      <p className="font-bold text-gray-800 dark:text-white">{act.notes}</p>
                      <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                        {act.value} {act.unit} • {act.type.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-xs font-medium text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {act.date}
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="text-base font-black text-forest-600 dark:text-forest-400">
                        {Number(act.emissions).toFixed(2)}
                      </span>
                      <span className="text-[10px] text-gray-400 font-medium ml-1">kg</span>
                    </td>

                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => deleteActivity(act.id)}
                        className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-theme"
                        aria-label="Delete entry"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredActivities.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-xs font-medium text-gray-400">
                    No matching activity logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
