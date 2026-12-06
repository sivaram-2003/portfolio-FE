import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

function HeroSection({ profile }) {
  const containerRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })

  // Name moves up toward header and scales down
  // After scrollYProgress 0.25, the name should be at header level - then we fade it
  const nameY = useTransform(scrollYProgress, [0, 0.25], [0, -280])
  const nameScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.22])
  // Name fades out ONLY at the very end when header name takes over
  const nameOpacity = useTransform(scrollYProgress, [0.22, 0.28], [1, 0])
  
  // Content fades as we scroll
  const contentOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0])

  // Calculate experience
  const startDate = new Date('2023-12-01')
  const now = new Date()
  const totalMonths = Math.floor((now - startDate) / (30.44 * 24 * 60 * 60 * 1000))
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const expText = years >= 1 ? `${years}+ Years` : `${months} Months`

  const socialLinks = [
    { icon: FiGithub, href: profile?.github_url || 'https://github.com/sivaram' },
    { icon: FiLinkedin, href: profile?.linkedin_url || 'https://linkedin.com/in/battala-sivaram-53a78923a' },
    { icon: FiMail, href: `mailto:${profile?.email || 'battalasiva2003@gmail.com'}` },
  ]

  return (
    <section ref={containerRef} className="h-[120vh] relative">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        
        {/* Name - Scrolls up to header, shrinks, then fades when header takes over */}
        <motion.div 
          className="absolute z-20 text-center pointer-events-none"
          style={{ 
            y: nameY,
            scale: nameScale,
            opacity: nameOpacity
          }}
        >
          <motion.h1 
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-black text-white whitespace-nowrap"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            SIVARAM
          </motion.h1>
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-dark-400 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Mobile App Developer
          </motion.p>
        </motion.div>

        {/* Rest of content */}
        <motion.div 
          className="absolute bottom-32 sm:bottom-40 text-center px-4 z-10"
          style={{ opacity: contentOpacity }}
        >
          {/* Tags */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium">
              {expText} Experience
            </span>
            <span className="px-4 py-2 rounded-full bg-dark-800/50 border border-dark-700 text-dark-300 text-sm">
              Flutter
            </span>
            <span className="px-4 py-2 rounded-full bg-dark-800/50 border border-dark-700 text-dark-300 text-sm">
              React Native
            </span>
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 justify-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <motion.a
              href="#work"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-7 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full font-semibold text-sm"
            >
              View My Work
            </motion.a>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-7 py-3 border border-dark-600 text-white rounded-full font-semibold text-sm hover:bg-dark-800/50"
            >
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social */}
          <motion.div
            className="flex justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {socialLinks.map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="p-3 rounded-full border border-dark-700 text-dark-400 hover:text-white hover:border-dark-500 transition-colors"
              >
                <s.icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
