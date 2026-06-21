import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { Leaf, Plus, Zap, ArrowRight, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CarbonCard } from '../components/ui/CarbonCard';

const COLORS = {
  transportation: '#3b82f6',
  food: '#10b981',
  energy: '#f59e0b',
  shopping: '#6366f1',
  waste: '#f43f5e'
};

export const Dashboard = () => {
  const { activities, goals, user, logActivity, loading } = useApp();
  const navigate = useNavigate();
  const [metrics, setMetrics] = useState({
    total: 0,
    transportation: 0,
    food: 0,
    energy: 0,
    shopping: 0,
    waste: 0
  });

  const [chartData, setChartData] = useState([]);
  const [pieData, setPieData] = useState([]);

  useEffect(() => {
    if (!activities) return;

    // 1. Calculate category sums
    const newMetrics = { total: 0, transportation: 0, food: 0, energy: 0, shopping: 0, waste: 0 };
    activities.forEach(act => {
      const emissions = Number(act.emissions) || 0;
      if (newMetrics[act.category] !== undefined) {
        newMetrics[act.category] += emissions;
      }
      newMetrics.total += emissions;
    });

    // Format metrics to decimals
    Object.keys(newMetrics).forEach(k => {
      newMetrics[k] = Number(newMetrics[k].toFixed(2));
    });
    setMetrics(newMetrics);

    // 2. Format Pie Chart data
    const pieArray = [
      { name: 'Transport', value: newMetrics.transportation, key: 'transportation' },
      { name: 'Food', value: newMetrics.food, key: 'food' },
      { name: 'Energy', value: newMetrics.energy, key: 'energy' },
      { name: 'Shopping', value: newMetrics.shopping, key: 'shopping' },
      { name: 'Waste', value: newMetrics.waste, key: 'waste' }
    ].filter(item => item.value > 0);
    setPieData(pieArray);

    // 3. Format Area Chart data (aggregate emissions by unique dates)
    const dateMap = {};
    // Seed last 7 days to ensure chart doesn't look empty
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      dateMap[dateStr] = 0;
    }

    activities.forEach(act => {
      if (dateMap[act.date] !== undefined) {
        dateMap[act.date] += Number(act.emissions) || 0;
      } else {
        dateMap[act.date] = Number(act.emissions) || 0;
      }
    });

    const sortedDates = Object.keys(dateMap).sort();
    const formattedChartData = sortedDates.map(date => {
      const parts = date.split('-');
      const label = `${parts[2]}/${parts[1]}`; // DD/MM
      return {
        date,
        label,
        Emissions: Number(dateMap[date].toFixed(2))
      };
    });
    setChartData(formattedChartData);

  }, [activities]);

  const handleQuickLog = async (category, type, value, unit, emissions, notes) => {
    await logActivity({
      category,
      type,
      value,
      unit,
      emissions,
      notes,
      date: new Date().toISOString().split('T')[0]
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-100px)]">
        <div className="w-10 h-10 border-4 border-forest-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Welcome banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-800 dark:text-white leading-none tracking-tight">Environmental Dashboard</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Hello, {user?.name || 'Eco Advocate'}. Here is your sustainability footprint overview.</p>
        </div>

        <button
          onClick={() => navigate('/calculator')}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-forest-600 hover:bg-forest-700 text-white font-bold rounded-xl shadow-md shadow-forest-600/20 transition-theme"
        >
          <Plus className="w-5 h-5" /> Log New Activity
        </button>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CarbonCard
          category="total"
          title="Total Logged Emissions"
          value={metrics.total}
          unit="kg CO2"
        />
        <CarbonCard
          category="transportation"
          title="Transport Footprint"
          value={metrics.transportation}
          unit="kg CO2"
          change={12}
          changeType={metrics.transportation > 15 ? 'increase' : 'decrease'}
        />
        <CarbonCard
          category="food"
          title="Diet & Food"
          value={metrics.food}
          unit="kg CO2"
          change={25}
          changeType={metrics.food > 12 ? 'increase' : 'decrease'}
        />
        <CarbonCard
          category="energy"
          title="Utility Energy"
          value={metrics.energy}
          unit="kg CO2"
          change={8}
          changeType={metrics.energy > 20 ? 'increase' : 'decrease'}
        />
      </div>

      {/* Recharts Charts Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weekly Trend (Area Chart) */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-gray-200/60 dark:border-gray-800/60">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-forest-600" /> Daily Emissions Trend
          </h3>
          <div className="h-72 w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4c8d74" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#4c8d74" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      borderRadius: '12px',
                      border: '1px solid rgba(0,0,0,0.05)',
                      boxShadow: '0 8px 30px rgba(0,0,0,0.05)'
                    }} 
                  />
                  <Area type="monotone" dataKey="Emissions" stroke="#4c8d74" strokeWidth={2.5} fillOpacity={1} fill="url(#colorEmissions)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-xs text-gray-400">No chart data logged.</div>
            )}
          </div>
        </div>

        {/* Category Breakdown (Pie Chart) */}
        <div className="glass-card rounded-2xl p-6 border border-gray-200/60 dark:border-gray-800/60 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Category Breakdown</h3>
            <div className="h-56 flex items-center justify-center">
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.key]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-xs text-gray-400">No activities logged to categorize.</div>
              )}
            </div>
          </div>

          {/* Color Labels */}
          <div className="grid grid-cols-2 gap-2 text-xs font-bold pt-4 border-t border-gray-150 dark:border-gray-700">
            {pieData.map(entry => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[entry.key] }}></span>
                <span className="text-gray-500 dark:text-gray-400">{entry.name} ({Math.round((entry.value / metrics.total) * 100)}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Quick Actions + Goal Snapshots */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Log Shortcuts */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-gray-200/60 dark:border-gray-800/60 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-forest-600 animate-bounce" /> Quick Log Actions
            </h3>
            <p className="text-xs text-gray-400">Quick logging cards for recurring sustainability activities.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => handleQuickLog('transportation', 'cycle_walk', 5, 'km', 0.0, 'Substitute driving with a 5km walk')}
              className="p-4 border border-gray-150 dark:border-gray-800 rounded-xl hover:border-forest-500 hover:bg-forest-50/20 dark:hover:bg-forest-950/10 transition-theme flex items-center gap-3 text-left w-full group"
            >
              <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-300 rounded-xl">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-gray-700 dark:text-gray-200">Substitution Walk (5km)</span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide">0.0 kg CO2 (Clean)</span>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleQuickLog('food', 'vegetarian', 3, 'meals', 1.95, 'Log vegetarian dishes for full day')}
              className="p-4 border border-gray-150 dark:border-gray-800 rounded-xl hover:border-forest-500 hover:bg-forest-50/20 dark:hover:bg-forest-950/10 transition-theme flex items-center gap-3 text-left w-full group"
            >
              <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-300 rounded-xl">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-gray-700 dark:text-gray-200">Vegetarian Day (3 meals)</span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide">1.95 kg CO2 (Low footprint)</span>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleQuickLog('transportation', 'public_transit', 12, 'km', 0.48, 'Bus commute along MG Road')}
              className="p-4 border border-gray-150 dark:border-gray-800 rounded-xl hover:border-forest-500 hover:bg-forest-50/20 dark:hover:bg-forest-950/10 transition-theme flex items-center gap-3 text-left w-full group"
            >
              <div className="p-2.5 bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-300 rounded-xl">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-gray-700 dark:text-gray-200">Bus Ride (12km)</span>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">0.48 kg CO2 (Shared)</span>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleQuickLog('energy', 'electricity', 10, 'kWh', 4.70, 'Logged AC setting energy save')}
              className="p-4 border border-gray-150 dark:border-gray-800 rounded-xl hover:border-forest-500 hover:bg-forest-50/20 dark:hover:bg-forest-950/10 transition-theme flex items-center gap-3 text-left w-full group"
            >
              <div className="p-2.5 bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-300 rounded-xl">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-gray-700 dark:text-gray-200">Energy Saver Mode (10kWh)</span>
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wide">4.70 kg CO2</span>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Goals Tracker mini widget */}
        <div className="glass-card rounded-2xl p-6 border border-gray-200/60 dark:border-gray-800/60 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">Active Budgets</h3>
              <button 
                onClick={() => navigate('/profile')} 
                className="text-xs text-forest-600 dark:text-forest-400 font-bold hover:underline flex items-center"
              >
                Manage <ArrowRight className="w-3 h-3 ml-0.5" />
              </button>
            </div>

            <div className="space-y-3.5 max-h-[170px] overflow-y-auto">
              {goals.slice(0, 2).map(goal => {
                const isExceeded = goal.current > goal.target;
                return (
                  <div key={goal.id} className="space-y-1 bg-white/40 dark:bg-gray-800/30 p-3 rounded-xl border border-gray-100 dark:border-gray-800">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-gray-700 dark:text-gray-200 line-clamp-1">{goal.title}</span>
                      <span className={isExceeded ? 'text-rose-500' : 'text-gray-400'}>{goal.current} / {goal.target} kg</span>
                    </div>
                    <div className="w-full bg-gray-250 dark:bg-gray-700 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${isExceeded ? 'bg-rose-500' : 'bg-forest-500'}`} 
                        style={{ width: `${Math.min(100, (goal.current / goal.target) * 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}

              {goals.length === 0 && (
                <div className="py-6 text-center text-xs text-gray-400 font-medium">No active budgets. Set one in the Profile tab.</div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-150 dark:border-gray-700 flex gap-2 text-xs font-semibold text-forest-700 dark:text-forest-400">
            <CheckCircle2 className="w-4.5 h-4.5 flex-shrink-0" />
            <span>Set limits to control high emission categories.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
