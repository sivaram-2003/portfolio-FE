import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiExternalLink, FiGithub, FiCalendar } from 'react-icons/fi'
import Loading from '../components/ui/Loading'
import useFetch from '../hooks/useFetch'
import { projectService } from '../services/api'

function ProjectDetail() {
  const { slug } = useParams()
  const { data: project, loading, error } = useFetch(
    () => projectService.getBySlug(slug),
    [slug]
  )

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading message="Loading project..." />
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">Project Not Found</h2>
          <p className="text-dark-400 mb-8">The project you're looking for doesn't exist.</p>
          <Link to="/projects">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-full font-medium text-white"
            >
              Back to Projects
            </motion.button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-dark-400 hover:text-primary-400 transition-colors mb-8"
          >
            <FiArrowLeft /> Back to Projects
          </Link>
        </motion.div>

        {/* Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            {project.status === 'completed' && (
              <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm font-medium">
                Completed
              </span>
            )}
            {project.status === 'in_progress' && (
              <span className="px-3 py-1 bg-yellow-500/10 text-yellow-400 rounded-full text-sm font-medium">
                In Progress
              </span>
            )}
            {project.is_featured && (
              <span className="px-3 py-1 bg-primary-500/10 text-primary-400 rounded-full text-sm font-medium">
                Featured
              </span>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            {project.title}
          </h1>
          <p className="text-xl text-dark-400">{project.short_description}</p>
        </motion.div>

        {/* Thumbnail */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-10"
        >
          <div className="relative overflow-hidden rounded-3xl gradient-border">
            {project.thumbnail ? (
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-auto"
              />
            ) : (
              <div className="aspect-video bg-gradient-to-br from-primary-900/30 to-dark-900 flex items-center justify-center">
                <span className="text-8xl font-display font-bold gradient-text">
                  {project.title?.charAt(0) || 'P'}
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-12"
        >
          {project.live_url && (
            <motion.a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-full font-medium text-white shadow-lg shadow-primary-500/25"
            >
              <FiExternalLink /> Live Demo
            </motion.a>
          )}
          {project.github_url && (
            <motion.a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 glass-light rounded-full font-medium text-white hover:bg-white/10"
            >
              <FiGithub /> View Code
            </motion.a>
          )}
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-xl font-display font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-3">
            {project.tech_stack_list?.map((tech, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                className="px-4 py-2 bg-gradient-to-r from-primary-500/10 to-accent-500/10 text-primary-300 rounded-full font-medium border border-primary-500/20"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-xl font-display font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            About This Project
          </h2>
          <div className="prose prose-lg prose-invert max-w-none">
            {project.description.split('\n').map((paragraph, index) => (
              <p key={index} className="text-dark-300 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Additional Images */}
        {project.images?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="text-xl font-display font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Screenshots
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.images.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="rounded-2xl overflow-hidden border border-dark-800 group"
                >
                  <img
                    src={image.image}
                    alt={image.caption || project.title}
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                  />
                  {image.caption && (
                    <div className="p-4 bg-dark-900/80">
                      <p className="text-dark-400 text-sm">{image.caption}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 pt-10 border-t border-dark-800"
        >
          <Link to="/projects">
            <motion.button
              whileHover={{ x: -5 }}
              className="flex items-center gap-2 text-dark-400 hover:text-primary-400 transition-colors"
            >
              <FiArrowLeft /> View All Projects
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default ProjectDetail
