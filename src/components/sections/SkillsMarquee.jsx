import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// Only 6 major skills
const skills = [
  { 
    name: 'Flutter', 
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
  },
  { 
    name: 'React Native', 
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  { 
    name: 'JavaScript', 
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  { 
    name: 'Dart', 
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg',
  },
  { 
    name: 'Firebase', 
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  },
  { 
    name: 'Python', 
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
]

function SkillsMarquee() {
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

  const total = skills.length
  const middle = (total - 1) / 2

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      
      {/* Section Header - Above cards, not overlapping */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-12 md:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
          Tech <span className="gradient-text">Stack</span>
        </h2>
        <p className="text-dark-400 mt-3 text-sm md:text-base">Technologies I work with daily</p>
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
          {skills.map((skill, index) => {
            const offset = index - middle
            
            // Cards fan OUTWARD toward viewer
            const rotateY = offset * -20
            const translateZ = Math.abs(offset) * 35
            const translateX = offset * spacing
            
            return (
              <motion.div
                key={skill.name}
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
                <div className="w-full h-full rounded-2xl md:rounded-3xl bg-gradient-to-b from-dark-800 to-dark-900 border border-dark-700/70 overflow-hidden shadow-xl shadow-black/30 hover:shadow-primary-500/20 transition-shadow duration-300 group">
                  
                  <div className="h-full flex flex-col items-center justify-center p-3 md:p-5">
                    {/* Icon */}
                    <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mb-2 md:mb-4 p-2 md:p-3 rounded-xl md:rounded-2xl bg-dark-900/70 border border-dark-700/50 group-hover:border-primary-500/40 transition-colors">
                      <img 
                        src={skill.image} 
                        alt={skill.name}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    
                    {/* Name */}
                    <span className="text-white font-medium text-[10px] sm:text-xs md:text-sm text-center">
                      {skill.name}
                    </span>
                  </div>

                  {/* Hover shine */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Side fades */}
      <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 bg-gradient-to-r from-dark-950 to-transparent pointer-events-none z-20" />
      <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 bg-gradient-to-l from-dark-950 to-transparent pointer-events-none z-20" />
    </section>
  )
}

export default SkillsMarquee
