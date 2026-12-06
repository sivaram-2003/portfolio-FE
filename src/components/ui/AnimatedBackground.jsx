import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'

function AnimatedBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 })
  const canvasRef = useRef(null)

  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight })
    }
    
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    
    handleResize()
    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)
    
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  // Particles for the network effect
  const particles = Array.from({ length: dimensions.width < 768 ? 30 : 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 25,
    delay: Math.random() * 5,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-dark-950">
      
      {/* Animated gradient mesh */}
      <div className="absolute inset-0">
        {/* Primary gradient orb */}
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, rgba(139, 92, 246, 0.1) 40%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: [-200, 100, -100, -200],
            y: [-100, 100, -50, -100],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Secondary gradient orb */}
        <motion.div
          className="absolute right-0 bottom-0 w-[600px] h-[600px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, rgba(99, 102, 241, 0.1) 40%, transparent 70%)',
            filter: 'blur(80px)',
          }}
          animate={{
            x: [100, -50, 50, 100],
            y: [100, -100, 50, 100],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Accent orb */}
        <motion.div
          className="absolute left-1/2 top-1/2 w-[400px] h-[400px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 60%)',
            filter: 'blur(40px)',
          }}
          animate={{
            x: [-100, 150, -50, -100],
            y: [50, -100, 100, 50],
            scale: [0.8, 1.2, 1, 0.8],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Animated grid */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.8) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating particles with connections */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <radialGradient id="particleGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(167, 139, 250, 0.8)" />
            <stop offset="100%" stopColor="rgba(167, 139, 250, 0)" />
          </radialGradient>
        </defs>
        
        {/* Particles */}
        {particles.map((particle) => (
          <motion.circle
            key={particle.id}
            r={particle.size}
            fill="rgba(167, 139, 250, 0.6)"
            filter="url(#glow)"
            initial={{
              cx: `${particle.x}%`,
              cy: `${particle.y}%`,
              opacity: 0,
            }}
            animate={{
              cx: [
                `${particle.x}%`,
                `${particle.x + (Math.random() - 0.5) * 15}%`,
                `${particle.x + (Math.random() - 0.5) * 20}%`,
                `${particle.x}%`,
              ],
              cy: [
                `${particle.y}%`,
                `${particle.y + (Math.random() - 0.5) * 15}%`,
                `${particle.y + (Math.random() - 0.5) * 20}%`,
                `${particle.y}%`,
              ],
              opacity: [0.2, 0.6, 0.4, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Glow filter */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Rotating hexagon outline */}
        <motion.div
          className="absolute top-[15%] right-[15%] w-24 h-24 border border-primary-500/20 opacity-40"
          style={{
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Rotating square */}
        <motion.div
          className="absolute bottom-[20%] left-[10%] w-16 h-16 border border-indigo-500/20 opacity-30"
          animate={{ 
            rotate: -360,
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
            scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' }
          }}
        />

        {/* Rotating triangle */}
        <motion.div
          className="absolute top-[60%] right-[25%] w-20 h-20 border border-violet-500/20 opacity-30"
          style={{
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        />

        {/* Circle pulse */}
        <motion.div
          className="absolute top-[40%] left-[20%] w-32 h-32 rounded-full border border-primary-500/10"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.1, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Animated code brackets floating */}
      <div className="absolute inset-0 overflow-hidden">
        {['<', '>', '{', '}', '/', '*', '#'].map((char, i) => (
          <motion.span
            key={i}
            className="absolute font-mono text-primary-500/10 select-none text-4xl font-bold"
            style={{
              left: `${10 + (i * 12)}%`,
              top: `${15 + (i * 10)}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.25, 0.1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeInOut',
            }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      {/* Mouse follow glow */}
      <motion.div
        className="absolute w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 60%)',
          filter: 'blur(40px)',
        }}
        animate={{
          x: mousePos.x - 160,
          y: mousePos.y - 160,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 150,
        }}
      />

      {/* Scan lines effect */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px w-full"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.3), transparent)',
              top: `${30 + i * 20}%`,
            }}
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 2,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Corner accents */}
      <div className="absolute top-8 left-8 w-20 h-20">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-primary-500/30 to-transparent" />
        <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-primary-500/30 to-transparent" />
      </div>
      <div className="absolute top-8 right-8 w-20 h-20">
        <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-l from-primary-500/30 to-transparent" />
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-primary-500/30 to-transparent" />
      </div>
      <div className="absolute bottom-8 left-8 w-20 h-20">
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-primary-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-px h-full bg-gradient-to-t from-primary-500/30 to-transparent" />
      </div>
      <div className="absolute bottom-8 right-8 w-20 h-20">
        <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-l from-primary-500/30 to-transparent" />
        <div className="absolute bottom-0 right-0 w-px h-full bg-gradient-to-t from-primary-500/30 to-transparent" />
      </div>

      {/* Vignette overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(10, 10, 20, 0.4) 100%)',
        }}
      />
    </div>
  )
}

export default AnimatedBackground
