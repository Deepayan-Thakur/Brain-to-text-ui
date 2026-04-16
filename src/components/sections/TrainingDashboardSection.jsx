import { motion } from 'framer-motion'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts'
import SectionHeader from '../ui/SectionHeader'

const epochs = Array.from({ length: 50 }, (_, i) => i + 1)

const lossData = epochs.map((e) => ({
  epoch: e,
  loss: 0.1776 * Math.exp(-e * 0.065) + 0.0278 + (Math.random() - 0.5) * 0.004,
  val_loss: 0.1776 * Math.exp(-e * 0.055) + 0.034 + (Math.random() - 0.5) * 0.006,
}))

const accData = epochs.map((e) => {
  const base = 95 + (98.23 - 95) * (1 - Math.exp(-e * 0.1))
  return {
    epoch: e,
    accuracy: Math.min(98.5, base + (Math.random() - 0.5) * 0.5),
    val_accuracy: Math.min(98.23, base * 0.98 + (Math.random() - 0.5) * 0.6),
  }
})

const cerData = epochs.map((e) => ({
  epoch: e,
  cer: 39 * Math.exp(-e * 0.055) + 21.53 + (Math.random() - 0.5) * 1.2,
}))

const CustomTooltip = ({ active, payload, label, unit }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="tooltip-custom text-xs">
      <div className="text-[#666] mb-1 font-mono">Ep {label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: p.color }} className="flex justify-between gap-4">
          <span>{p.name}</span>
          <span className="font-mono font-medium">{p.value?.toFixed(4)}{unit}</span>
        </div>
      ))}
    </div>
  )
}

function ChartCard({ title, subtitle, children, final, finalLabel }) {
  return (
    <motion.div
      className="glass rounded-2xl p-5 flex flex-col gap-4"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-white font-medium text-sm">{title}</h3>
          <p className="text-[#666] text-xs mt-0.5">{subtitle}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold font-display text-white">{final}</div>
          <div className="text-[#555] text-[10px] uppercase tracking-wider">{finalLabel}</div>
        </div>
      </div>
      {children}
    </motion.div>
  )
}

export default function TrainingDashboardSection() {
  return (
    <section id="training" className="py-24 relative">
      <div className="section-container relative z-10">
        <SectionHeader
          label="Training Dashboard"
          title="Model Training Progress"
          subtitle="50 epochs of training on the BrainBench dataset. Watch as the model converges to 98.23% accuracy."
        />

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Loss */}
          <ChartCard title="Training Loss" subtitle="Cross-Entropy" final="0.0278" finalLabel="Final loss">
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={lossData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="lossGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="epoch" tick={{ fontSize: 9 }} interval={9} />
                <YAxis tick={{ fontSize: 9 }} domain={[0, 0.2]} />
                <Tooltip content={<CustomTooltip unit="" />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
                <Area type="monotone" dataKey="loss" name="Train" stroke="#ffffff" fill="url(#lossGrad)" strokeWidth={1.5} dot={false} animationDuration={2000} />
                <Line type="monotone" dataKey="val_loss" name="Val" stroke="#888888" strokeWidth={1} dot={false} strokeDasharray="3 3" animationDuration={2200} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Accuracy */}
          <ChartCard title="Token Accuracy" subtitle="Train vs Validation" final="98.23%" finalLabel="Final acc">
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={accData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="epoch" tick={{ fontSize: 9 }} interval={9} />
                <YAxis tick={{ fontSize: 9 }} domain={[93, 100]} />
                <Tooltip content={<CustomTooltip unit="%" />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
                <Area type="monotone" dataKey="accuracy" name="Train" stroke="#ffffff" fill="url(#accGrad)" strokeWidth={1.5} dot={false} animationDuration={2000} />
                <Line type="monotone" dataKey="val_accuracy" name="Val" stroke="#888888" strokeWidth={1} dot={false} strokeDasharray="3 3" animationDuration={2200} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* CER */}
          <ChartCard title="Char Error Rate" subtitle="Lower is better" final="21.53%" finalLabel="Final CER">
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={cerData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="cerGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="epoch" tick={{ fontSize: 9 }} interval={9} />
                <YAxis tick={{ fontSize: 9 }} domain={[20, 42]} />
                <Tooltip content={<CustomTooltip unit="%" />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
                <Area type="monotone" dataKey="cer" name="CER" stroke="#ffffff" fill="url(#cerGrad)" strokeWidth={1.5} dot={false} animationDuration={2000} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Dataset', value: 'BrainBench', sub: '7k sentences', icon: '📦' },
            { label: 'Batch Size', value: '32', sub: 'Samples/step', icon: '🔢' },
            { label: 'Optimizer', value: 'Adam', sub: 'LR: 1e-4', icon: '⚙️' },
            { label: 'Hardware', value: 'GPU V100', sub: '~8h training', icon: '💻' },
          ].map((item) => (
            <motion.div
              key={item.label}
              className="glass rounded-xl p-4 flex flex-col gap-1.5 border border-[rgba(255,255,255,0.05)]"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-xl mb-1 opacity-70">{item.icon}</div>
              <div className="text-base font-bold font-display text-white">{item.value}</div>
              <div className="text-[#666] text-[10px] uppercase tracking-widest">{item.label}</div>
              <div className="text-[#444] text-[10px]">{item.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
