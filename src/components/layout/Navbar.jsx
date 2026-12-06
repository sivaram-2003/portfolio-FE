import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [nameVisible, setNameVisible] = useState(false)
  const hasScrolledOnce = useRef(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      // Threshold: ~25% of viewport height (synced with hero animation)
      const threshold = window.innerHeight * 0.25
      
      if (window.scrollY > threshold) {
        // Once we cross the threshold, name becomes visible and STAYS visible forever
        if (!hasScrolledOnce.current) {
          hasScrolledOnce.current = true
        }
        setNameVisible(true)
      } else {
        // Only hide if user has never scrolled past threshold yet
        // Once they have, name stays visible even when scrolling back up
        if (!hasScrolledOnce.current) {
          setNameVisible(false)
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial state
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Reset the scroll tracking when navigating away from home
  useEffect(() => {
    if (!isHome) {
      hasScrolledOnce.current = true // On other pages, always show name
      setNameVisible(true)
    } else {
      // When returning to home, reset tracking
      hasScrolledOnce.current = false
      setNameVisible(window.scrollY > window.innerHeight * 0.25)
    }
    setIsOpen(false)
  }, [location, isHome])

  const isActive = (path) => location.pathname === path
  
  // On other pages, always show name. On home, show based on scroll state
  const shouldShowName = !isHome || nameVisible

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        shouldShowName ? 'bg-dark-950/95 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Name in Header - Appears and STAYS PERMANENTLY */}
          <Link to="/" className="flex-shrink-0 min-w-[120px]">
            <motion.div
              initial={false}
              animate={{ 
                opacity: shouldShowName ? 1 : 0,
                y: shouldShowName ? 0 : -10,
              }}
              transition={{ duration: 0.3 }}
              className="flex flex-col leading-tight"
            >
              <span className="text-base md:text-lg font-display font-bold text-white tracking-wide">
                SIVARAM
              </span>
              <span className="text-[10px] md:text-xs text-dark-400">
                Mobile Developer
              </span>
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-4 py-2"
                >
                  <span className={`text-sm font-medium transition-colors ${
                    isActive(link.path) ? 'text-white' : 'text-dark-400 hover:text-white'
                  }`}>
                    {link.name}
                  </span>
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-dark-800/60 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.div>
              </Link>
            ))}
            
            <motion.a
              href="mailto:battalasiva2003@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-4 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 rounded-full text-sm font-medium text-white"
            >
              Hire Me
            </motion.a>
          </div>

          {/* Mobile Menu */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-dark-300 hover:text-white"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-900/98 backdrop-blur-xl border-t border-dark-800/50"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={`block py-3 px-4 rounded-xl font-medium ${
                      isActive(link.path)
                        ? 'bg-primary-500/10 text-primary-400'
                        : 'text-dark-300 hover:bg-dark-800/50'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href="mailto:battalasiva2003@gmail.com"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="block mt-2 py-3 px-4 bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl font-medium text-white text-center"
              >
                Hire Me
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
