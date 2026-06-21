import React from 'react';
import { Trophy, Users, Globe, Flame, ShieldAlert, Award, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

// Mock leaderboard users (representing top performers in the community)
const LEADERBOARD = [
  { rank: 1, name: 'Srinivas Rao', score: 96, level: 'Eco-Champion', location: 'Vijayawada', badges: ['green_commuter', 'plant_power', 'energy_saver'] },
  { rank: 2, name: 'Ananya Reddy', score: 92, level: 'Eco-Champion', location: 'Guntur', badges: ['green_commuter', 'energy_saver'] },
  { rank: 3, name: 'Rahul Varma', score: 88, level: 'Eco-Leader', location: 'Vijayawada', badges: ['plant_power', 'energy_saver'] },
  { rank: 4, name: 'Priya Sharma', score: 85, level: 'Eco-Leader', location: 'Hyderabad', badges: ['green_commuter'] },
  { rank: 5, name: 'Karthik S', score: 81, level: 'Eco-Leader', location: 'Vijayawada', badges: ['plant_power'] }
];

export const Community = () => {
  const { challenges, toggleChallengeJoin, user } = useApp();

  const isJoined = (ch) => {
    return user && ch.joined && ch.joined.includes(user.id);
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300';
    if (rank === 2) return 'bg-gray-150 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    if (rank === 3) return 'bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300';
    return 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400';
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-black text-gray-800 dark:text-white leading-none tracking-tight">Community & Leaderboard</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Join challenges, check the global rankings, and scale our collective ecological impact.
        </p>
      </div>

      {/* Global Impact Summary Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-5 border border-gray-200/60 dark:border-gray-800/60 flex items-center gap-4">
          <div className="p-3 bg-forest-100 text-forest-600 dark:bg-forest-900/40 dark:text-forest-400 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-black text-gray-800 dark:text-white">1,420</span>
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wide">Active Members</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-200/60 dark:border-gray-800/60 flex items-center gap-4">
          <div className="p-3 bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 rounded-xl">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-black text-gray-800 dark:text-white">12,450 kg</span>
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wide">CO2 Offsets Saved</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-200/60 dark:border-gray-800/60 flex items-center gap-4">
          <div className="p-3 bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 rounded-xl">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-black text-gray-800 dark:text-white">3</span>
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wide">Active Campaigns</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Challenges vs Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Active Challenges */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-forest-600" /> Active Community Challenges
          </h3>

          <div className="space-y-6">
            {challenges.map((ch) => {
              const joined = isJoined(ch);
              return (
                <div
                  key={ch.id}
                  className={`glass-card rounded-2xl p-6 border transition-theme flex flex-col justify-between ${
                    joined 
                      ? 'border-forest-200 bg-forest-50/20 dark:border-forest-950/20' 
                      : 'border-gray-205 dark:border-gray-800/60'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded text-white bg-forest-600 uppercase tracking-wide">
                          {ch.category}
                        </span>
                        <span className="text-[10px] text-gray-400 font-medium">Target Offset: {ch.targetEmissionReduction} kg CO2</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 dark:text-white">{ch.title}</h4>
                      <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">{ch.description}</p>
                    </div>

                    <button
                      onClick={() => toggleChallengeJoin(ch.id)}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-theme whitespace-nowrap shadow-sm border ${
                        joined
                          ? 'bg-transparent text-gray-500 hover:text-rose-500 hover:border-rose-200 hover:bg-rose-50 border-gray-250 dark:border-gray-700 dark:text-gray-400'
                          : 'bg-forest-600 border-forest-650 hover:bg-forest-700 text-white'
                      }`}
                    >
                      {joined ? 'Leave Challenge' : 'Join Challenge'}
                    </button>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-150 dark:border-gray-800 flex justify-between text-xs text-gray-400 font-medium">
                    <span>Duration: {ch.startDate} to {ch.endDate}</span>
                    <span className="font-semibold text-gray-600 dark:text-gray-300">
                      👥 {ch.participants} participants joined
                    </span>
                  </div>
                </div>
              );
            })}

            {challenges.length === 0 && (
              <div className="py-12 text-center text-xs text-gray-400 font-semibold border border-dashed border-gray-200 dark:border-gray-700 rounded-2xl">
                No active challenges available.
              </div>
            )}
          </div>
        </div>

        {/* Right: Leaderboard */}
        <div className="glass-card rounded-2xl p-6 border border-gray-200/60 dark:border-gray-800/60 space-y-6 h-fit">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-forest-600" /> Leaderboard Rankings
          </h3>

          <div className="space-y-4">
            {/* User score ( Jane Doe ) at Rank 6 ( if not in top 5 ) */}
            {user && (
              <div className="bg-forest-50/50 dark:bg-forest-950/20 border border-forest-150 dark:border-forest-900 rounded-xl p-3 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs bg-forest-600 text-white shadow-sm">
                    #6
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-gray-800 dark:text-white">{user.name} (You)</span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Level 3 Eco-Leader</span>
                  </div>
                </div>
                <span className="text-base font-black text-forest-600 dark:text-forest-400">{user.ecoScore} pts</span>
              </div>
            )}

            <div className="divide-y divide-gray-150 dark:divide-gray-800">
              {LEADERBOARD.map((item) => (
                <div key={item.rank} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${getRankBadge(item.rank)}`}>
                      #{item.rank}
                    </span>
                    <div>
                      <span className="block text-xs font-bold text-gray-700 dark:text-gray-200">{item.name}</span>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold">{item.location} • {item.level}</span>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{item.score} pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
