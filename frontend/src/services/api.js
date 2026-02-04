import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ========== AUTH ==========
export const register = async (username, email, password) => {
  const response = await api.post('/auth/register', { username, email, password });
  return response.data;
};

export const login = async (username, password) => {
  const response = await api.post('/auth/login', { username, password });
  return response.data;
};

export const logout = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

// ========== TRACKS ==========
export const getAllTracks = async () => {
  const response = await api.get('/tracks');
  return response.data;
};

export const getTrack = async (id) => {
  const response = await api.get(`/tracks/${id}`);
  return response.data;
};

export const searchTracks = async (query) => {
  const response = await api.get(`/tracks/search?q=${encodeURIComponent(query)}`);
  return response.data;
};

export const getRandomTrack = async (preferences = {}) => {
  const params = new URLSearchParams();
  if (preferences.energy) params.append('energy', preferences.energy);
  if (preferences.tempo) params.append('tempo', preferences.tempo);
  if (preferences.mood) params.append('mood', preferences.mood);
  if (preferences.genre) params.append('genre', preferences.genre);
  
  const response = await api.get(`/tracks/random?${params.toString()}`);
  return response.data;
};

export const getGenres = async () => {
  const response = await api.get('/tracks/genres');
  return response.data;
};

// ========== REVIEWS ==========
export const getMyReviews = async () => {
  const response = await api.get('/reviews/my');
  return response.data;
};

export const getMyStats = async () => {
  const response = await api.get('/reviews/stats');
  return response.data;
};

export const createReview = async (trackId, rating, comment) => {
  const response = await api.post('/reviews', { track_id: trackId, rating, comment });
  return response.data;
};

export const deleteReview = async (reviewId) => {
  const response = await api.delete(`/reviews/${reviewId}`);
  return response.data;
};

// ========== PROFILE ==========
export const updateProfile = async (data) => {
  const response = await api.put('/auth/profile', data);
  return response.data;
};

export const changePassword = async (currentPassword, newPassword) => {
  const response = await api.put('/auth/password', { current_password: currentPassword, new_password: newPassword });
  return response.data;
};

export const deleteAccount = async (password) => {
  const response = await api.delete('/auth/account', { data: { password } });
  return response.data;
};