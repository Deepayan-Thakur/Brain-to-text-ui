import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import MetricCard from '../ui/MetricCard'

const barComparisons = [
  { label: 'EEG (Phase 1)', value: 91, note: 'Binary only', highlight: false },
  { label: 'Intracortical (Phase 2)', value: 98.23, note: 'Full text output', highlight: true },
]

const cerComparisons = [
  { label: 'EEG (Phase 1)', value: 67, note: 'High error', highlight: false },
  { label: 'Intracortical (Phase 2)', value: 21.53, note: 'Low error', highlight: true },
]

function BarComparison({ title, data, unit = '%', fillWidth = true }) {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-white font-medium text-sm mb-5">{title}</h3>
      <div className="flex flex-col gap-5">
        {data.map((item, i) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-[#888]">{item.label}</span>
              <div className="flex items-center gap-2">
                <span className={`font-mono ${item.highlight ? 'text-white font-semibold' : 'text-[#666]'}`}>
                  {item.value}{unit}
                </span>
                <span className="text-[#555] text-[10px] uppercase tracking-widest">{item.note}</span>
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: item.highlight ? '#ffffff' : '#555555' }}
                initial={{ width: 0 }}
                whileInView={{ width: fillWidth ? `${item.value}%` : `${(item.value / 100) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: i * 0.15 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ResultsPanel() {
  return (
    <section id="results" className="py-24 relative">
      <div className="section-container relative z-10">
        <SectionHeader
          label="Results"
          title="State-of-the-Art Performance"
          subtitle="Our Transformer-based system achieves near-perfect neural decoding accuracy, significantly outperforming baseline models."
        />

        {/* Primary metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <MetricCard label="Token Accuracy" value={98.23} unit="%" decimals={2} icon="🎯" sublabel="Phase 2 Intracortical" />
          <MetricCard label="Char Error Rate" value={21.53} unit="%" decimals={2} icon="📉" sublabel="Lower is better" />
          <MetricCard label="Parameters" value={30} unit="M" decimals={0} icon="🧮" sublabel="~30M total params" />
          <MetricCard label="Channels" value={512} unit="" decimals={0} icon="📡" sublabel="Implanted array" />
        </div>

        {/* Comparison charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <BarComparison title="Accuracy vs Baseline" data={barComparisons} unit="%" fillWidth={true} />
          <BarComparison title="Character Error Rate (CER)" data={cerComparisons} unit="%" fillWidth={false} />
        </div>

        {/* System spec table */}
        <motion.div
          className="glass rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="p-4 border-b border-[rgba(255,255,255,0.06)]">
            <h3 className="text-white font-medium text-sm">System Specifications</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ['Architecture', 'Transformer Encoder-Decoder'],
                  ['Encoder Layers', '6 (d_model=512, 8 heads)'],
                  ['Decoder Layers', '6 (d_model=512, 8 heads)'],
                  ['FFN Dimension', '2048'],
                  ['Decoding Strategy', 'Beam Search (k=5)'],
                  ['Training Dataset', 'BrainBench (7,000 sentences)'],
                  ['Input Array', '512 intracortical electrodes'],
                  ['Output Space', 'Text tokens via BPE tokenizer'],
                ].map(([key, val], i) => (
                  <tr key={key} className={`border-b border-[rgba(255,255,255,0.04)] ${i % 2 === 0 ? 'bg-[rgba(255,255,255,0.01)]' : ''}`}>
                    <td className="p-3 text-[#666] text-xs font-medium w-48">{key}</td>
                    <td className="p-3 text-xs font-mono text-[#aaa]">{val}</td>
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
