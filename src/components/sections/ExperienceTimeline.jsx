import { motion } from 'framer-motion'
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi'

// Experience data
const experiences = [
  {
    id: 1,
    company: 'Absolin Software Solutions LLP',
    role: 'Mobile Application Developer',
    location: 'Visakhapatnam, India',
    startDate: '2025-06-01',
    endDate: null,
    isCurrent: true,
    description: 'Leading mobile development team, building scalable React Native apps with clean architecture.',
    technologies: ['React Native', 'Redux', 'REST APIs', 'Team Lead'],
  },
  {
    id: 2,
    company: 'Juvarya Technologies Pvt Ltd',
    role: 'Mobile Application Developer',
    location: 'Visakhapatnam, India',
    startDate: '2023-12-01',
    endDate: '2025-06-01',
    isCurrent: false,
    description: 'Built scalable mobile apps using React Native & Flutter with state management solutions.',
    technologies: ['React Native', 'Flutter', 'Bloc', 'GetX', 'Riverpod'],
  },
]

function ExperienceTimeline() {
  // Calculate total experience
  const calculateTotalExperience = () => {
    const startDate = new Date('2023-12-01')
    const now = new Date()
    const diffMs = now - startDate
    const years = Math.floor(diffMs / (365.25 * 24 * 60 * 60 * 1000))
    const months = Math.floor((diffMs % (365.25 * 24 * 60 * 60 * 1000)) / (30.44 * 24 * 60 * 60 * 1000))
    
    if (years >= 1) {
      return `${years} Year${years > 1 ? 's' : ''} ${months > 0 ? `${months} Month${months > 1 ? 's' : ''}` : ''}`
    }
    return `${months} Month${months > 1 ? 's' : ''}`
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Present'
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  const calculateDuration = (start, end) => {
    const startDate = new Date(start)
    const endDate = end ? new Date(end) : new Date()
    const months = Math.round((endDate - startDate) / (30.44 * 24 * 60 * 60 * 1000))
    const years = Math.floor(months / 12)
    const remainingMonths = months % 12
    
    if (years > 0 && remainingMonths > 0) return `${years}y ${remainingMonths}m`
    if (years > 0) return `${years} year${years > 1 ? 's' : ''}`
    return `${remainingMonths} month${remainingMonths > 1 ? 's' : ''}`
  }

  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-500/10 border border-primary-500/20">
            <FiBriefcase className="text-primary-400" size={18} />
            <span className="text-primary-400 font-semibold">{calculateTotalExperience()}</span>
            <span className="text-dark-400">Total Experience</span>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-primary-500/50 to-transparent -translate-x-1/2 hidden md:block" />
          
          {/* Mobile Line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-primary-500/50 to-transparent md:hidden" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className={`relative flex flex-col md:flex-row items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary-500 border-4 border-dark-950 -translate-x-1/2 z-10">
                  {exp.isCurrent && (
                    <span className="absolute inset-0 rounded-full bg-primary-500 animate-ping opacity-50" />
                  )}
                </div>

                {/* Content Card */}
                <div className={`flex-1 ml-10 md:ml-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                  <div className={`p-6 rounded-2xl bg-dark-900/50 border border-dark-800 hover:border-primary-500/30 transition-colors ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  }`}>
                    {/* Header */}
                    <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                      <h3 className="text-xl font-display font-bold text-white mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-primary-400 font-medium mb-2">{exp.company}</p>
                      
                      {/* Meta */}
                      <div className={`flex flex-wrap gap-3 text-sm text-dark-400 mb-4 ${
                        index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                      }`}>
                        <span className="flex items-center gap-1">
                          <FiCalendar size={14} />
                          {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                        </span>
                        <span className="text-primary-500 font-medium">
                          {calculateDuration(exp.startDate, exp.endDate)}
                        </span>
                      </div>
                      
                      <div className={`flex items-center gap-1 text-sm text-dark-400 mb-4 ${
                        index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                      }`}>
                        <FiMapPin size={14} />
                        {exp.location}
                      </div>
                    </div>

                    {/* Description */}
                    <p className={`text-dark-300 text-sm mb-4 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      {exp.description}
                    </p>

                    {/* Technologies */}
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs bg-dark-800 text-dark-300 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Current Badge */}
                    {exp.isCurrent && (
                      <div className={`mt-4 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                          Currently Working
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Empty space for other side */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceTimeline
