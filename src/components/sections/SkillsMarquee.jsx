import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRole } from '../../context/RoleContext'

// Skill icon mapping (CDN urls for devicons)
const skillIcons = {
  'Flutter': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
  'React Native': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'Dart': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg',
  'Firebase Authentication': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  'Firebase Cloud Messaging (FCM)': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  'Cloud Firestore': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  'Firebase Storage': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'HTML': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  'CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  'Git & GitHub': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'Android Studio': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg',
  'Xcode': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xcode/xcode-original.svg',
  'Redux Toolkit': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',
  'GraphQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg',
  'SQLite': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg',
}

// Fallback icon generator
const getSkillIcon = (skillName) => {
  if (skillIcons[skillName]) return skillIcons[skillName]
  
  // Try to match partial names
  const lowerName = skillName.toLowerCase()
  if (lowerName.includes('firebase')) return skillIcons['Firebase Authentication']
  if (lowerName.includes('react')) return skillIcons['React Native']
  if (lowerName.includes('redux')) return skillIcons['Redux Toolkit']
  
  return null
}

function SkillsMarquee() {
  const { skills, themeColor, loading } = useRole()
  const [spacing, setSpacing] = useState(140)
  const [cardSize, setCardSize] = useState({ w: 160, h: 220 })

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth
      if (w < 480) {
        setSpacing(48)
        setCardSize({ w: 80, h: 110 })
      } else if (w < 640) {
        setSpacing(60)
        setCardSize({ w: 100, h: 140 })
      } else if (w < 768) {
        setSpacing(80)
        setCardSize({ w: 120, h: 160 })
      } else if (w < 1024) {
        setSpacing(110)
        setCardSize({ w: 140, h: 190 })
      } else {
        setSpacing(150)
        setCardSize({ w: 160, h: 220 })
      }
    }
    
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // Get primary skills first, then fill with other high-proficiency skills
  const displaySkills = (() => {
    if (!skills || skills.length === 0) return []
    
    const primary = skills.filter(s => s.is_primary)
    const others = skills.filter(s => !s.is_primary).sort((a, b) => b.effective_proficiency - a.effective_proficiency)
    
    // Take up to 6 skills for the fan display
    const combined = [...primary, ...others].slice(0, 6)
    return combined
  })()

  const total = displaySkills.length
  const middle = (total - 1) / 2

  if (loading || displaySkills.length === 0) {
    return (
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="text-center">
          <div className="spinner mx-auto" />
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-12 md:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
          Tech <span style={{ color: themeColor }}>Stack</span>
        </h2>
        <p className="text-dark-400 mt-3 text-sm md:text-base">
          Core technologies for this role
        </p>
      </motion.div>

      {/* 3D Card Fan */}
      <div 
        className="relative h-[200px] sm:h-[260px] md:h-[320px] lg:h-[380px] flex items-center justify-center"
        style={{ 
          perspective: '1200px',
          perspectiveOrigin: '50% 50%'
        }}
      >
        <div 
          className="relative flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {displaySkills.map((skill, index) => {
            const offset = index - middle
            
            // Cards fan OUTWARD toward viewer
            const rotateY = offset * -20
            const translateZ = Math.abs(offset) * 35
            const translateX = offset * spacing
            
            const iconUrl = getSkillIcon(skill.name)
            
            return (
              <motion.div
                key={skill.id || skill.name}
                className="absolute cursor-pointer"
                initial={{ 
                  opacity: 0, 
                  rotateY: rotateY - 30,
                  z: -100,
                  y: 50
                }}
                whileInView={{ 
                  opacity: 1,
                  rotateY: rotateY,
                  z: translateZ,
                  x: translateX,
                  y: 0
                }}
                transition={{ 
                  duration: 0.6,
                  delay: 0.1 + index * 0.08,
                  ease: [0.25, 0.1, 0.25, 1]
                }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ 
                  z: translateZ + 80,
                  scale: 1.12,
                  rotateY: 0,
                  transition: { duration: 0.2 }
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  zIndex: 10 - Math.abs(Math.round(offset)),
                  width: cardSize.w,
                  height: cardSize.h,
                }}
              >
                <div 
                  className="w-full h-full rounded-2xl md:rounded-3xl bg-gradient-to-b from-dark-800 to-dark-900 border border-dark-700/70 overflow-hidden shadow-xl shadow-black/30 transition-all duration-300 group"
                  style={{
                    '--hover-shadow': `${themeColor}30`,
                  }}
                >
                  <div className="h-full flex flex-col items-center justify-center p-3 md:p-5">
                    {/* Icon */}
                    <div 
                      className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mb-2 md:mb-4 p-2 md:p-3 rounded-xl md:rounded-2xl bg-dark-900/70 border border-dark-700/50 group-hover:border-opacity-40 transition-colors flex items-center justify-center"
                      style={{ '--hover-border': themeColor }}
                    >
                      {iconUrl ? (
                        <img 
                          src={iconUrl} 
                          alt={skill.name}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <span 
                          className="text-2xl md:text-3xl font-bold"
                          style={{ color: themeColor }}
                        >
                          {skill.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    
                    {/* Name */}
                    <span className="text-white font-medium text-[10px] sm:text-xs md:text-sm text-center leading-tight">
                      {skill.name}
                    </span>
                    
                    {/* Primary badge */}
                    {skill.is_primary && (
                      <span 
                        className="mt-1 px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium"
                        style={{ 
                          backgroundColor: `${themeColor}20`,
                          color: themeColor
                        }}
                      >
                        Primary
                      </span>
                    )}
                  </div>

                  {/* Hover shine */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* All skills count */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
        className="text-center text-dark-500 text-sm mt-8"
      >
        {skills.length} skills in this role
      </motion.p>

      {/* Side fades */}
      <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 bg-gradient-to-r from-dark-950 to-transparent pointer-events-none z-20" />
      <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 bg-gradient-to-l from-dark-950 to-transparent pointer-events-none z-20" />
    </section>
  )
}

export default SkillsMarquee
