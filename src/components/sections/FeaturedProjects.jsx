import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi'

function FeaturedProjects({ projects }) {
  const containerRef = useRef(null)
  
  return (
    <section id="projects" ref={containerRef} className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-primary-500 font-medium mb-4 block"
            >
              Featured Work
            </motion.span>
            <h2 className="text-responsive-lg font-display font-bold text-white">
              Projects I've <span className="gradient-text">Built</span>
            </h2>
          </div>
          <Link to="/projects" className="mt-6 md:mt-0">
            <motion.div
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 text-dark-400 hover:text-primary-400 transition-colors"
            >
              View all projects
              <FiArrowRight />
            </motion.div>
          </Link>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-20">
          {projects?.slice(0, 3).map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index}
              isReversed={index % 2 !== 0}
            />
          ))}
        </div>

        {/* Empty state */}
        {(!projects || projects.length === 0) && (
          <div className="text-center py-20">
            <p className="text-dark-400">Projects loading...</p>
          </div>
        )}
      </div>
    </section>
  )
}

function ProjectCard({ project, index, isReversed }) {
  const cardRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center']
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1])

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
        isReversed ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {/* Project Image */}
      <motion.div
        style={{ y, scale }}
        className={`relative group ${isReversed ? 'lg:order-2' : ''}`}
      >
        <div className="relative overflow-hidden rounded-2xl gradient-border">
          <div className="relative aspect-video bg-dark-800 overflow-hidden">
            {project.thumbnail ? (
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-900/50 to-dark-900">
                <span className="text-6xl font-display font-bold gradient-text">
                  {project.title?.charAt(0) || 'P'}
                </span>
              </div>
            )}
            
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
              <div className="flex gap-4">
                {project.live_url && (
                  <motion.a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-white rounded-full text-dark-900"
                  >
                    <FiExternalLink size={20} />
                  </motion.a>
                )}
                {project.github_url && (
                  <motion.a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-dark-800 rounded-full text-white"
                  >
                    <FiGithub size={20} />
                  </motion.a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-2xl bg-gradient-to-r from-primary-500/20 to-accent-500/20 blur-xl" />
      </motion.div>

      {/* Project Info */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [50, 0]) }}
        className={isReversed ? 'lg:order-1' : ''}
      >
        <span className="text-primary-500 font-medium text-sm uppercase tracking-wider">
          Project {String(index + 1).padStart(2, '0')}
        </span>
        
        <h3 className="text-3xl md:text-4xl font-display font-bold text-white mt-2 mb-4">
          {project.title}
        </h3>
        
        <p className="text-dark-400 leading-relaxed mb-6">
          {project.short_description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech_stack_list?.slice(0, 5).map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 text-sm bg-dark-800/80 text-dark-300 rounded-full border border-dark-700"
            >
              {tech}
            </span>
          ))}
          {project.tech_stack_list?.length > 5 && (
            <span className="px-3 py-1 text-sm text-dark-500">
              +{project.tech_stack_list.length - 5} more
            </span>
          )}
        </div>

        {/* View Details Button */}
        <Link to={`/projects/${project.slug}`}>
          <motion.button
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-primary-400 font-medium group"
          >
            View Case Study
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default FeaturedProjects
