import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useCanvasWaveform } from '../../hooks/useCanvasWaveform'
import { useCanvasHeatmap } from '../../hooks/useCanvasHeatmap'
import SectionHeader from '../ui/SectionHeader'

function EEGPanel() {
  const canvasRef = useCanvasWaveform(true, 6)

  return (
    <motion.div
      className="glass rounded-2xl p-4 flex flex-col gap-3"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="status-dot" />
            <span className="text-white font-medium text-sm">Phase 1 · EEG Signal</span>
          </div>
          <p className="text-[#555] text-xs mt-0.5">118 channels · 91% accuracy · Binary output</p>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#bbb] animate-pulse" />
          <span className="text-[#888] text-xs font-mono">RECORDING</span>
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-[rgba(255,255,255,0.06)]" style={{ background: 'rgba(0,0,0,0.5)' }}>
        <canvas
          ref={canvasRef}
          width={580}
          height={220}
          className="w-full"
          style={{ display: 'block' }}
        />
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.15)] to-transparent"
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['μ Band: 8–13 Hz', 'β Band: 13–30 Hz', 'CSP Filter', 'Bandpass: 7–30Hz'].map((tag) => (
          <span key={tag} className="text-xs text-[#666] px-2 py-0.5 rounded-full border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.02)]">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2 p-3 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.02)]">
        <span className="text-[#888] text-lg">⚠</span>
        <div>
          <div className="text-[#bbb] text-xs font-medium">Limitation</div>
          <div className="text-[#666] text-xs">Cannot generate text — only Left/Right classification</div>
        </div>
      </div>
    </motion.div>
  )
}

function NeuralHeatmapPanel() {
  const canvasRef = useCanvasHeatmap(true, 32, 80)

  return (
    <motion.div
      className="glass rounded-2xl p-4 flex flex-col gap-3"
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#bbb] animate-pulse-glow" />
            <span className="text-white font-medium text-sm">Phase 2 · Intracortical Neural</span>
          </div>
          <p className="text-[#555] text-xs mt-0.5">512 channels · 98.23% accuracy · Full text output</p>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#bbb] animate-pulse" />
          <span className="text-[#888] text-xs font-mono">ACTIVE</span>
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-[rgba(255,255,255,0.06)]">
        <canvas
          ref={canvasRef}
          width={580}
          height={220}
          className="w-full"
          style={{ display: 'block', background: '#050505' }}
        />
        <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
          <div className="w-2.5 h-14 rounded-full" style={{ background: 'linear-gradient(to bottom, #fff, #555, #111)' }} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Transformer Encoder', 'Multi-Head Attention', 'Positional Encoding', 'Beam Search k=5'].map((tag) => (
          <span key={tag} className="text-xs text-[#888] px-2 py-0.5 rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2 p-3 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)]">
        <span className="text-[#aaa] text-lg">✓</span>
        <div>
          <div className="text-[#bbb] text-xs font-medium">Full Text Generation</div>
          <div className="text-[#666] text-xs">Outputs complete sentences — "I want water"</div>
        </div>
      </div>
    </motion.div>
  )
}

export default function LiveSignalSection() {
  return (
    <section id="signals" className="py-24 relative">
      <div className="section-container">
        <SectionHeader
          label="Live Signal Visualization"
          title="Real-Time Neural Signal Capture"
          subtitle="Watch as the system continuously acquires and processes neural signals from two different recording modalities."
        />
        <div className="grid lg:grid-cols-2 gap-6">
          <EEGPanel />
          <NeuralHeatmapPanel />
        </div>
        <motion.div
          className="mt-5 glass rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="text-[#666] text-sm">
            <span className="text-[#aaa] font-medium">Signal Quality:</span> Both signals processed at 1kHz sampling rate
          </div>
          <div className="flex gap-4 text-xs font-mono text-[#555]">
            <span>EEG: 118ch</span>
            <span>|</span>
            <span>Intracortical: 512ch</span>
            <span>|</span>
            <span>Latency: &lt;50ms</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
