import { motion } from 'framer-motion'

export default function SectionHeader({ label, title, subtitle, align = 'center' }) {
  const alignClass = {
    center: 'text-center items-center',
    left: 'text-left items-start',
  }

  return (
    <motion.div
      className={`flex flex-col ${alignClass[align]} mb-12`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {label && (
        <span className="inline-flex items-center gap-2 text-[#888] text-xs font-medium uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-[#888] animate-pulse-glow" />
          {label}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-bold font-display text-white leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#666] text-base md:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
