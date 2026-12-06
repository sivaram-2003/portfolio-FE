import axios from 'axios'

// Create axios instance with base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// API service functions
export const profileService = {
  get: () => api.get('/profile/'),
}

export const projectService = {
  getAll: (params) => api.get('/projects/', { params }),
  getFeatured: () => api.get('/projects/', { params: { featured: true } }),
  getBySlug: (slug) => api.get(`/projects/${slug}/`),
}

export const skillService = {
  getAll: () => api.get('/skills/'),
}

export const experienceService = {
  getAll: () => api.get('/experience/'),
  getTimeline: () => api.get('/experience/timeline/'),
  getEducation: () => api.get('/experience/education/'),
}

export const contactService = {
  send: (data) => api.post('/contact/', data),
}

export default api
