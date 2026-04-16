import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

/* ─────────────────────────────────────────────
   1. End-to-End Pipeline Stages
───────────────────────────────────────────── */
const pipelineStages = [
  {
    id: 'acquisition',
    icon: '📡',
    label: 'Signal Acquisition',
    sublabel: 'EEG / EMG',
    badge: 'Stage 1',
    description:
      'Raw multichannel neural signals are captured via EEG (OpenBCI) or EMG (MyoWare) sensors. Sampling rates range from 128 Hz to 1000 Hz across 8–64 electrodes, giving a multichannel time-series dataset.',
    tech: 'OpenBCI · MyoWare · 128–1000 Hz · 8–64 channels',
    why: 'High sampling rates preserve fast neural transients; more electrodes provide richer spatial coverage for decoding intent.',
    challenges: ['Low signal-to-noise ratio', 'Motion artifacts', 'Electrode drift'],
    output: 'Multichannel time-series  →  shape: (channels, time_steps)  e.g. (16, 256)',
  },
  {
    id: 'preprocessing',
    icon: '🔧',
    label: 'Preprocessing',
    sublabel: 'Filter · Normalize',
    badge: 'Stage 2',
    description:
      'Raw signals go through bandpass filtering (0.5–40 Hz for EEG) and a 50/60 Hz notch filter for powerline noise. Artifact removal uses ICA and wavelet denoising, followed by Z-score / Min-Max normalization and sliding-window segmentation (1–2 sec windows).',
    tech: 'Bandpass 0.5–40 Hz · Notch 50/60 Hz · ICA · Wavelet · Z-score',
    why: 'Stationarizes the signal and ensures consistent-scale inputs, preventing model bias from amplitude differences across sessions.',
    challenges: ['ICA convergence on short records', 'Window boundaries at epoch edges'],
    output: 'Windowed signal tensors  →  shape: (windows, channels, samples)',
  },
  {
    id: 'features',
    icon: '📊',
    label: 'Feature Extraction',
    sublabel: 'Time · Freq Domains',
    badge: 'Stage 3',
    description:
      'Features are extracted in both time domain (mean, variance, zero-crossing rate) and frequency domain (FFT, Power Spectral Density). Frequency bands: Delta 0.5–4 Hz, Theta 4–8 Hz, Alpha 8–13 Hz, Beta 13–30 Hz, Gamma 30+ Hz. Advanced methods include Wavelet Transform and Common Spatial Patterns (CSP).',
    tech: 'FFT · PSD · CSP · Wavelet Transform · Δθαβγ bands',
    why: 'Different neural states manifest in specific frequency bands; CSP maximises discriminability between classes.',
    challenges: ['Curse of dimensionality', 'Non-stationarity across sessions'],
    output: 'Feature vectors  →  shape: (windows, features)  e.g. (100, 64)',
  },
  {
    id: 'modeling',
    icon: '🤖',
    label: 'ML Modeling',
    sublabel: 'CNN + LSTM',
    badge: 'Stage 4',
    description:
      'Feature vectors (or raw signal windows) are fed into: SVM (baseline), CNN (spatial pattern recognition), LSTM (temporal dependencies), or a CNN+LSTM hybrid for best accuracy. Loss: cross-entropy. Optimizer: Adam. Metrics: Accuracy & F1-score.',
    tech: 'SVM · CNN · LSTM · CNN+LSTM · Adam · Cross-entropy',
    why: 'CNN captures spatial electrode patterns while LSTM models temporal dynamics — hybrid beats each alone for BCI tasks.',
    challenges: ['Low accuracy on phoneme-level tasks', 'Subject variability requires re-training'],
    output: 'Class probabilities  →  shape: (windows, classes)  e.g. (100, 26 characters)',
  },
  {
    id: 'nlp',
    icon: '💡',
    label: 'NLP Layer',
    sublabel: 'Transformer / LM',
    badge: 'Stage 5',
    description:
      'A Transformer / DistilGPT model receives the predicted token / intent stream and performs autocorrection, next-word prediction, and sentence formation using beam search decoding, causal language modeling, and context embedding.',
    tech: 'DistilGPT · Beam Search · Context Embedding · Beam width k=5',
    why: 'Raw model output is noisy; a language model dramatically reduces word error rate by leveraging linguistic prior knowledge.',
    challenges: ['Slow text generation from short intent windows', 'Beam search latency'],
    output: 'Grammatically correct text  →  shape: String sequence',
  },
  {
    id: 'ui',
    icon: '🖥️',
    label: 'Output Interface',
    sublabel: 'Text · TTS · UI',
    badge: 'Stage 6',
    description:
      'The decoded sentence is rendered in a text UI and optionally synthesised into speech (TTS). Real-time confidence scores and visual feedback loops let the user verify or correct output.',
    tech: 'Text UI · TTS · Confidence Display · WebSocket stream',
    why: 'Closing the loop with feedback lets users correct errors and improves the system via active learning.',
    challenges: ['Rendering latency', 'TTS naturalness'],
    output: 'Near real-time text / speech  →  target <300 ms latency',
  },
]

/* ─────────────────────────────────────────────
   2. Data Flow Shapes
───────────────────────────────────────────── */
const dataFlowSteps = [
  { stage: 'Raw Input',            shape: '(channels, time_steps)',      example: '(16, 256)',       color: '#60a5fa' },
  { stage: 'After Preprocessing',  shape: '(windows, channels, samples)', example: '(50, 16, 256)',  color: '#a78bfa' },
  { stage: 'Feature Vector',       shape: '(windows, features)',          example: '(100, 64)',       color: '#34d399' },
  { stage: 'Model Output',         shape: '(windows, classes)',           example: '(100, 26)',       color: '#fbbf24' },
  { stage: 'Final Text',           shape: 'String sequence',              example: '"I want water"', color: '#f87171' },
]

/* ─────────────────────────────────────────────
   3. Real Challenges
───────────────────────────────────────────── */
const challenges = [
  { problem: 'Noise & Artifacts',     solution: 'Advanced bandpass + ICA / wavelet denoising',    icon: '📉' },
  { problem: 'Low Accuracy',          solution: 'Hybrid CNN + LSTM architecture',                  icon: '🎯' },
  { problem: 'User Fatigue',          solution: 'EMG-based fatigue detection & adaptive sessions', icon: '😴' },
  { problem: 'Slow Text Generation',  solution: 'NLP prediction layer with beam search',           icon: '⚡' },
]

/* ─────────────────────────────────────────────
   4. Real-Time Pipeline Steps
───────────────────────────────────────────── */
const rtSteps = [
  { step: 'Step 1', desc: 'Stream EEG data via WebSocket',              icon: '📡' },
  { step: 'Step 2', desc: 'Apply real-time bandpass filtering',         icon: '🔧' },
  { step: 'Step 3', desc: 'Sliding window feature extraction',          icon: '📊' },
  { step: 'Step 4', desc: 'Run trained CNN / LSTM model',               icon: '🤖' },
  { step: 'Step 5', desc: 'Send predictions to NLP (DistilGPT) model',  icon: '💡' },
  { step: 'Step 6', desc: 'Render corrected text in UI',                icon: '🖥️' },
]

const techStack = [
  'Python (NumPy, MNE)',
  'PyTorch',
  'Flask / FastAPI',
  'WebSockets',
  'React Dashboard',
]

/* ─────────────────────────────────────────────
   5. Tabs definition
───────────────────────────────────────────── */
const TABS = [
  { id: 'pipeline',   label: '⚙️ Pipeline'       },
  { id: 'dataflow',   label: '🔄 Data Flow'      },
  { id: 'challenges', label: '🚧 Challenges'     },
  { id: 'realtime',   label: '🚀 Real-Time'      },
]

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
function DataParticle({ index }) {
  return (
    <motion.div
      className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white"
      style={{ opacity: 0.5 }}
      initial={{ left: '0%', opacity: 0 }}
      animate={{ left: ['0%', '100%'], opacity: [0, 0.6, 0.6, 0] }}
      transition={{ duration: 2.2, delay: index * 0.7, repeat: Infinity, ease: 'linear' }}
    />
  )
}

/* ─────────────────────────────────────────────
   Sub-sections
───────────────────────────────────────────── */

function PipelineTab() {
  const [activeNode, setActiveNode] = useState(null)

  return (
    <div>
      {/* Pipeline nodes row */}
      <div className="overflow-x-auto pb-4">
        <div className="flex items-center gap-0 min-w-max mx-auto justify-center">
          {pipelineStages.map((stage, i) => (
            <div key={stage.id} className="flex items-center">
              <motion.div
                className="relative flex flex-col items-center gap-1.5 p-3 rounded-2xl w-[106px] cursor-pointer"
                style={{
                  background: activeNode === stage.id ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${activeNode === stage.id ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.07)'}`,
                  backdropFilter: 'blur(10px)',
                }}
                onClick={() => setActiveNode(activeNode === stage.id ? null : stage.id)}
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                <div className="text-2xl">{stage.icon}</div>
                <div className="text-white text-[11px] font-semibold text-center leading-tight">{stage.label}</div>
                <div className="text-[#555] text-[9px] text-center">{stage.sublabel}</div>
                {activeNode === stage.id && (
                  <motion.div
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[rgba(255,255,255,0.15)] border-r border-b border-[rgba(255,255,255,0.18)]"
                    layoutId="pip-indicator"
                  />
                )}
              </motion.div>

              {i < pipelineStages.length - 1 && (
                <div className="relative w-5 h-px mx-1 bg-[rgba(255,255,255,0.12)] overflow-visible">
                  <DataParticle index={i} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {activeNode && (() => {
          const stage = pipelineStages.find(s => s.id === activeNode)
          return (
            <motion.div
              key={activeNode}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="mt-5 rounded-2xl p-6"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{stage.icon}</span>
                <div>
                  <div className="text-[#555] text-[10px] uppercase tracking-widest">{stage.badge}</div>
                  <h3 className="text-lg font-bold text-white font-display">{stage.label}</h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Description */}
                <div className="md:col-span-2 flex flex-col gap-4">
                  <p className="text-[#888] text-sm leading-relaxed">{stage.description}</p>

                  {/* Tech */}
                  <div className="p-3 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)]">
                    <div className="text-[#555] text-[10px] uppercase tracking-widest mb-1">Technology Stack</div>
                    <div className="text-[#aaa] text-xs font-mono">{stage.tech}</div>
                  </div>

                  {/* Output shape */}
                  <div className="p-3 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)]">
                    <div className="text-[#555] text-[10px] uppercase tracking-widest mb-1">Output Shape</div>
                    <div className="text-[#aaa] text-xs font-mono">{stage.output}</div>
                  </div>
                </div>

                {/* Right: Why + Challenges */}
                <div className="flex flex-col gap-4">
                  <div className="p-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] flex-1">
                    <div className="text-[#555] text-[10px] uppercase tracking-widest mb-2">Why This Matters</div>
                    <p className="text-[#888] text-xs leading-relaxed">{stage.why}</p>
                  </div>
                  <div className="p-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
                    <div className="text-[#555] text-[10px] uppercase tracking-widest mb-2">Challenges</div>
                    <ul className="space-y-1">
                      {stage.challenges.map((c, ci) => (
                        <li key={ci} className="text-[#666] text-xs flex items-start gap-1.5">
                          <span className="mt-0.5 text-[#444]">▸</span>{c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })()}
      </AnimatePresence>

      {!activeNode && (
        <p className="text-center text-[#444] text-xs mt-5">↑ Click any stage above to explore its details</p>
      )}
    </div>
  )
}

function DataFlowTab() {
  return (
    <div className="flex flex-col gap-3">
      {dataFlowSteps.map((row, i) => (
        <motion.div
          key={row.stage}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.07 }}
          className="flex items-center gap-4 p-4 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* Index badge */}
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
            style={{ background: row.color + '22', color: row.color, border: `1px solid ${row.color}44` }}
          >
            {i + 1}
          </div>

          {/* Stage name */}
          <div className="w-40 shrink-0">
            <div className="text-[#666] text-[10px] uppercase tracking-widest">Stage</div>
            <div className="text-white text-sm font-semibold">{row.stage}</div>
          </div>

          {/* Arrow */}
          <div className="text-[#333] hidden md:block">→</div>

          {/* Shape */}
          <div className="flex-1">
            <div className="text-[#666] text-[10px] uppercase tracking-widest">Tensor Shape</div>
            <code className="text-xs font-mono" style={{ color: row.color }}>{row.shape}</code>
          </div>

          {/* Example */}
          <div className="hidden lg:block w-36 text-right">
            <div className="text-[#555] text-[10px] uppercase tracking-widest">Example</div>
            <code className="text-[#777] text-xs font-mono">{row.example}</code>
          </div>
        </motion.div>
      ))}

      <p className="text-[#444] text-xs mt-2 text-center">
        Each arrow represents a transformation from raw biological signal to structured language.
      </p>
    </div>
  )
}

function ChallengesTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {challenges.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="p-5 rounded-2xl flex flex-col gap-3"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="text-3xl">{c.icon}</div>
          <div>
            <div className="text-[#555] text-[10px] uppercase tracking-widest mb-1">Problem</div>
            <div className="text-white font-semibold text-sm">{c.problem}</div>
          </div>
          <div className="h-px bg-[rgba(255,255,255,0.05)]" />
          <div>
            <div className="text-[#555] text-[10px] uppercase tracking-widest mb-1">Solution</div>
            <div className="text-[#888] text-sm leading-relaxed">{c.solution}</div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function RealTimeTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Steps */}
      <div>
        <div className="text-[#555] text-[10px] uppercase tracking-widest mb-4">Real-Time Pipeline</div>
        <div className="relative pl-6">
          {/* vertical line */}
          <div className="absolute left-2 top-0 bottom-0 w-px bg-[rgba(255,255,255,0.07)]" />
          {rtSteps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="relative mb-4 last:mb-0"
            >
              {/* dot */}
              <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white opacity-40" />
              </div>
              <div className="p-3 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)]">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">{s.icon}</span>
                  <span className="text-[#555] text-[10px] uppercase tracking-widest">{s.step}</span>
                </div>
                <div className="text-[#999] text-sm">{s.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tech stack + latency */}
      <div className="flex flex-col gap-5">
        <div>
          <div className="text-[#555] text-[10px] uppercase tracking-widest mb-3">Tech Stack</div>
          <div className="flex flex-wrap gap-2">
            {techStack.map((t, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-full text-xs font-mono text-[#aaa]"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)' }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div
          className="p-5 rounded-2xl flex flex-col gap-3"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="text-[#555] text-[10px] uppercase tracking-widest">Latency Target</div>
          <div className="text-white text-4xl font-bold font-display">&lt;300<span className="text-xl text-[#555]">ms</span></div>
          <div className="text-[#666] text-xs">End-to-end · Signal acquisition → Text rendered</div>
        </div>

        {/* System overview card */}
        <div
          className="p-5 rounded-2xl flex flex-col gap-2"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="text-[#555] text-[10px] uppercase tracking-widest mb-1">System Overview</div>
          {[
            { label: 'Input',   value: 'EEG / EMG time-series' },
            { label: 'Output',  value: 'Natural language text' },
            { label: 'Modes',   value: 'Offline Training · Real-time Inference' },
          ].map((row, i) => (
            <div key={i} className="flex justify-between text-xs gap-4">
              <span className="text-[#555]">{row.label}</span>
              <span className="text-[#888] text-right">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   Main Export
───────────────────────────────────────────── */
export default function PipelineFlowSection() {
  const [activeTab, setActiveTab] = useState('pipeline')

  return (
    <section id="pipeline" className="py-24 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          label="Interactive Pipeline"
          title="How Brain Signals Become Text"
          subtitle="A full production-grade walkthrough of the Brain-Computer Interface pipeline — from raw neural signal to readable language."
        />

        {/* Tooltip / Quick summary banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-8 p-4 rounded-2xl flex items-start gap-3"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <span className="text-xl shrink-0">🎯</span>
          <p className="text-[#777] text-sm leading-relaxed">
            <span className="text-white font-semibold">TL;DR — </span>
            Brain signals are captured, cleaned, converted into patterns, decoded by AI, and transformed into readable text — all in under 300 ms.
          </p>
        </motion.div>

        {/* Tab bar */}
        <div className="flex gap-1 mb-7 flex-wrap">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200"
              style={{
                background: activeTab === tab.id ? 'rgba(255,255,255,0.09)' : 'transparent',
                border: activeTab === tab.id ? '1px solid rgba(255,255,255,0.18)' : '1px solid rgba(255,255,255,0.06)',
                color: activeTab === tab.id ? '#fff' : '#555',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'pipeline'   && <PipelineTab />}
            {activeTab === 'dataflow'   && <DataFlowTab />}
            {activeTab === 'challenges' && <ChallengesTab />}
            {activeTab === 'realtime'   && <RealTimeTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
