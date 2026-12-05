import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Add a request interceptor to attach the JWT token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => API.post('/auth/register', userData),
  login: (userData) => API.post('/auth/login', userData),
  getProfile: () => API.get('/auth/profile'),
};

export const aiAPI = {
  resumeSuggest: (data) => API.post('/ai/resume-suggest', data),
  resumeAnalyze: (resumeContent) => API.post('/ai/resume-analyze', { resumeContent }),
  chat: (messages) => API.post('/ai/chat', { messages }),
};

export const interviewAPI = {
  start: (data) => API.post('/interviews', data),
  getInterviews: () => API.get('/interviews'),
  submitAnswer: (id, data) => API.put(`/interviews/${id}/answer`, data),
  complete: (id) => API.put(`/interviews/${id}/complete`),
};

export const roadmapAPI = {
  generate: (data) => API.post('/roadmaps', data),
  getRoadmaps: () => API.get('/roadmaps'),
  updateStep: (id, stepIndex, status) => API.put(`/roadmaps/${id}/step/${stepIndex}`, { status }),
};

export const applicationAPI = {
  getApplications: () => API.get('/applications'),
  addApplication: (data) => API.post('/applications', data),
  updateApplication: (id, data) => API.put(`/applications/${id}`, data),
  deleteApplication: (id) => API.delete(`/applications/${id}`),
};

export const skillGapAPI = {
  analyze: (data) => API.post('/skill-gap', data),
  getHistory: () => API.get('/skill-gap'),
};

export const careerAPI = {

  getAnalytics: () => API.get('/career/analytics'),
};

export default API;
