import { motion } from 'framer-motion'
import { FiDownload, FiMapPin, FiMail, FiPhone, FiBriefcase, FiAward } from 'react-icons/fi'
import Loading from '../components/ui/Loading'
import useFetch from '../hooks/useFetch'
import { profileService, skillService, experienceService } from '../services/api'

function About() {
  const { data: profile, loading: profileLoading } = useFetch(() => profileService.get())
  const { data: skills, loading: skillsLoading } = useFetch(() => skillService.getAll())
  const { data: timeline, loading: timelineLoading } = useFetch(() => experienceService.getTimeline())

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading message="Loading profile..." />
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
          className="text-center mb-20"
        >
          <span className="text-primary-500 font-medium mb-4 block">About Me</span>
          <h1 className="text-responsive-lg font-display font-bold text-white mb-6">
            Turning Ideas Into <span className="gradient-text">Reality</span>
          </h1>
        </motion.div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1 flex justify-center"
          >
            <div className="relative">
              {profile?.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.full_name}
                  className="w-72 h-72 rounded-3xl object-cover shadow-2xl shadow-primary-500/20"
                />
              ) : (
                <div className="w-72 h-72 rounded-3xl bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center text-7xl font-display font-bold text-white shadow-2xl shadow-primary-500/20">
                  {profile?.full_name?.charAt(0) || 'B'}
                </div>
              )}
              {/* Decorative ring */}
              <div className="absolute -inset-3 rounded-3xl border border-primary-500/20 -z-10" />
              <div className="absolute -inset-6 rounded-3xl border border-primary-500/10 -z-10" />
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <h2 className="text-3xl font-display font-bold text-white mb-2">
              {profile?.full_name || 'Battala Sivaram'}
            </h2>
            <p className="text-primary-400 font-medium text-lg mb-6">
              {profile?.title || 'Mobile Application Developer'}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-6">
              {profile?.location && (
                <span className="flex items-center gap-2 text-dark-400">
                  <FiMapPin className="text-primary-500" /> {profile.location}
                </span>
              )}
              {profile?.email && (
                <span className="flex items-center gap-2 text-dark-400">
                  <FiMail className="text-primary-500" /> {profile.email}
                </span>
              )}
              {profile?.phone && (
                <span className="flex items-center gap-2 text-dark-400">
                  <FiPhone className="text-primary-500" /> {profile.phone}
                </span>
              )}
            </div>

            <p className="text-dark-300 leading-relaxed whitespace-pre-line mb-8">
              {profile?.bio || 'Loading bio...'}
            </p>

            <div className="flex flex-wrap gap-4">
              {profile?.resume && (
                <motion.a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-full font-medium text-white shadow-lg shadow-primary-500/25"
                >
                  <FiDownload /> Download Resume
                </motion.a>
              )}
              <motion.a
                href={`mailto:${profile?.email}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 glass-light rounded-full font-medium text-white hover:bg-white/10"
              >
                <FiMail /> Contact Me
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <span className="text-primary-500 font-medium mb-4 block">My Expertise</span>
            <h2 className="text-responsive-md font-display font-bold text-white">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
          </div>

          {skillsLoading ? (
            <Loading message="Loading skills..." />
          ) : skills?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-2xl bg-dark-900/50 border border-dark-800 hover:border-primary-500/30 transition-colors"
                >
                  <h3 className="text-lg font-display font-semibold text-white mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-500" />
                    {category.name}
                  </h3>
                  <div className="space-y-3">
                    {category.skills.map((skill) => (
                      <SkillBar key={skill.id} skill={skill} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-center text-dark-400">No skills added yet.</p>
          )}
        </motion.div>

        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <span className="text-primary-500 font-medium mb-4 block">Career Path</span>
            <h2 className="text-responsive-md font-display font-bold text-white">
              Work <span className="gradient-text">Experience</span>
            </h2>
          </div>

          {timelineLoading ? (
            <Loading message="Loading experience..." />
          ) : timeline?.experiences?.length > 0 ? (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-primary-500/50 to-transparent hidden md:block" />
              
              <div className="space-y-8">
                {timeline.experiences.map((exp, index) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative pl-0 md:pl-20"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-6 top-6 w-4 h-4 rounded-full bg-primary-500 border-4 border-dark-950 hidden md:block" />
                    
                    <div className="p-6 rounded-2xl bg-dark-900/50 border border-dark-800 hover:border-primary-500/30 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-display font-semibold text-white">
                            {exp.role}
                          </h3>
                          <p className="text-primary-400 font-medium">{exp.company}</p>
                        </div>
                        <span className="text-dark-400 text-sm mt-2 md:mt-0 flex items-center gap-2">
                          <FiBriefcase className="text-primary-500" />
                          {exp.start_date} - {exp.is_current ? 'Present' : exp.end_date}
                        </span>
                      </div>
                      {exp.location && (
                        <p className="text-dark-400 text-sm mb-3 flex items-center gap-2">
                          <FiMapPin className="text-primary-500" /> {exp.location}
                        </p>
                      )}
                      <p className="text-dark-300 whitespace-pre-line mb-4">{exp.description}</p>
                      {exp.technologies_list?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies_list.map((tech, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 text-xs bg-dark-800 text-dark-300 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-center text-dark-400">No work experience added yet.</p>
          )}
        </motion.div>

        {/* Education Section */}
        {timeline?.education?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <span className="text-primary-500 font-medium mb-4 block">Academic Background</span>
              <h2 className="text-responsive-md font-display font-bold text-white">
                <span className="gradient-text">Education</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {timeline.education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-2xl bg-dark-900/50 border border-dark-800 hover:border-primary-500/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center mb-4">
                    <FiAward className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-white mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-primary-400 font-medium mb-2">{edu.institution}</p>
                  <p className="text-dark-400 text-sm mb-2">{edu.field_of_study}</p>
                  <p className="text-dark-500 text-sm">
                    {edu.start_date} - {edu.end_date || 'Present'}
                  </p>
                  {edu.description && (
                    <p className="text-accent-400 font-medium mt-3">{edu.description}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

function SkillBar({ skill }) {
  const proficiencyWidth = (skill.proficiency / 5) * 100

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-dark-300 text-sm font-medium">{skill.name}</span>
        <span className="text-dark-500 text-xs">{skill.proficiency_label}</span>
      </div>
      <div className="h-1.5 bg-dark-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiencyWidth}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
        />
      </div>
    </div>
  )
}

export default About
