import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const api = axios.create({
    baseURL: API_BASE,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Attach JWT token to requests if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ===== Project APIs =====
export const getProjects = () => api.get('/projects');
export const getFeaturedProjects = () => api.get('/projects/featured');
export const getProjectById = (id) => api.get(`/projects/${id}`);
export const createProject = (data) => api.post('/projects', data);
export const updateProject = (id, data) => api.put(`/projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

// ===== Skill APIs =====
export const getSkills = () => api.get('/skills');
export const createSkill = (data) => api.post('/skills', data);
export const updateSkill = (id, data) => api.put(`/skills/${id}`, data);
export const deleteSkill = (id) => api.delete(`/skills/${id}`);

// ===== Admin APIs =====
export const adminLogin = (credentials) => api.post('/admin/login', credentials);
export const adminRegister = (data) => api.post('/admin/register', data);
export const verifyAdmin = () => api.get('/admin/verify');

// ===== Contact APIs =====
export const sendMessage = (data) => api.post('/contact', data);
export const getMessages = () => api.get('/contact');
export const markMessageRead = (id) => api.patch(`/contact/${id}`);
export const deleteMessage = (id) => api.delete(`/contact/${id}`);

export default api;
