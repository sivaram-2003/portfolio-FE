import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi'
import Loading from '../components/ui/Loading'
import useFetch from '../hooks/useFetch'
import { projectService } from '../services/api'

function Projects() {
  const [filter, setFilter] = useState('all')
  const { data: projects, loading, error } = useFetch(() => projectService.getAll())

  const filteredProjects = projects?.filter(project => {
    if (filter === 'all') return true
    return project.status === filter
  })

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'completed', label: 'Completed' },
    { key: 'in_progress', label: 'In Progress' },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading message="Loading projects..." />
      </div>
    )
  }

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 font-medium mb-4 block">My Work</span>
          <h1 className="text-responsive-lg font-display font-bold text-white mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            A collection of mobile applications I've built, from concept to production.
            Each project showcases different skills and technologies.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center flex-wrap gap-3 mb-16"
        >
          {filters.map((f) => (
            <motion.button
              key={f.key}
              onClick={() => setFilter(f.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                filter === f.key
                  ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg shadow-primary-500/25'
                  : 'glass-light text-dark-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {f.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects?.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects?.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-dark-400 text-lg">No projects found.</p>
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
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl bg-dark-900 border border-dark-800 hover:border-primary-500/30 transition-all duration-500">
        {/* Image */}
        <div className="relative aspect-video overflow-hidden bg-dark-800">
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-900/30 to-dark-900">
              <span className="text-5xl font-display font-bold gradient-text">
                {project.title?.charAt(0) || 'P'}
              </span>
            </div>
          )}
          
          {/* Featured badge */}
          {project.is_featured && (
            <div className="absolute top-4 right-4 px-3 py-1 bg-primary-600/90 backdrop-blur-sm rounded-full text-xs font-medium text-white">
              Featured
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Quick links */}
          <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            {project.live_url && (
              <motion.a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-dark-900"
                onClick={(e) => e.stopPropagation()}
              >
                <FiExternalLink size={18} />
              </motion.a>
            )}
            {project.github_url && (
              <motion.a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-dark-800/90 backdrop-blur-sm rounded-lg text-white"
                onClick={(e) => e.stopPropagation()}
              >
                <FiGithub size={18} />
              </motion.a>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-display font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-dark-400 text-sm mb-4 line-clamp-2">
            {project.short_description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech_stack_list?.slice(0, 3).map((tech, i) => (
              <span
                key={i}
                className="px-2 py-1 text-xs bg-dark-800 text-dark-300 rounded"
              >
                {tech}
              </span>
            ))}
            {project.tech_stack_list?.length > 3 && (
              <span className="text-xs text-dark-500 py-1">
                +{project.tech_stack_list.length - 3}
              </span>
            )}
          </div>

          {/* View link */}
          <Link to={`/projects/${project.slug}`}>
            <motion.div
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 text-primary-400 font-medium text-sm"
            >
              View Details
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default Projects
