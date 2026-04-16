import { motion } from 'framer-motion'

export default function NeonButton({ children, variant = 'cyan', onClick, className = '', disabled = false, id }) {
  const classes = {
    cyan: 'btn-neon btn-neon-cyan',
    purple: 'btn-neon btn-neon-purple',
    solid: 'btn-neon btn-neon-solid',
  }

  return (
    <motion.button
      id={id}
      className={`${classes[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      whileHover={!disabled ? { scale: 1.03 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      onClick={!disabled ? onClick : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.button>
  )
}
