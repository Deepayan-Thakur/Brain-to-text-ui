import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

const phases = [
  {
    id: 'phase1',
    label: 'Phase 1',
    name: 'EEG (Non-Invasive)',
    icon: '🧢',
    method: 'CSP + Logistic Regression',
    input: '118 EEG Channels',
    output: 'Binary: Left / Right',
    accuracy: '91%',
    cer: '~67%',
    parameters: '~500',
    pros: ['Non-invasive', 'Safe & wearable', 'Easy setup'],
    cons: ['Cannot generate text', 'High CER (~67%)', 'Volume conduction noise', 'Limited spatial resolution'],
    tooltip: 'EEG electrodes on the scalp pick up electrical signals, but volume conduction blurs spatial information across channels, making it impossible to decode complex speech patterns.',
    badge: 'BINARY ONLY',
    badgeType: 'warn',
  },
  {
    id: 'phase2',
    label: 'Phase 2',
    name: 'Intracortical (Invasive)',
    icon: '🧠',
    method: 'Transformer Encoder-Decoder',
    input: '512 Intracortical Channels',
    output: 'Full Text Sentences',
    accuracy: '98.23%',
    cer: '21.53%',
    parameters: '~30M',
    pros: ['Full text generation', '98.23% accuracy', 'Low CER (21.53%)', 'High spatial resolution', 'Multi-head attention'],
    cons: ['Invasive implant required', 'Surgical procedure'],
    tooltip: 'Arrays of microelectrodes implanted directly into the motor cortex record individual neuron firing patterns. This high-resolution signal enables the Transformer to decode complete sentences.',
    badge: 'TEXT GENERATION',
    badgeType: 'ok',
  },
]

function PhaseCard({ phase, isExpanded, onToggle }) {
  return (
    <motion.div
      layout
      className="glass rounded-2xl overflow-hidden cursor-pointer"
      onClick={onToggle}
      whileHover={{ borderColor: 'rgba(255,255,255,0.16)' }}
      transition={{ layout: { duration: 0.35, ease: 'easeInOut' } }}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{phase.icon}</div>
            <div>
              <span className="text-[#666] text-xs font-medium uppercase tracking-widest">{phase.label}</span>
              <h3 className="text-lg font-bold text-white font-display">{phase.name}</h3>
            </div>
          </div>
          <span className={`text-xs font-medium px-2 py-1 rounded-full border ${
            phase.badgeType === 'ok'
              ? 'text-[#aaa] border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)]'
              : 'text-[#888] border-[rgba(255,255,255,0.07)] bg-transparent'
          }`}>
            {phase.badge}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: 'Accuracy', value: phase.accuracy },
            { label: 'CER', value: phase.cer },
            { label: 'Params', value: phase.parameters },
          ].map((m) => (
            <div key={m.label} className="text-center p-2 rounded-xl bg-[rgba(255,255,255,0.02)]">
              <div className="text-base font-bold font-display text-white">{m.value}</div>
              <div className="text-[#555] text-xs uppercase tracking-wider">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-1.5">
          {[
            { key: 'Method', val: phase.method },
            { key: 'Input', val: phase.input },
            { key: 'Output', val: phase.output },
          ].map(({ key, val }) => (
            <div key={key} className="flex items-center gap-2">
              <span className="text-[#444] text-xs w-14">{key}</span>
              <span className="text-[#aaa] text-xs">{val}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 text-[#555] text-xs">
          {isExpanded ? '▲ Collapse' : '▼ Click for details'}
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 flex flex-col gap-4">
              <div className="h-px bg-[rgba(255,255,255,0.06)]" />
              <p className="text-[#777] text-sm leading-relaxed border border-[rgba(255,255,255,0.06)] rounded-xl p-3 bg-[rgba(255,255,255,0.02)]">
                {phase.tooltip}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[#888] text-xs font-medium uppercase tracking-widest mb-2">Advantages</div>
                  {phase.pros.map((p) => (
                    <div key={p} className="text-[#666] text-xs flex items-center gap-2 mb-1">
                      <span className="text-[#aaa]">·</span> {p}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-[#888] text-xs font-medium uppercase tracking-widest mb-2">Limitations</div>
                  {phase.cons.map((c) => (
                    <div key={c} className="text-[#666] text-xs flex items-center gap-2 mb-1">
                      <span className="text-[#666]">·</span> {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function PhaseComparisonSection() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="phases" className="py-24 relative">
      <div className="section-container">
        <SectionHeader
          label="Phase Comparison"
          title="EEG vs Intracortical — Why It Matters"
          subtitle="Two fundamentally different approaches to reading the brain. Only one can decode full sentences."
        />

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {phases.map((phase) => (
            <PhaseCard
              key={phase.id}
              phase={phase}
              isExpanded={expanded === phase.id}
              onToggle={() => setExpanded(expanded === phase.id ? null : phase.id)}
            />
          ))}
        </div>

        <motion.div
          className="glass rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="p-4 border-b border-[rgba(255,255,255,0.06)]">
            <h3 className="text-white font-medium text-sm">Head-to-Head Comparison</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.05)]">
                  <th className="text-[#555] font-medium p-3 text-left text-xs uppercase tracking-wider">Feature</th>
                  <th className="text-[#aaa] font-medium p-3 text-center text-xs uppercase tracking-wider">Phase 1 · EEG</th>
                  <th className="text-[#aaa] font-medium p-3 text-center text-xs uppercase tracking-wider">Phase 2 · Intracortical</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Recording', 'Scalp electrodes', 'Cortical microarrays'],
                  ['Channels', '118', '512'],
                  ['Algorithm', 'CSP + Logistic Reg.', 'Transformer Encoder-Decoder'],
                  ['Output', 'Binary (L/R)', 'Full text sentences'],
                  ['Accuracy', '91%', '98.23%'],
                  ['CER', '~67%', '21.53%'],
                  ['Resolution', 'Low (volume conduction)', 'High (single-neuron)'],
                  ['Text Generation', '✗ No', '✓ Yes'],
                ].map(([feat, v1, v2], i) => (
                  <tr key={feat} className={`border-b border-[rgba(255,255,255,0.04)] ${i % 2 === 0 ? 'bg-[rgba(255,255,255,0.01)]' : ''}`}>
                    <td className="p-3 text-[#555] text-xs">{feat}</td>
                    <td className={`p-3 text-center text-xs ${v1.includes('✗') ? 'text-[#666]' : 'text-[#bbb]'}`}>{v1}</td>
                    <td className={`p-3 text-center text-xs ${v2.includes('✓') ? 'text-white' : 'text-[#bbb]'}`}>{v2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
