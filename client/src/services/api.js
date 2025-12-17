import axios from 'axios';

// Use environment variable for production, fallback to localhost for development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getMe: () => api.get('/auth/me'),
    updateProfile: (data) => api.put('/auth/profile', data)
};

// Users API (Admin only)
export const usersAPI = {
    getAll: () => api.get('/users'),
    getById: (id) => api.get(`/users/${id}`),
    update: (id, data) => api.put(`/users/${id}`, data),
    remove: (id) => api.delete(`/users/${id}`)
};

// Donations API
export const donationsAPI = {
    getAll: () => api.get('/donations'),
    getMy: () => api.get('/donations/my'),
    create: (data) => api.post('/donations', data),
    update: (id, data) => api.put(`/donations/${id}`, data),
    remove: (id) => api.delete(`/donations/${id}`)
};

// Emergency API
export const emergencyAPI = {
    getActive: () => api.get('/emergency'),
    getAll: () => api.get('/emergency/all'),
    create: (data) => api.post('/emergency', data),
    sendSOS: (data) => api.post('/emergency/sos', data),
    update: (id, data) => api.put(`/emergency/${id}`, data),
    remove: (id) => api.delete(`/emergency/${id}`)
};

// Volunteers API
export const volunteersAPI = {
    getAll: () => api.get('/volunteers'),
    getActiveCount: () => api.get('/volunteers/active'),
    getMy: () => api.get('/volunteers/my'),
    register: (data) => api.post('/volunteers', data),
    update: (id, data) => api.put(`/volunteers/${id}`, data),
    remove: (id) => api.delete(`/volunteers/${id}`)
};

// Login History API (Admin only)
export const loginHistoryAPI = {
    getAll: () => api.get('/login-history'),
    getByUser: (userId) => api.get(`/login-history/user/${userId}`),
    remove: (id) => api.delete(`/login-history/${id}`),
    clearAll: () => api.delete('/login-history')
};

export default api;
