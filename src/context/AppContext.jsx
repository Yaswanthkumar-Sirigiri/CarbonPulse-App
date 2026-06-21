/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { computeEcoScore } from '../utils/carbonMath';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [activities, setActivities] = useState([]);
  const [goals, setGoals] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [toasts, setToasts] = useState([]);

  // Toast Notification Helpers
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  // Fetch initial data for User 1 (default user Jane Doe) on load
  const fetchAllData = useCallback(async (userId, showLoading = false) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      const userData = await api.getUser(userId);
      const userActivities = await api.getActivities(userId);
      const userGoals = await api.getGoals(userId);
      const allChallenges = await api.getChallenges();
      const userBadges = await api.getBadges(userId);

      setUser(userData);
      setActivities(userActivities);
      setGoals(userGoals);
      setChallenges(allChallenges);
      setBadges(userBadges);
    } catch (err) {
      console.error("Failed to load initial data from JSON server:", err);
      showToast("JSON Server not running - operating in offline/demo mode", "warning");
      
      // Setup default mock values in state if JSON server fails
      const demoUser = {
        id: "1",
        name: "Jane Doe",
        email: "jane@eco.com",
        password: "password123",
        ecoScore: 78,
        location: "Vijayawada, Andhra Pradesh",
        createdAt: "2026-06-01"
      };
      setUser(demoUser);
      setActivities([]);
      setGoals([]);
      setChallenges([]);
      setBadges([]);
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Load user on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAllData("1");
    // Apply saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [fetchAllData]);

  // Theme Toggler
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Core Math: Calculate Dynamic Eco-Score and check achievements
  const recalculateEcoScore = async (currentActivities, currentGoals, currentChallenges, currentBadges) => {
    if (!user) return;

    const totalEmissions = currentActivities.reduce((acc, curr) => acc + (Number(curr.emissions) || 0), 0);
    const completedGoals = currentGoals.filter(g => g.completed).length;
    const joinedChallengesCount = currentChallenges.filter(ch => ch.joined && ch.joined.includes(user.id)).length;
    const finalScore = computeEcoScore(totalEmissions, completedGoals, joinedChallengesCount, currentBadges.length);

    if (finalScore !== user.ecoScore) {
      const updatedUser = { ...user, ecoScore: finalScore };
      setUser(updatedUser);
      try {
        await api.updateUser(user.id, updatedUser);
      } catch (err) {
        console.warn("Could not sync updated Eco-Score with server", err);
      }
    }
  };

  // Badge Trigger Checks
  const checkNewBadges = async (latestActivities) => {
    if (!user) return;
    
    const earnedBadgeIds = badges.map(b => b.badgeId);
    const newBadgesToAdd = [];

    // 1. Green Commuter check: logged electric_bike, electric_car, or public transit
    const hasGreenCommuted = latestActivities.some(act => 
      act.category === 'transportation' && ['electric_bike', 'electric_car', 'public_transit', 'walk', 'cycle'].includes(act.type)
    );
    if (hasGreenCommuted && !earnedBadgeIds.includes('green_commuter')) {
      newBadgesToAdd.push({
        userId: user.id,
        badgeId: 'green_commuter',
        title: 'Green Commuter',
        description: 'Logged an electric vehicle, walk, cycle, or public transit ride.',
        earnedAt: new Date().toISOString().split('T')[0]
      });
    }

    // 2. Plant Power check: logged vegetarian or vegan meals
    const vegetarianCount = latestActivities.filter(act => 
      act.category === 'food' && ['vegetarian', 'vegan'].includes(act.type)
    ).length;
    if (vegetarianCount >= 3 && !earnedBadgeIds.includes('plant_power')) {
      newBadgesToAdd.push({
        userId: user.id,
        badgeId: 'plant_power',
        title: 'Plant Power',
        description: 'Logged 3 or more plant-based meals.',
        earnedAt: new Date().toISOString().split('T')[0]
      });
    }

    // 3. Energy Saver check: logged electric utility with very low footprint (< 5kg CO2)
    const lowEnergyLog = latestActivities.some(act =>
      act.category === 'energy' && act.emissions > 0 && act.emissions <= 5
    );
    if (lowEnergyLog && !earnedBadgeIds.includes('energy_saver')) {
      newBadgesToAdd.push({
        userId: user.id,
        badgeId: 'energy_saver',
        title: 'Energy Saver',
        description: 'Logged an energy usage activity under 5kg CO2.',
        earnedAt: new Date().toISOString().split('T')[0]
      });
    }

    if (newBadgesToAdd.length > 0) {
      const updatedBadges = [...badges];
      for (const badge of newBadgesToAdd) {
        try {
          const saved = await api.addBadge(badge);
          updatedBadges.push(saved);
          showToast(`🏆 Badge Unlocked: ${badge.title}!`, 'success');
        } catch {
          // Offline fallback
          const tempBadge = { ...badge, id: `temp-badge-${badge.badgeId}` };
          updatedBadges.push(tempBadge);
          showToast(`🏆 Badge Unlocked: ${badge.title}!`, 'success');
        }
      }
      setBadges(updatedBadges);
      recalculateEcoScore(activities, goals, challenges, updatedBadges);
    }
  };

  // Activity Actions
  const logActivity = async (activityData) => {
    try {
      const newActivity = {
        userId: user.id,
        ...activityData,
        date: activityData.date || new Date().toISOString().split('T')[0],
      };
      
      let saved;
      try {
        saved = await api.addActivity(newActivity);
      } catch {
        // Fallback for offline mode
        saved = { ...newActivity, id: `temp-act-${newActivity.category}-${activities.length + 1}` };
      }

      const updatedActivities = [saved, ...activities];
      setActivities(updatedActivities);
      showToast("Activity logged successfully!");
      
      // Evaluate badge criteria and update overall Eco-Score
      checkNewBadges(updatedActivities);
      recalculateEcoScore(updatedActivities, goals, challenges, badges);
      
      // Update goal tracking progress reactively if there are category matches
      updateGoalsProgress(activityData.category, activityData.emissions);

      return true;
    } catch {
      showToast("Failed to log activity", "error");
      return false;
    }
  };

  const deleteActivity = async (id) => {
    try {
      try {
        await api.deleteActivity(id);
      } catch {
        console.warn("Deleted offline");
      }
      const updated = activities.filter(act => act.id !== id);
      setActivities(updated);
      showToast("Activity deleted");
      recalculateEcoScore(updated, goals, challenges, badges);
    } catch {
      showToast("Error deleting activity", "error");
    }
  };

  // Goal Actions
  const addGoal = async (goalData) => {
    try {
      const newGoal = {
        userId: user.id,
        current: 0,
        completed: false,
        ...goalData
      };
      let saved;
      try {
        saved = await api.addGoal(newGoal);
      } catch {
        saved = { ...newGoal, id: `temp-goal-${newGoal.category}-${goals.length + 1}` };
      }
      const updated = [...goals, saved];
      setGoals(updated);
      showToast("Goal created successfully!");
      recalculateEcoScore(activities, updated, challenges, badges);
    } catch {
      showToast("Failed to add goal", "error");
    }
  };

  const toggleGoalCompleted = async (id) => {
    try {
      const goalToToggle = goals.find(g => g.id === id);
      if (!goalToToggle) return;

      const updatedGoal = { ...goalToToggle, completed: !goalToToggle.completed };
      try {
        await api.updateGoal(id, updatedGoal);
      } catch {
        console.warn("Goal updated offline");
      }

      const updatedGoals = goals.map(g => g.id === id ? updatedGoal : g);
      setGoals(updatedGoals);
      showToast(updatedGoal.completed ? "Goal completed! Keep it up! 🎉" : "Goal marked incomplete");
      recalculateEcoScore(activities, updatedGoals, challenges, badges);
    } catch {
      showToast("Failed to update goal", "error");
    }
  };

  // Update current progress for matching goals when a new activity is logged
  const updateGoalsProgress = (category, emissions) => {
    const updatedGoals = goals.map(g => {
      if (g.category === category && !g.completed) {
        const newProgress = Number((g.current + Number(emissions)).toFixed(2));
        const isCompleted = newProgress >= g.target; // If target reached
        const updatedG = { ...g, current: newProgress, completed: isCompleted };
        
        try {
          api.updateGoal(g.id, updatedG);
        } catch {
          console.warn("Could not sync goal progress offline");
        }
        
        if (isCompleted) {
          showToast(`🎯 Goal Met: ${g.title}!`, 'success');
        }
        return updatedG;
      }
      return g;
    });
    setGoals(updatedGoals);
  };

  // Join/Leave Community Challenges
  const toggleChallengeJoin = async (challengeId) => {
    try {
      const challenge = challenges.find(c => c.id === challengeId);
      if (!challenge) return;

      const joinedList = challenge.joined || [];
      const isJoined = joinedList.includes(user.id);
      
      const newJoinedList = isJoined 
        ? joinedList.filter(id => id !== user.id)
        : [...joinedList, user.id];

      const updatedChallenge = {
        ...challenge,
        participants: challenge.participants + (isJoined ? -1 : 1),
        joined: newJoinedList
      };

      try {
        await api.updateChallenge(challengeId, updatedChallenge);
      } catch {
        console.warn("Challenge toggled offline");
      }

      const updatedChallenges = challenges.map(c => c.id === challengeId ? updatedChallenge : c);
      setChallenges(updatedChallenges);
      showToast(isJoined ? "Left the challenge" : "Successfully joined challenge! Let's hit the target! 🚀");
      
      recalculateEcoScore(activities, goals, updatedChallenges, badges);
    } catch {
      showToast("Error joining challenge", "error");
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      activities,
      goals,
      challenges,
      badges,
      loading,
      theme,
      toasts,
      toggleTheme,
      logActivity,
      deleteActivity,
      addGoal,
      toggleGoalCompleted,
      toggleChallengeJoin,
      showToast,
      refetchData: () => fetchAllData(user?.id || "1")
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
