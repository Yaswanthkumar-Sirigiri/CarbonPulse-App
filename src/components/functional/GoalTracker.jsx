import { useState } from 'react';
import { Target, Plus, CheckCircle2, Circle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const GoalTracker = () => {
  const { goals, addGoal, toggleGoalCompleted } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newGoal, setNewGoal] = useState(() => ({
    title: '',
    category: 'transportation',
    target: 10,
    unit: 'kg CO2',
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 7 days from now
  }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newGoal.title.trim()) return;
    
    addGoal({
      ...newGoal,
      target: Number(newGoal.target),
      current: 0,
      completed: false
    });
    
    // Reset
    setNewGoal({
      title: '',
      category: 'transportation',
      target: 10,
      unit: 'kg CO2',
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
    setShowAddForm(false);
  };

  const getPercentage = (current, target) => {
    if (target === 0) return 0;
    return Math.min(100, Math.round((current / target) * 100));
  };

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'transportation': return 'bg-blue-500';
      case 'food': return 'bg-emerald-500';
      case 'energy': return 'bg-amber-500';
      case 'shopping': return 'bg-indigo-500';
      default: return 'bg-rose-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <Target className="w-6 h-6 text-forest-600" /> Weekly Goals & Budgets
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Stay on track by capping emissions in specific lifestyle categories.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-4 py-2 bg-forest-600 text-white text-sm font-bold rounded-xl shadow hover:bg-forest-700 transition-theme"
        >
          <Plus className="w-4 h-4" /> Set Budget Goal
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 border border-forest-200 dark:border-forest-800 space-y-4 animate-slide-down">
          <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300">Set a New Weekly Emission Budget Limit</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="goal-title-input" className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase">Goal Label</label>
              <input
                id="goal-title-input"
                type="text"
                placeholder="e.g. Limit car trips, Eat salad..."
                required
                value={newGoal.title}
                onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
              />
            </div>

            <div>
              <label htmlFor="goal-category-select" className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase">Target Category</label>
              <select
                id="goal-category-select"
                value={newGoal.category}
                onChange={(e) => setNewGoal(prev => ({ ...prev, category: e.target.value }))}
                className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
              >
                <option value="transportation">Transportation</option>
                <option value="food">Diet & Food</option>
                <option value="energy">Home Energy</option>
                <option value="shopping">Shopping</option>
                <option value="waste">Waste Management</option>
              </select>
            </div>

            <div>
              <label htmlFor="goal-target-input" className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase">Emissions Cap (kg CO2)</label>
              <input
                id="goal-target-input"
                type="number"
                min="1"
                required
                value={newGoal.target}
                onChange={(e) => setNewGoal(prev => ({ ...prev, target: e.target.value }))}
                className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
              />
            </div>

            <div>
              <label htmlFor="goal-deadline-input" className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase">Target Deadline</label>
              <input
                id="goal-deadline-input"
                type="date"
                required
                value={newGoal.deadline}
                onChange={(e) => setNewGoal(prev => ({ ...prev, deadline: e.target.value }))}
                className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-theme"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-forest-600 text-white text-sm font-bold rounded-xl hover:bg-forest-700 transition-theme"
            >
              Create Goal
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {goals.map((goal) => {
          const pct = getPercentage(goal.current, goal.target);
          const capExceeded = goal.current > goal.target;

          return (
            <div
              key={goal.id}
              className={`glass-card rounded-2xl p-5 border transition-theme flex flex-col justify-between ${
                goal.completed 
                  ? 'border-emerald-200 bg-emerald-50/20 dark:border-emerald-950/25 dark:bg-emerald-950/5' 
                  : capExceeded 
                    ? 'border-rose-200 bg-rose-50/20 dark:border-rose-950/25' 
                    : 'border-gray-200/60 dark:border-gray-800/60'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white uppercase ${getCategoryColor(goal.category)}`}>
                    {goal.category}
                  </span>
                  
                  <button
                    onClick={() => toggleGoalCompleted(goal.id)}
                    className="text-gray-400 hover:text-forest-600 dark:hover:text-forest-400 transition-theme"
                  >
                    {goal.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                </div>

                <h4 className="text-base font-bold text-gray-800 dark:text-white line-clamp-1">{goal.title}</h4>
                <p className="text-xs text-gray-400 mt-1">Deadline: {goal.deadline}</p>
              </div>

              <div className="mt-5 space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-500 dark:text-gray-400">Current: {goal.current} kg</span>
                  <span className="text-gray-700 dark:text-gray-200">Budget Limit: {goal.target} kg</span>
                </div>
                
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      goal.completed 
                        ? 'bg-emerald-500' 
                        : capExceeded 
                          ? 'bg-rose-500' 
                          : 'bg-forest-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-[10px] font-bold pt-1">
                  <span>{pct}% Used</span>
                  {capExceeded ? (
                    <span className="text-rose-500">Over budget limit!</span>
                  ) : goal.completed ? (
                    <span className="text-emerald-500">Budget Target Secured</span>
                  ) : (
                    <span className="text-forest-500">Within Budget</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {goals.length === 0 && (
          <div className="col-span-full py-10 flex flex-col items-center justify-center border border-dashed border-gray-200 dark:border-gray-700 rounded-2xl">
            <span className="text-sm font-semibold text-gray-400">No active emission budget goals yet.</span>
            <button
              onClick={() => setShowAddForm(true)}
              className="text-xs text-forest-600 dark:text-forest-400 font-bold mt-2 hover:underline"
            >
              Set one up now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
