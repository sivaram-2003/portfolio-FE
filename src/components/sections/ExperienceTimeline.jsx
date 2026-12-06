import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMapPin, FiChevronDown } from 'react-icons/fi'
import { useRole } from '../../context/RoleContext'

function ExperienceTimeline({ showAll = false }) {
  const { experiences, roleData, loading } = useRole()
  const [expanded, setExpanded] = useState(showAll)

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Present'
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  const totalExperience = roleData?.experience_display || '3+ Years'

  // Parse description into bullet points
  const parseDescription = (desc) => {
    if (!desc) return []
    return desc
      .split('\n')
      .map(line => line.replace(/^[•\-\*]\s*/, '').trim())
      .filter(line => line.length > 0)
  }

  if (loading) {
    return (
      <section className="py-16 sm:py-20 relative">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="spinner mx-auto" />
        </div>
      </section>
    )
  }

  if (!experiences || experiences.length === 0) return null

  const latestExp = experiences[0]
  const olderExperiences = experiences.slice(1)
  const hasMore = olderExperiences.length > 0

  // Experience Card Component
  const ExperienceCard = ({ exp, isLatest = false }) => {
    const bullets = parseDescription(exp.description)
    
    return (
      <div className={`relative pl-6 sm:pl-8 ${isLatest ? 'pb-4 sm:pb-6' : 'pb-4 sm:pb-6'}`}>
        {/* Timeline dot */}
        <div className={`absolute left-0 top-1.5 sm:top-2 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 ${
          isLatest ? 'bg-primary-500 border-primary-500' : 'bg-dark-800 border-dark-600'
        }`}>
          {exp.is_current && (
            <span className="absolute -inset-1 rounded-full bg-primary-500/30 animate-pulse" />
          )}
        </div>
        
        {/* Content */}
        <div>
          {/* Header row */}
          <div className="flex flex-col gap-1 mb-1">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <h3 className="text-base sm:text-lg font-semibold text-white">{exp.role}</h3>
              <span className="text-xs sm:text-sm text-dark-400 sm:text-right whitespace-nowrap">
                {formatDate(exp.start_date)} — {formatDate(exp.end_date)}
              </span>
            </div>
          </div>
          
          {/* Company & Location */}
          <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1 mb-3 sm:mb-4">
            <span className="text-primary-400 font-medium text-sm sm:text-base">{exp.company}</span>
            {exp.location && (
              <span className="flex items-center gap-1 text-xs sm:text-sm text-dark-500">
                <FiMapPin size={10} className="sm:w-3 sm:h-3" />
                {exp.location}
              </span>
            )}
            {exp.is_current && (
              <span className="px-2 py-0.5 text-[10px] sm:text-xs font-medium bg-green-500/10 text-green-400 rounded">
                Current
              </span>
            )}
          </div>
          
          {/* Description as bullet points */}
          {bullets.length > 0 && (
            <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
              {bullets.map((bullet, i) => (
                <li key={i} className="flex gap-2 sm:gap-3 text-xs sm:text-sm text-dark-300">
                  <span className="text-primary-500 mt-0.5 sm:mt-1">•</span>
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          )}
          
          {/* Tech tags */}
          {exp.technologies_list?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {exp.technologies_list.map((tech, i) => (
                <span 
                  key={i} 
                  className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs bg-dark-800 text-dark-400 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <section className="py-16 sm:py-20 md:py-28 relative z-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12"
        >
          <span className="text-primary-400 text-xs sm:text-sm font-medium mb-1 sm:mb-2 block">Experience</span>
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">Work History</h2>
            <span className="text-dark-500 text-xs sm:text-sm">{totalExperience}</span>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[4px] sm:left-[5px] top-2 bottom-0 w-px bg-dark-800" />

          {/* Latest Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <ExperienceCard exp={latestExp} isLatest={true} />
          </motion.div>

          {/* Expandable older experiences */}
          <AnimatePresence>
            {(expanded || showAll) && olderExperiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <ExperienceCard exp={exp} />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Show More button */}
          {!showAll && hasMore && (
            <motion.div 
              className="relative pl-6 sm:pl-8 pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-dark-400 hover:text-primary-400 transition-colors group"
              >
                <motion.span
                  animate={{ rotate: expanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiChevronDown size={14} className="sm:w-4 sm:h-4" />
                </motion.span>
                <span>
                  {expanded ? 'Show less' : `Show ${olderExperiences.length} more`}
                </span>
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ExperienceTimeline
