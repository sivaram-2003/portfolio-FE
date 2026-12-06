import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi'
import { useRole } from '../context/RoleContext'
import Loading from '../components/ui/Loading'

function Projects() {
  const [filter, setFilter] = useState('all')
  const { projects, loading } = useRole()

  const filteredProjects = projects?.filter(project => {
    if (filter === 'all') return true
    if (filter === 'featured') return project.is_featured
    return project.status === filter
  })

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'featured', label: 'Featured' },
    { key: 'completed', label: 'Completed' },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading message="Loading projects..." />
      </div>
    )
  }

  return (
    <div className="pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="text-primary-400 text-xs sm:text-sm font-medium mb-2 sm:mb-3 block">My Work</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 sm:mb-6">
            Featured <span className="text-primary-400">Projects</span>
          </h1>
          <p className="text-dark-400 max-w-xl mx-auto text-sm sm:text-base md:text-lg px-4">
            A collection of mobile applications I've built, from concept to production.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center flex-wrap gap-2 sm:gap-3 mb-10 sm:mb-12 md:mb-16"
        >
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-medium transition-all ${
                filter === f.key
                  ? 'bg-primary-500 text-white'
                  : 'bg-dark-800 text-dark-400 hover:text-white hover:bg-dark-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects?.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index} 
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects?.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 sm:py-20"
          >
            <p className="text-dark-400 text-sm sm:text-base">No projects found for this filter.</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-dark-900/50 border border-dark-800 hover:border-primary-500/30 transition-all duration-300">
        
        {/* Image */}
        <div className="relative aspect-video overflow-hidden bg-dark-800">
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-900/30 to-dark-900">
              <span className="text-4xl sm:text-5xl font-display font-bold text-primary-400">
                {project.title?.charAt(0) || 'P'}
              </span>
            </div>
          )}
          
          {/* Featured badge */}
          {project.is_featured && (
            <div className="absolute top-3 right-3 px-2 sm:px-3 py-1 bg-primary-500/90 backdrop-blur-sm rounded-full text-[10px] sm:text-xs font-medium text-white">
              Featured
            </div>
          )}

          {/* Hover overlay with links */}
          <div className="absolute inset-0 bg-dark-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 bg-white rounded-lg text-dark-900 hover:scale-110 transition-transform"
                onClick={(e) => e.stopPropagation()}
              >
                <FiExternalLink size={18} />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 bg-dark-800 rounded-lg text-white hover:scale-110 transition-transform"
                onClick={(e) => e.stopPropagation()}
              >
                <FiGithub size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 md:p-6">
          <h3 className="text-base sm:text-lg md:text-xl font-display font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-dark-400 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
            {project.short_description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
            {project.tech_stack_list?.slice(0, 3).map((tech, i) => (
              <span
                key={i}
                className="px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs bg-dark-800 text-dark-400 rounded"
              >
                {tech}
              </span>
            ))}
            {project.tech_stack_list?.length > 3 && (
              <span className="text-[10px] sm:text-xs text-dark-500 py-0.5 sm:py-1">
                +{project.tech_stack_list.length - 3}
              </span>
            )}
          </div>

          {/* View link */}
          <Link to={`/projects/${project.slug}`}>
            <div className="flex items-center gap-1.5 sm:gap-2 text-primary-400 font-medium text-xs sm:text-sm group/link">
              View Details
              <FiArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default Projects
