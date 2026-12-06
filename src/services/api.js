import axios from 'axios'

// Create axios instance with base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// ============================================================
// Role Services (New - Primary API)
// ============================================================
export const roleService = {
  // Get all available roles
  getAll: () => api.get('/roles/'),
  
  // Get default role with full profile
  getDefault: () => api.get('/roles/default/'),
  
  // Get specific role details
  getBySlug: (slug) => api.get(`/roles/${slug}/`),
  
  // Get complete profile for a role (single call for everything)
  getFullProfile: (slug) => api.get(`/roles/${slug}/full-profile/`),
  
  // Get role-filtered content
  getSkills: (slug, params) => api.get(`/roles/${slug}/skills/`, { params }),
  getProjects: (slug, params) => api.get(`/roles/${slug}/projects/`, { params }),
  getExperiences: (slug) => api.get(`/roles/${slug}/experience/`),
  getCertifications: (slug) => api.get(`/roles/${slug}/certifications/`),
}

// ============================================================
// Profile Services
// ============================================================
export const profileService = {
  get: () => api.get('/profile/'),
}

// ============================================================
// Project Services (Non-role-filtered, for project detail page)
// ============================================================
export const projectService = {
  getAll: (params) => api.get('/projects/', { params }),
  getFeatured: () => api.get('/projects/', { params: { featured: true } }),
  getBySlug: (slug) => api.get(`/projects/${slug}/`),
}

// ============================================================
// Skill Services (Non-role-filtered)
// ============================================================
export const skillService = {
  getAll: () => api.get('/skills/'),
}

// ============================================================
// Experience Services (Non-role-filtered)
// ============================================================
export const experienceService = {
  getAll: () => api.get('/experience/'),
  getTimeline: () => api.get('/experience/timeline/'),
  getEducation: () => api.get('/experience/education/'),
}

// ============================================================
// Contact Service
// ============================================================
export const contactService = {
  send: (data) => api.post('/contact/', data),
}

export default api
