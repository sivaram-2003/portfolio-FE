import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiMapPin, FiPhone, FiSend, FiCheck, FiGithub, FiLinkedin } from 'react-icons/fi'
import Loading from '../components/ui/Loading'
import useFetch from '../hooks/useFetch'
import { profileService, contactService } from '../services/api'

function Contact() {
  const { data: profile, loading: profileLoading } = useFetch(() => profileService.get())
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      await contactService.send(formData)
      setStatus({
        type: 'success',
        message: 'Message sent successfully! I\'ll get back to you soon.',
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.response?.data?.detail || 'Failed to send message. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const socialLinks = [
    { icon: FiGithub, href: profile?.github_url || 'https://github.com/sivaram', label: 'GitHub' },
    { icon: FiLinkedin, href: profile?.linkedin_url || 'https://linkedin.com/in/battala-sivaram-53a78923a', label: 'LinkedIn' },
    { icon: FiMail, href: `mailto:${profile?.email || 'battalasiva2003@gmail.com'}`, label: 'Email' },
  ]

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading message="Loading..." />
      </div>
    )
  }

  return (
    <div className="pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="text-primary-400 text-xs sm:text-sm font-medium mb-2 sm:mb-3 block">Get in Touch</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 sm:mb-6">
            Let's Work <span className="text-primary-400">Together</span>
          </h1>
          <p className="text-dark-400 max-w-lg mx-auto text-sm sm:text-base md:text-lg px-4">
            Have a project in mind? I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12">
          
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-dark-900/50 border border-dark-800">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-5 sm:mb-6">
                Contact Info
              </h2>
              
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-primary-500/10 text-primary-400 flex-shrink-0">
                    <FiMail size={18} className="sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-dark-500 text-xs sm:text-sm mb-0.5">Email</p>
                    <a
                      href={`mailto:${profile?.email}`}
                      className="text-white hover:text-primary-400 transition-colors text-sm sm:text-base break-all"
                    >
                      {profile?.email || 'battalasiva2003@gmail.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-primary-500/10 text-primary-400 flex-shrink-0">
                    <FiPhone size={18} className="sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-dark-500 text-xs sm:text-sm mb-0.5">Phone</p>
                    <a
                      href={`tel:${profile?.phone}`}
                      className="text-white hover:text-primary-400 transition-colors text-sm sm:text-base"
                    >
                      +91 {profile?.phone || '9491839431'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-primary-500/10 text-primary-400 flex-shrink-0">
                    <FiMapPin size={18} className="sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-dark-500 text-xs sm:text-sm mb-0.5">Location</p>
                    <p className="text-white text-sm sm:text-base">
                      {profile?.location || 'Srikakulam, AP, India'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-dark-800">
                <p className="text-dark-500 text-xs sm:text-sm mb-3">Connect with me</p>
                <div className="flex gap-2 sm:gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-dark-800 text-dark-400 hover:text-primary-400 hover:bg-dark-700 transition-all"
                      aria-label={social.label}
                    >
                      <social.icon size={18} className="sm:w-5 sm:h-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="mt-5 sm:mt-6 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-green-500/10 border border-green-500/20">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                  <div>
                    <p className="text-green-400 font-medium text-sm sm:text-base">Available for work</p>
                    <p className="text-dark-500 text-xs sm:text-sm">Immediate - 30 days notice</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-dark-900/50 border border-dark-800">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-5 sm:mb-6">
                Send a Message
              </h2>

              {status.message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 sm:p-4 rounded-lg sm:rounded-xl mb-5 sm:mb-6 flex items-center gap-2 sm:gap-3 text-sm ${
                    status.type === 'success'
                      ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                      : 'bg-red-500/10 border border-red-500/20 text-red-400'
                  }`}
                >
                  {status.type === 'success' && <FiCheck size={18} />}
                  {status.message}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="name" className="block text-dark-400 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-dark-800 border border-dark-700 rounded-lg sm:rounded-xl text-white placeholder-dark-500 text-sm sm:text-base focus:outline-none focus:border-primary-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-dark-400 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-dark-800 border border-dark-700 rounded-lg sm:rounded-xl text-white placeholder-dark-500 text-sm sm:text-base focus:outline-none focus:border-primary-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-dark-400 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Project Inquiry"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-dark-800 border border-dark-700 rounded-lg sm:rounded-xl text-white placeholder-dark-500 text-sm sm:text-base focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-dark-400 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="Tell me about your project..."
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-dark-800 border border-dark-700 rounded-lg sm:rounded-xl text-white placeholder-dark-500 text-sm sm:text-base focus:outline-none focus:border-primary-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 sm:py-3.5 bg-primary-500 hover:bg-primary-600 rounded-lg sm:rounded-xl font-semibold text-white text-sm sm:text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={16} /> Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Contact
