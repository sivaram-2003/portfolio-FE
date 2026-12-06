import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
import { useRole } from '../../context/RoleContext'

function HeroSection({ profile }) {
  const { activeRole, themeColor } = useRole()
  
  const socialLinks = [
    { icon: FiGithub, href: profile?.github_url || 'https://github.com/sivaram', label: 'GitHub' },
    { icon: FiLinkedin, href: profile?.linkedin_url || 'https://linkedin.com/in/battala-sivaram-53a78923a', label: 'LinkedIn' },
    { icon: FiMail, href: `mailto:${profile?.email || 'battalasiva2003@gmail.com'}`, label: 'Email' },
  ]

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  // Text animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
    }
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: i * 0.05,
        ease: [0.25, 0.1, 0.25, 1]
      }
    })
  }

  const name = "SIVARAM"
  const title = activeRole?.title || "Mobile App Developer"

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      
      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 sm:space-y-8"
        >
          {/* Greeting */}
          <motion.p 
            variants={itemVariants}
            className="text-dark-400 text-sm sm:text-base font-medium tracking-widest uppercase"
          >
            Hello, I'm
          </motion.p>

          {/* Animated Name */}
          <motion.h1 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-black tracking-tight"
          >
            {name.split('').map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block"
                style={{
                  color: i === 0 ? themeColor : 'white',
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          {/* Title with typing effect style */}
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-3">
            <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-primary-500/50" />
            <h2 className="text-lg sm:text-xl md:text-2xl text-dark-300 font-medium">
              {title}
            </h2>
            <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-primary-500/50" />
          </motion.div>

          {/* Bio/Tagline */}
          <motion.p 
            variants={itemVariants}
            className="text-dark-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Crafting seamless cross-platform mobile experiences with 
            <span className="text-primary-400"> Flutter</span> & 
            <span className="text-primary-400"> React Native</span>. 
            Passionate about clean architecture and pixel-perfect UIs.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <motion.a
              href="#work"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 rounded-full font-semibold text-white transition-all"
              style={{ 
                background: `linear-gradient(135deg, ${themeColor}, ${themeColor}dd)`,
                boxShadow: `0 10px 30px ${themeColor}30`
              }}
            >
              View My Work
            </motion.a>
            <motion.a
              href="mailto:battalasiva2003@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 rounded-full font-semibold text-white border border-dark-700 hover:border-dark-500 hover:bg-dark-800/50 transition-all"
            >
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center justify-center gap-4 pt-6"
          >
            {socialLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-full border border-dark-700 text-dark-400 hover:text-white hover:border-primary-500/50 hover:bg-primary-500/10 transition-all"
              >
                <link.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToContent}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-dark-500 hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiArrowDown className="w-6 h-6" />
        </motion.div>
      </motion.button>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-primary-500/40 animate-pulse" />
      <div className="absolute top-1/3 right-20 w-3 h-3 rounded-full bg-indigo-500/30 animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-1/4 left-1/4 w-2 h-2 rounded-full bg-primary-400/30 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-violet-500/40 animate-pulse" style={{ animationDelay: '1.5s' }} />
    </section>
  )
}

export default HeroSection
