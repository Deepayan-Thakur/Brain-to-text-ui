import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

const SIZE = 10

function generateAttentionWeights() {
  return Array.from({ length: SIZE }, (_, i) =>
    Array.from({ length: SIZE }, (__, j) => {
      const dist = Math.abs(i - j)
      const base = Math.exp(-dist * 0.4)
      return Math.min(1, base * (0.4 + Math.random() * 0.6))
    })
  )
}

function AttentionMatrix({ weights, active }) {
  const getColor = (val) => {
    const v = Math.floor(val * 255)
    return `rgba(${v},${v},${v},${0.4 + val * 0.6})`
  }

  return (
    <div className="inline-grid gap-0.5" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}>
      {weights.map((row, i) =>
        row.map((val, j) => (
          <motion.div
            key={`${i}-${j}`}
            className="attention-cell"
            style={{
              width: 28,
              height: 28,
              background: getColor(val),
              border: `1px solid rgba(255,255,255,${val * 0.08})`,
            }}
            animate={{
              scale: active && val > 0.75 ? [1, 1.1, 1] : 1,
              opacity: active ? 0.7 + val * 0.3 : 0.5 + val * 0.4,
            }}
            transition={{ duration: 0.4, delay: (i * SIZE + j) * 0.003 }}
          />
        ))
      )}
    </div>
  )
}

const comparisons = [
  { model: 'Transformer', accuracy: 98.23, cer: 21.53, parallelizable: true, longRange: true, speed: 'Fast', best: true },
  { model: 'LSTM / RNN', accuracy: 84.5, cer: 48.2, parallelizable: false, longRange: false, speed: 'Slow', best: false },
  { model: 'CNN', accuracy: 79.8, cer: 55.1, parallelizable: true, longRange: false, speed: 'Medium', best: false },
]

export default function TransformerSection() {
  const [weights, setWeights] = useState(() => generateAttentionWeights())
  const [active, setActive] = useState(true)
  const [activeTab, setActiveTab] = useState('attention')
  const intervalRef = useRef(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setWeights(generateAttentionWeights())
    }, 2500)
    return () => clearInterval(intervalRef.current)
  }, [])

  return (
    <section id="transformer" className="py-24 relative">
      <div className="section-container">
        <SectionHeader
          label="Transformer Visualization"
          title="Why Transformer Outperforms All"
          subtitle="The attention mechanism learns to associate output tokens with the most relevant neural time steps."
        />

        <div className="flex gap-2 mb-8 flex-wrap">
          {[
            { id: 'attention', label: 'Attention Matrix' },
            { id: 'comparison', label: 'Model Comparison' },
            { id: 'encoding', label: 'Positional Encoding' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-[rgba(255,255,255,0.08)] text-white border border-[rgba(255,255,255,0.16)]'
                  : 'text-[#666] border border-[rgba(255,255,255,0.06)] hover:text-[#aaa] hover:border-[rgba(255,255,255,0.12)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'attention' && (
            <motion.div key="attention" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
              className="grid lg:grid-cols-2 gap-6">
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-white font-medium text-sm">Attention Weight Matrix</h3>
                    <p className="text-[#555] text-xs mt-0.5">10×10 · Updates every 2.5s</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActive(!active)}
                      className="text-xs text-[#777] px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.08)] hover:text-[#bbb] hover:border-[rgba(255,255,255,0.15)] transition-all"
                    >
                      {active ? '⏸ Pause' : '▶ Play'}
                    </button>
                    <button
                      onClick={() => setWeights(generateAttentionWeights())}
                      className="text-xs text-[#666] px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.06)] hover:text-[#aaa] transition-all"
                    >↺</button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <AttentionMatrix weights={weights} active={active} />
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-[#444] text-xs">Low</span>
                  <div className="flex-1 h-1.5 rounded-full" style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.05), rgba(255,255,255,0.5), rgba(255,255,255,0.95))' }} />
                  <span className="text-[#aaa] text-xs">High</span>
                </div>
                <p className="text-[#444] text-xs mt-2">Bright cells = strong attention · Each row = one output token</p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="glass rounded-2xl p-5">
                  <h3 className="text-white font-medium text-sm mb-3">Attention Formula</h3>
                  <div className="p-3 rounded-xl bg-[rgba(0,0,0,0.4)] border border-[rgba(255,255,255,0.07)] font-mono text-white text-sm mb-3 opacity-80">
                    Attention(Q,K,V) = softmax(QKᵀ / √d_k) · V
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {[
                      { sym: 'Q', name: 'Query', desc: 'What to look for' },
                      { sym: 'K', name: 'Key', desc: 'What is available' },
                      { sym: 'V', name: 'Value', desc: 'Information content' },
                    ].map((item) => (
                      <div key={item.sym} className="p-2 rounded-lg bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] text-center">
                        <div className="text-lg font-bold text-white mb-1">{item.sym}</div>
                        <div className="text-[#aaa] font-medium">{item.name}</div>
                        <div className="text-[#555] mt-0.5 text-[10px]">{item.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="glass rounded-2xl p-5">
                  <h3 className="text-white font-medium text-sm mb-3">Architecture Details</h3>
                  {[
                    ['Attention Heads', '8'], ['Model Dimension (d_model)', '512'],
                    ['Encoder Layers', '6'], ['Decoder Layers', '6'],
                    ['FFN Dimension', '2048'], ['Dropout', '0.1'], ['Parameters', '~30M'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between py-1.5 border-b border-[rgba(255,255,255,0.04)] last:border-0">
                      <span className="text-[#666] text-xs">{label}</span>
                      <span className="text-[#ccc] text-xs font-mono">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'comparison' && (
            <motion.div key="comparison" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
              className="grid md:grid-cols-3 gap-4">
              {comparisons.map((model, i) => (
                <motion.div
                  key={model.model}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-5 flex flex-col gap-4"
                  style={{ borderColor: model.best ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.07)' }}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-white font-display text-sm">{model.model}</h3>
                    {model.best && <span className="text-[10px] text-white border border-[rgba(255,255,255,0.2)] px-2 py-0.5 rounded-full bg-[rgba(255,255,255,0.06)]">★ Best</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: 'Accuracy', val: model.accuracy, max: 100 },
                      { label: 'CER', val: model.cer, max: 70 },
                    ].map(({ label, val, max }) => (
                      <div key={label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-[#666]">{label}</span>
                          <span className="text-[#aaa] font-mono">{val}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.06)]">
                          <motion.div
                            className="h-full rounded-full bg-[rgba(255,255,255,0.5)]"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${(val / max) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.1, ease: 'easeOut' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col gap-1 text-xs">
                    {[
                      { label: 'Parallelizable', val: model.parallelizable },
                      { label: 'Long-range deps', val: model.longRange },
                    ].map((f) => (
                      <div key={f.label} className="flex justify-between">
                        <span className="text-[#555]">{f.label}</span>
                        <span className={f.val ? 'text-[#bbb]' : 'text-[#555]'}>{f.val ? '✓ Yes' : '✗ No'}</span>
                      </div>
                    ))}
                    <div className="flex justify-between">
                      <span className="text-[#555]">Training Speed</span>
                      <span className="text-[#888]">{model.speed}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'encoding' && (
            <motion.div key="encoding" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-white font-medium text-sm mb-2">Sinusoidal Positional Encoding</h3>
                <p className="text-[#666] text-sm mb-5">PE(pos, 2i) = sin(pos / 10000^(2i/d_model))</p>
                <div className="relative h-48 overflow-hidden rounded-xl bg-[rgba(0,0,0,0.4)] border border-[rgba(255,255,255,0.06)]">
                  <svg viewBox="0 0 400 180" className="w-full h-full">
                    {[0, 1, 2, 3, 4].map((dim) => {
                      const pts = Array.from({ length: 60 }, (_, x) => {
                        const pos = x / 60 * 400
                        const freq = Math.pow(10000, (2 * dim) / 512)
                        const y = 90 + 30 * Math.sin(x / freq * 8)
                        return `${pos},${y}`
                      }).join(' ')
                      const opacity = [0.9, 0.7, 0.55, 0.4, 0.28][dim]
                      return <polyline key={dim} points={pts} fill="none" stroke="rgba(255,255,255,1)" strokeWidth="1.3" opacity={opacity} />
                    })}
                    <line x1="0" y1="90" x2="400" y2="90" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
                    <text x="390" y="88" fill="rgba(255,255,255,0.25)" fontSize="8" textAnchor="end">position →</text>
                  </svg>
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#555]">
                  {['dim 0', 'dim 1', 'dim 2', 'dim 3', 'dim 4'].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
