import axios from 'axios';

const API_URL = 'https://carbonpulse-server.onrender.com';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Cache for simulated offline mode if JSON server is down
const getLocalFallback = (key, defaultVal) => {
  const cached = localStorage.getItem(`cache_${key}`);
  return cached ? JSON.parse(cached) : defaultVal;
};

const setLocalFallback = (key, val) => {
  localStorage.setItem(`cache_${key}`, JSON.stringify(val));
};

export const api = {
  // Authentication & Users
  getUsers: () => apiClient.get('/users').then(res => res.data),
  getUser: (id) => apiClient.get(`/users/${id}`).then(res => res.data),
  updateUser: (id, data) => apiClient.put(`/users/${id}`, data).then(res => res.data),
  createUser: (data) => apiClient.post('/users', data).then(res => res.data),

  // Activities
  getActivities: (userId) => apiClient.get(`/activities?userId=${userId}`).then(res => res.data),
  addActivity: (activity) => apiClient.post('/activities', activity).then(res => res.data),
  updateActivity: (id, activity) => apiClient.put(`/activities/${id}`, activity).then(res => res.data),
  deleteActivity: (id) => apiClient.delete(`/activities/${id}`).then(res => res.data),

  // Goals
  getGoals: (userId) => apiClient.get(`/goals?userId=${userId}`).then(res => res.data),
  addGoal: (goal) => apiClient.post('/goals', goal).then(res => res.data),
  updateGoal: (id, goal) => apiClient.put(`/goals/${id}`, goal).then(res => res.data),
  deleteGoal: (id) => apiClient.delete(`/goals/${id}`).then(res => res.data),

  // Recommendations
  getRecommendations: (userId) => apiClient.get(`/recommendations?userId=${userId}`).then(res => res.data),
  addRecommendation: (recommendation) => apiClient.post('/recommendations', recommendation).then(res => res.data),
  updateRecommendation: (id, recommendation) => apiClient.put(`/recommendations/${id}`, recommendation).then(res => res.data),

  // Challenges
  getChallenges: () => apiClient.get('/challenges').then(res => res.data),
  updateChallenge: (id, challenge) => apiClient.put(`/challenges/${id}`, challenge).then(res => res.data),

  // Badges
  getBadges: (userId) => apiClient.get(`/badges?userId=${userId}`).then(res => res.data),
  addBadge: (badge) => apiClient.post('/badges', badge).then(res => res.data),
};
