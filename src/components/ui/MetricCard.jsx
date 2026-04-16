import { motion } from 'framer-motion'
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter'

export default function MetricCard({ label, value, unit = '', decimals = 0, icon, sublabel }) {
  const [ref, count] = useAnimatedCounter(value, 2200, decimals)

  return (
    <motion.div
      ref={ref}
      className="glass rounded-2xl p-6 text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ borderColor: 'rgba(255,255,255,0.15)', y: -3 }}
    >
      {icon && <div className="text-2xl mb-3 opacity-60">{icon}</div>}
      <div className="text-4xl md:text-5xl font-bold font-display text-white mb-2">
        {decimals > 0 ? count.toFixed(decimals) : count}{unit}
      </div>
      <div className="text-[#888] font-medium text-xs uppercase tracking-widest">{label}</div>
      {sublabel && <div className="text-[#444] text-xs mt-1">{sublabel}</div>}
    </motion.div>
  )
}
