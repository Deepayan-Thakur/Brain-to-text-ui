import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', hover = true, onClick }) {
  return (
    <motion.div
      className={`glass p-6 ${className}`}
      whileHover={hover ? {
        borderColor: 'rgba(255,255,255,0.16)',
        backgroundColor: 'rgba(255,255,255,0.045)',
        y: -3,
      } : {}}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {children}
    </motion.div>
  )
}
