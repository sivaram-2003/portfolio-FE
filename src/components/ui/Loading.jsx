import { motion } from 'framer-motion'

function Loading({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-3 border-primary-500/20 border-t-primary-500 rounded-full mb-4"
        style={{ borderWidth: '3px' }}
      />
      <p className="text-dark-400">{message}</p>
    </div>
  )
}

export default Loading
