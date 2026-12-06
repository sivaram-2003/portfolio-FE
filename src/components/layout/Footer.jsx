import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { useRole } from '../../context/RoleContext'

function Footer() {
  const { themeColor, activeRole } = useRole()
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/sivaram', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://linkedin.com/in/battala-sivaram-53a78923a', label: 'LinkedIn' },
    { icon: FiMail, href: 'mailto:battalasiva2003@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="relative mt-20 border-t border-dark-800">
      {/* Gradient line at top */}
      <div 
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(to right, transparent, ${themeColor}50, transparent)` }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <motion.h3 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-2xl font-display font-bold mb-4"
              style={{ color: themeColor }}
            >
              Battala Sivaram
            </motion.h3>
            <p className="text-dark-400 mb-6 max-w-xs">
              {activeRole?.tagline || 'Building exceptional mobile experiences with Flutter & React Native.'}
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-xl bg-dark-800/50 text-dark-400 transition-colors"
                  style={{ '--hover-color': themeColor }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Projects', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`/${link.toLowerCase() === 'home' ? '' : link.toLowerCase()}`}
                    className="text-dark-400 hover:transition-colors"
                    style={{ '--hover-color': themeColor }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center text-dark-400">
                <FiMail className="mr-3" style={{ color: themeColor }} size={16} />
                <a href="mailto:battalasiva2003@gmail.com" className="hover:text-white transition-colors">
                  battalasiva2003@gmail.com
                </a>
              </li>
              <li className="flex items-center text-dark-400">
                <FiPhone className="mr-3" style={{ color: themeColor }} size={16} />
                <a href="tel:+919491839431" className="hover:text-white transition-colors">
                  +91 9491839431
                </a>
              </li>
              <li className="flex items-start text-dark-400">
                <FiMapPin className="mr-3 mt-1 flex-shrink-0" style={{ color: themeColor }} size={16} />
                <span>Srikakulam, Andhra Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-dark-800/50 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-dark-500 text-sm">
            © {currentYear} Battala Sivaram. All rights reserved.
          </p>
          <p className="text-dark-500 text-sm mt-2 sm:mt-0">
            Built with <span style={{ color: themeColor }}>♥</span> using React & Django
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
