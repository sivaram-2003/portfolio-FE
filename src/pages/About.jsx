import { motion } from 'framer-motion'
import { FiDownload, FiMapPin, FiMail, FiPhone, FiBriefcase, FiAward } from 'react-icons/fi'
import { useRole } from '../context/RoleContext'
import Loading from '../components/ui/Loading'
import ExperienceTimeline from '../components/sections/ExperienceTimeline'
import useFetch from '../hooks/useFetch'
import { profileService, experienceService } from '../services/api'

function About() {
  const { roleData, skills, activeRole, loading: roleLoading } = useRole()
  const { data: profile, loading: profileLoading } = useFetch(() => profileService.get())
  const { data: timeline } = useFetch(() => experienceService.getTimeline())

  if (profileLoading || roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading message="Loading profile..." />
      </div>
    )
  }

  const bio = roleData?.bio_override || profile?.bio
  const resumeUrl = roleData?.resume || profile?.resume

  return (
    <div className="pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span className="text-primary-400 text-xs sm:text-sm font-medium mb-2 sm:mb-3 block">About Me</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white">
            Turning Ideas Into <span className="text-primary-400">Reality</span>
          </h1>
        </motion.div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 mb-16 sm:mb-20 md:mb-24">
          
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1 flex justify-center"
          >
            <div className="relative">
              {profile?.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.full_name}
                  className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-2xl sm:rounded-3xl object-cover shadow-2xl shadow-primary-500/10"
                />
              ) : (
                <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center text-5xl sm:text-6xl md:text-7xl font-display font-bold text-white shadow-2xl shadow-primary-500/10">
                  {profile?.full_name?.charAt(0) || 'S'}
                </div>
              )}
              <div className="absolute -inset-2 sm:-inset-3 rounded-2xl sm:rounded-3xl border border-primary-500/20 -z-10" />
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 text-center lg:text-left"
          >
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-1 sm:mb-2">
              {profile?.full_name || 'Battala Sivaram'}
            </h2>
            <p className="text-primary-400 font-medium text-base sm:text-lg mb-3 sm:mb-4">
              {activeRole?.title || profile?.title || 'Mobile Application Developer'}
            </p>
            
            {roleData?.experience_display && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs sm:text-sm mb-4 sm:mb-6">
                <FiBriefcase size={12} className="sm:w-3.5 sm:h-3.5" />
                {roleData.experience_display} Experience
              </div>
            )}
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-4 sm:mb-6 text-sm">
              {profile?.location && (
                <span className="flex items-center gap-1.5 text-dark-400">
                  <FiMapPin className="text-primary-500" size={14} /> {profile.location}
                </span>
              )}
              {profile?.email && (
                <span className="flex items-center gap-1.5 text-dark-400">
                  <FiMail className="text-primary-500" size={14} /> 
                  <span className="hidden sm:inline">{profile.email}</span>
                  <span className="sm:hidden">Email</span>
                </span>
              )}
              {profile?.phone && (
                <span className="flex items-center gap-1.5 text-dark-400">
                  <FiPhone className="text-primary-500" size={14} /> {profile.phone}
                </span>
              )}
            </div>

            <p className="text-dark-300 text-sm sm:text-base leading-relaxed whitespace-pre-line mb-6 sm:mb-8">
              {bio || 'Loading bio...'}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-primary-500 hover:bg-primary-600 rounded-full font-medium text-white text-sm sm:text-base transition-colors"
                >
                  <FiDownload size={16} /> Download Resume
                </a>
              )}
              <a
                href={`mailto:${profile?.email}`}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-dark-800 hover:bg-dark-700 border border-dark-700 rounded-full font-medium text-white text-sm sm:text-base transition-colors"
              >
                <FiMail size={16} /> Contact Me
              </a>
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 sm:mb-20 md:mb-24"
        >
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <span className="text-primary-400 text-xs sm:text-sm font-medium mb-2 block">My Expertise</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white">
              Skills & Technologies
            </h2>
          </div>

          {skills?.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  viewport={{ once: true }}
                  className="p-3 sm:p-4 rounded-xl bg-dark-900/50 border border-dark-800 hover:border-primary-500/30 transition-colors text-center"
                >
                  <span className="text-white font-medium text-xs sm:text-sm block mb-2">{skill.name}</span>
                  
                  <div className="flex justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <span
                        key={level}
                        className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ${
                          level <= skill.effective_proficiency 
                            ? 'bg-primary-500' 
                            : 'bg-dark-700'
                        }`}
                      />
                    ))}
                  </div>
                  
                  {skill.is_primary && (
                    <span className="inline-block mt-2 px-1.5 sm:px-2 py-0.5 rounded bg-primary-500/10 text-primary-400 text-[9px] sm:text-[10px] font-medium">
                      Primary
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-center text-dark-400">Loading skills...</p>
          )}
        </motion.div>

        {/* Experience Section */}
        <ExperienceTimeline showAll={true} />

        {/* Education Section */}
        {timeline?.education?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 sm:mt-20"
          >
            <div className="text-center mb-8 sm:mb-10 md:mb-12">
              <span className="text-primary-400 text-xs sm:text-sm font-medium mb-2 block">Academic Background</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white">
                Education
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {timeline.education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-dark-900/50 border border-dark-800 hover:border-primary-500/30 transition-colors"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary-500/20 flex items-center justify-center mb-3 sm:mb-4">
                    <FiAward className="text-primary-400" size={20} />
                  </div>
                  <h3 className="text-base sm:text-lg font-display font-semibold text-white mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-primary-400 font-medium text-sm mb-1 sm:mb-2">{edu.institution}</p>
                  <p className="text-dark-400 text-xs sm:text-sm mb-1 sm:mb-2">{edu.field_of_study}</p>
                  <p className="text-dark-500 text-xs sm:text-sm">
                    {edu.start_date} - {edu.end_date || 'Present'}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default About
