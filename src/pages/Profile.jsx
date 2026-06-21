import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CarbonDnaProfile } from '../components/functional/CarbonDnaProfile';
import { CarbonTwinSimulator } from '../components/functional/CarbonTwinSimulator';
import { GoalTracker } from '../components/functional/GoalTracker';
import { Award, ShieldCheck, MapPin, Calendar, Star, CheckSquare } from 'lucide-react';

const ALL_BADGES = [
  { id: 'green_commuter', title: 'Green Commuter', description: 'Log public transit, a walk, cycle, or electric vehicle ride.', icon: '🚗' },
  { id: 'plant_power', title: 'Plant Power', description: 'Log 3 plant-based meals in a single day.', icon: '🥗' },
  { id: 'energy_saver', title: 'Energy Saver', description: 'Log an energy usage activity under 5kg CO2.', icon: '⚡' },
  { id: 'zero_waste', title: 'Zero Waste Pro', description: 'Log composted or recycled waste above 5kg.', icon: '♻️' },
  { id: 'badge_collector', title: 'Badge Collector', description: 'Unlock 3 distinct achievement badges.', icon: '🏆' }
];

export const Profile = () => {
  const { user, badges } = useApp();
  const [activeTab, setActiveTab] = useState('simulators');

  const earnedBadgeIds = badges.map(b => b.badgeId);

  const getScoreRating = (score) => {
    if (score >= 80) return 'Green Commuter Expert';
    if (score >= 50) return 'Eco-Leader';
    return 'Environmental Rookie';
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Profile Overview Card */}
      {user && (
        <div className="glass-card rounded-3xl p-6 border border-gray-200/60 dark:border-gray-800/60 flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-forest-600 text-white font-black text-3xl flex items-center justify-center shadow-lg shadow-forest-600/20">
            {user.name.charAt(0)}
          </div>

          <div className="space-y-2 text-center md:text-left flex-grow">
            <h2 className="text-2xl font-black text-gray-800 dark:text-white leading-none">{user.name}</h2>
            <p className="text-sm text-forest-600 dark:text-forest-400 font-bold uppercase tracking-wider">
              {getScoreRating(user.ecoScore)} • Level {Math.floor(user.ecoScore / 20) + 1}
            </p>
            
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-gray-400 dark:text-gray-500 justify-center md:justify-start pt-1">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-gray-400" /> {user.location}</span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-gray-400" /> Joined {user.createdAt}</span>
              <span className="flex items-center gap-1"><Star className="w-4 h-4 text-forest-500 fill-forest-500/20" /> Eco-Score: {user.ecoScore}/100</span>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 p-1 bg-gray-100 dark:bg-gray-850 rounded-2xl border border-gray-200/60 dark:border-gray-800">
        <button
          onClick={() => setActiveTab('simulators')}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-theme ${
            activeTab === 'simulators'
              ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow'
              : 'text-gray-500 hover:text-gray-750 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" /> DNA & Carbon Twin Simulators
        </button>

        <button
          onClick={() => setActiveTab('goals')}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-theme ${
            activeTab === 'goals'
              ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow'
              : 'text-gray-500 hover:text-gray-750 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
        >
          <CheckSquare className="w-4 h-4" /> Weekly Budgets
        </button>

        <button
          onClick={() => setActiveTab('badges')}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-theme ${
            activeTab === 'badges'
              ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow'
              : 'text-gray-500 hover:text-gray-750 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
        >
          <Award className="w-4 h-4" /> Achievements & Badges
        </button>
      </div>

      {/* Tab Contents */}
      <div className="space-y-8">
        {activeTab === 'simulators' && (
          <div className="space-y-8">
            <CarbonDnaProfile />
            <CarbonTwinSimulator />
          </div>
        )}

        {activeTab === 'goals' && (
          <GoalTracker />
        )}

        {activeTab === 'badges' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <Award className="w-6 h-6 text-forest-600" /> Eco Badges & Milestones
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Gamify your tracking. Complete sustainability activities to unlock achievements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {ALL_BADGES.map(badge => {
                const earned = earnedBadgeIds.includes(badge.id);
                const matchingEarnedBadge = badges.find(b => b.badgeId === badge.id);

                return (
                  <div
                    key={badge.id}
                    className={`glass-card rounded-2xl p-5 border text-center transition-theme flex flex-col justify-between items-center ${
                      earned
                        ? 'border-forest-200 bg-forest-50/20 dark:border-forest-950/20 shadow-md shadow-forest-100/10'
                        : 'border-gray-200/60 dark:border-gray-800/60 opacity-50 grayscale'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-3">
                      <span className="text-4xl filter drop-shadow-sm">{badge.icon}</span>
                      
                      <div>
                        <h4 className="text-sm font-bold text-gray-800 dark:text-white">{badge.title}</h4>
                        <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-relaxed mt-1">{badge.description}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-150 dark:border-gray-850 w-full text-center">
                      {earned ? (
                        <span className="text-[9px] font-bold text-forest-600 dark:text-forest-400 bg-forest-100 dark:bg-forest-900/60 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Earned {matchingEarnedBadge?.earnedAt || 'Recently'}
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Locked
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
