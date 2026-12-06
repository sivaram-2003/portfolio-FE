import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown, FiCheck } from 'react-icons/fi'
import { useRole } from '../../context/RoleContext'

// Icon mapping for roles
const roleIcons = {
  mobile: '📱',
  code: '💻',
  react: '⚛️',
  flutter: '🦋',
  cloud: '☁️',
  default: '👨‍💻'
}

function RoleSwitcher({ variant = 'dropdown' }) {
  const { roles, activeRole, switchRole, loading } = useRole()
  const [isOpen, setIsOpen] = useState(false)

  if (!activeRole || roles.length <= 1) return null

  const getIcon = (iconName) => roleIcons[iconName] || roleIcons.default

  if (variant === 'pills') {
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {roles.map((role) => (
          <motion.button
            key={role.slug}
            onClick={() => switchRole(role.slug)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
              activeRole.slug === role.slug
                ? 'text-white shadow-lg'
                : 'bg-dark-800/50 text-dark-400 hover:text-white hover:bg-dark-800'
            }`}
            style={activeRole.slug === role.slug ? {
              backgroundColor: role.theme_color,
              boxShadow: `0 4px 20px ${role.theme_color}40`
            } : {}}
          >
            <span>{getIcon(role.icon)}</span>
            <span>{role.name}</span>
          </motion.button>
        ))}
      </div>
    )
  }

  // Dropdown variant (default)
  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-800/80 border border-dark-700 hover:border-dark-600 transition-colors"
        whileTap={{ scale: 0.98 }}
      >
        <span 
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: activeRole.theme_color }}
        />
        <span className="text-sm font-medium text-white">
          {activeRole.name}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <FiChevronDown className="text-dark-400" size={16} />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown Menu */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full right-0 mt-2 w-64 py-2 bg-dark-900 border border-dark-700 rounded-xl shadow-xl z-50"
            >
              <div className="px-3 py-2 border-b border-dark-800">
                <p className="text-xs text-dark-500 uppercase tracking-wider font-medium">
                  View as
                </p>
              </div>
              
              {roles.map((role) => (
                <button
                  key={role.slug}
                  onClick={() => {
                    switchRole(role.slug)
                    setIsOpen(false)
                  }}
                  className={`w-full px-3 py-2.5 flex items-center gap-3 hover:bg-dark-800/50 transition-colors ${
                    activeRole.slug === role.slug ? 'bg-dark-800/30' : ''
                  }`}
                >
                  <span 
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                    style={{ backgroundColor: `${role.theme_color}20` }}
                  >
                    {getIcon(role.icon)}
                  </span>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-white">{role.name}</p>
                    <p className="text-xs text-dark-500">{role.skill_count} skills • {role.project_count} projects</p>
                  </div>
                  {activeRole.slug === role.slug && (
                    <FiCheck className="text-primary-400" size={16} />
                  )}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default RoleSwitcher
