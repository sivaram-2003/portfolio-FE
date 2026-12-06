import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { roleService } from '../services/api'

const RoleContext = createContext(null)

export function RoleProvider({ children }) {
  const [roles, setRoles] = useState([])
  const [activeRole, setActiveRole] = useState(null)
  const [roleData, setRoleData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch all available roles
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await roleService.getAll()
        setRoles(response.data)
        
        // Check URL for role slug
        const pathSlug = window.location.pathname.split('/').filter(Boolean)[0]
        const roleFromUrl = response.data.find(r => r.slug === pathSlug)
        
        if (roleFromUrl) {
          setActiveRole(roleFromUrl)
        } else {
          // Use default role
          const defaultRole = response.data.find(r => r.is_default) || response.data[0]
          setActiveRole(defaultRole)
        }
      } catch (err) {
        setError(err.message)
        console.error('Failed to fetch roles:', err)
      }
    }
    
    fetchRoles()
  }, [])

  // Fetch full profile when active role changes
  useEffect(() => {
    if (!activeRole) return

    const fetchRoleData = async () => {
      setLoading(true)
      try {
        const response = await roleService.getFullProfile(activeRole.slug)
        setRoleData(response.data)
        
        // Update CSS custom property for theme color
        document.documentElement.style.setProperty('--role-color', activeRole.theme_color)
      } catch (err) {
        setError(err.message)
        console.error('Failed to fetch role data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchRoleData()
  }, [activeRole])

  // Switch to a different role
  const switchRole = useCallback((roleSlug) => {
    const role = roles.find(r => r.slug === roleSlug)
    if (role) {
      setActiveRole(role)
      // Update URL without page reload
      window.history.pushState({}, '', `/${roleSlug}`)
    }
  }, [roles])

  // Get theme color with fallback
  const themeColor = activeRole?.theme_color || '#8B5CF6'

  const value = {
    roles,
    activeRole,
    roleData,
    loading,
    error,
    switchRole,
    themeColor,
    // Convenience getters
    skills: roleData?.skills || [],
    projects: roleData?.projects || [],
    experiences: roleData?.experiences || [],
    certifications: roleData?.certifications || [],
  }

  return (
    <RoleContext.Provider value={value}>
      {children}
    </RoleContext.Provider>
  )
}

export function useRole() {
  const context = useContext(RoleContext)
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider')
  }
  return context
}

export default RoleContext
