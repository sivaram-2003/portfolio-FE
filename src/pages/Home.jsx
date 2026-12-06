import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiDownload } from 'react-icons/fi'
import HeroSection from '../components/sections/HeroSection'
import SkillsMarquee from '../components/sections/SkillsMarquee'
import FeaturedProjects from '../components/sections/FeaturedProjects'
import ExperienceTimeline from '../components/sections/ExperienceTimeline'
import AnimatedBackground from '../components/ui/AnimatedBackground'
import { useRole } from '../context/RoleContext'
import useFetch from '../hooks/useFetch'
import { profileService } from '../services/api'

function Home() {
  const { roleSlug } = useParams()
  const { switchRole, activeRole, roleData } = useRole()
  const { data: profile } = useFetch(() => profileService.get())

  // Handle URL-based role switching (admin/internal use)
  useEffect(() => {
    if (roleSlug && activeRole && roleSlug !== activeRole.slug) {
      switchRole(roleSlug)
    }
  }, [roleSlug, activeRole, switchRole])

  // Get resume from role data or profile
  const resumeUrl = roleData?.resume || profile?.resume

  return (
    <div className="relative">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Hero */}
      <HeroSection profile={profile} />

      {/* Skills */}
      <SkillsMarquee />

      {/* Experience Timeline */}
      <ExperienceTimeline />

      {/* Featured Projects */}
      <section id="work">
        <FeaturedProjects />
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Let's Build Something <span className="gradient-text">Amazing</span>
            </h2>
            <p className="text-dark-400 text-lg mb-10 max-w-2xl mx-auto">
              Have a project in mind? I'd love to hear about it. Let's discuss how I can help bring your ideas to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full font-semibold flex items-center justify-center gap-2"
                >
                  Get in Touch <FiArrowRight />
                </motion.button>
              </Link>
              {resumeUrl && (
                <motion.a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border border-dark-600 text-white rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-dark-800/50"
                >
                  <FiDownload /> Download Resume
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
