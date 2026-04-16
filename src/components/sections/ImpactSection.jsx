import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

const stats = [
  { value: '5.4M+', label: 'Affected by LIS worldwide', icon: '🌍' },
  { value: '40 wpm', label: 'Projected typing cadence', icon: '💬' },
  { value: '68%', label: 'Error reduction vs baseline', icon: '📉' },
]

const useCases = [
  {
    icon: '🏥',
    title: 'ALS & Locked-In Syndrome',
    desc: 'Patients who are completely paralyzed but cognitively intact can regain full text communication without any motor movement.',
  },
  {
    icon: '🧠',
    title: 'Motor Neuron Disease',
    desc: 'By recording direct cortical signals, progressive loss of motor pathways does not prevent interaction.',
  },
  {
    icon: '🦾',
    title: 'Prosthetic & Environment Control',
    desc: 'Neural decoded text commands provide a direct interface for controlling robotic assistance or smart home systems.',
  },
  {
    icon: '🔬',
    title: 'Neurological Research',
    desc: 'High-resolution attention mapping gives researchers direct insight into how the cortex encodes phonemes.',
  },
]

export default function ImpactSection() {
  return (
    <section id="impact" className="py-24 relative overflow-hidden">
      {/* Subtle border top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.15)] to-transparent" />

      <div className="section-container relative z-10">
        <SectionHeader
          label="Clinical Impact"
          title="Restoring the Voiceless"
          subtitle="Brain-to-text neural decoding offers a functional lifeline for those who have lost the ability to speak or type."
        />

        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass rounded-2xl p-6 text-center border-[rgba(255,255,255,0.05)]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="text-3xl mb-3 opacity-60">{stat.icon}</div>
              <div className="text-3xl font-bold font-display text-white mb-2">{stat.value}</div>
              <div className="text-[#777] text-xs uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass rounded-2xl p-8 mb-12 relative overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute top-0 left-0 w-[3px] h-full bg-[rgba(255,255,255,0.5)] rounded-l-2xl" />
          <div className="text-4xl text-white opacity-20 font-serif leading-none mb-3">"</div>
          <blockquote className="text-[#bbb] text-lg leading-relaxed italic max-w-3xl mb-5">
            Imagine being completely aware, thinking clearly, wanting to speak — but being entirely unable to move.
            This technology represents the first feasible engineering approach to bypass paralysis entirely.
          </blockquote>
          <div className="text-[#666] text-xs uppercase tracking-widest pl-1">
            — Clinical Motivation for Neural Decoders
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 mb-14">
          {useCases.map((uc, i) => (
            <motion.div
              key={uc.title}
              className="glass rounded-2xl p-6 flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="text-2xl opacity-70 flex-shrink-0 mt-1">{uc.icon}</div>
              <div>
                <h3 className="text-white font-medium text-sm mb-1.5">{uc.title}</h3>
                <p className="text-[#777] text-xs leading-relaxed">{uc.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-[rgba(255,255,255,0.06)] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.15)] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z"/>
              </svg>
            </div>
            <div>
              <div className="text-white font-display font-semibold text-sm tracking-wide">Brain2Text</div>
              <div className="text-[#555] text-[10px] uppercase tracking-widest">Minimal Config</div>
            </div>
          </div>
          <div className="text-[#555] text-[10px] uppercase tracking-widest text-center">
            Transformer Encoder-Decoder · 98.23% ACC
          </div>
          <div className="flex gap-4 text-[#444] text-[10px] uppercase tracking-widest">
            <span>EEG</span>
            <span>·</span>
            <span>Intracortical</span>
            <span>·</span>
            <span>Decoded</span>
          </div>
        </div>
      </div>
    </section>
  )
}
