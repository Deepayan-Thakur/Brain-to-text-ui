import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import NeonButton from '../ui/NeonButton'

const DEMO_TEXT = "I want water"
const DEMO_STEPS = [
  { id: 1, label: 'Acquiring neural signal...', icon: '⚡', duration: 900 },
  { id: 2, label: 'Preprocessing 512 channels...', icon: '🔧', duration: 800 },
  { id: 3, label: 'Encoding with Transformer...', icon: '🔷', duration: 1000 },
  { id: 4, label: 'Computing attention weights...', icon: '🕸', duration: 900 },
  { id: 5, label: 'Beam search decoding (k=5)...', icon: '🎯', duration: 800 },
  { id: 6, label: 'Generating text output...', icon: '💬', duration: 2000 },
]

const BEAM_CANDIDATES = [
  { text: '"I want water"', logProb: -0.0821, prob: '92.1%', rank: 1 },
  { text: '"I need water"', logProb: -0.2341, prob: '79.1%', rank: 2 },
  { text: '"I want food"', logProb: -0.4102, prob: '66.4%', rank: 3 },
  { text: '"I want help"', logProb: -0.5819, prob: '55.9%', rank: 4 },
  { text: '"I need food"', logProb: -0.7205, prob: '48.7%', rank: 5 },
]

function MiniWaveform({ active }) {
  const bars = Array.from({ length: 24 }, (_, i) => i)
  return (
    <div className="flex items-center gap-0.5 h-12">
      {bars.map((i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-white"
          animate={active ? {
            height: [4, 8 + Math.random() * 32, 4],
            opacity: [0.3, 0.8, 0.3],
          } : { height: 4, opacity: 0.15 }}
          transition={{
            duration: 0.4 + Math.random() * 0.4,
            repeat: active ? Infinity : 0,
            delay: i * 0.04,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

function MiniHeatmap({ active }) {
  const cells = Array.from({ length: 48 }, (_, i) => i)
  return (
    <div className="grid gap-0.5" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
      {cells.map((i) => (
        <motion.div
          key={i}
          className="rounded-sm"
          style={{ width: 10, height: 10 }}
          animate={active ? {
            background: [
              'rgba(255,255,255,0.05)',
              `rgba(255,255,255,${0.2 + Math.random() * 0.6})`,
              'rgba(255,255,255,0.05)',
            ],
          } : { background: 'rgba(255,255,255,0.05)' }}
          transition={{
            duration: 0.6 + Math.random() * 0.6,
            repeat: active ? Infinity : 0,
            delay: i * 0.02,
          }}
        />
      ))}
    </div>
  )
}

function TypewriterText({ text, onDone }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    let i = 0
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayed(text.slice(0, i))
        i++
      } else {
        clearInterval(interval)
        setDone(true)
        onDone?.()
      }
    }, 80)
    return () => clearInterval(interval)
  }, [text])

  return (
    <span className="font-mono text-3xl md:text-4xl font-bold text-white">
      {displayed}
      {!done && <span className="animate-blink text-[#666]">|</span>}
    </span>
  )
}

export default function LiveDemoSection() {
  const [status, setStatus] = useState('idle')
  const [currentStep, setCurrentStep] = useState(-1)
  const [showText, setShowText] = useState(false)
  const [showBeam, setShowBeam] = useState(false)
  const timeoutsRef = useRef([])

  const clearAll = () => {
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []
  }

  const runDemo = () => {
    clearAll()
    setStatus('running')
    setCurrentStep(0)
    setShowText(false)
    setShowBeam(false)

    let elapsed = 0
    DEMO_STEPS.forEach((step, i) => {
      const t1 = setTimeout(() => setCurrentStep(i), elapsed)
      timeoutsRef.current.push(t1)
      elapsed += step.duration
    })

    const t2 = setTimeout(() => setShowText(true), elapsed)
    timeoutsRef.current.push(t2)

    const t3 = setTimeout(() => {
      setShowBeam(true)
      setStatus('done')
    }, elapsed + 2200)
    timeoutsRef.current.push(t3)
  }

  const resetDemo = () => {
    clearAll()
    setStatus('idle')
    setCurrentStep(-1)
    setShowText(false)
    setShowBeam(false)
  }

  return (
    <section id="demo" className="py-24 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          label="Live Demo Simulation"
          title="Generate Text from Brain Signal"
          subtitle="Watch the complete neural decoding pipeline in action — from raw signal to text output."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Pipeline */}
          <div className="flex flex-col gap-4">
            <div className="flex gap-3">
              <NeonButton
                id="demo-generate-btn"
                variant="solid"
                onClick={runDemo}
                disabled={status === 'running'}
                className="flex-1 justify-center"
              >
                {status === 'running' ? 'Processing...' : status === 'done' ? '↺ Run Again' : 'Generate Text'}
              </NeonButton>
              {status !== 'idle' && (
                <NeonButton variant="cyan" onClick={resetDemo}>Reset</NeonButton>
              )}
            </div>

            <div className="glass rounded-2xl p-4 flex flex-col gap-2">
              {DEMO_STEPS.map((step, i) => {
                const isActive = currentStep === i && status === 'running'
                const isDone = currentStep > i || status === 'done'
                return (
                  <motion.div
                    key={step.id}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                      isActive ? 'bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.15)]' :
                      isDone ? 'bg-[rgba(255,255,255,0.02)]' : 'opacity-30'
                    }`}
                  >
                    <div className="text-xl opacity-80">{isDone ? '✓' : step.icon}</div>
                    <div className="flex-1">
                      <div className={`text-[10px] uppercase tracking-widest font-medium ${isActive ? 'text-white' : isDone ? 'text-[#888]' : 'text-[#555]'}`}>
                        Step {step.id}
                      </div>
                      <div className={`text-xs ${isActive ? 'text-[#ddd]' : isDone ? 'text-[#666]' : 'text-[#444]'}`}>
                        {step.label}
                      </div>
                    </div>
                    {isActive && (
                      <motion.div
                        className="w-1.5 h-1.5 rounded-full bg-white"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                      />
                    )}
                  </motion.div>
                )
              })}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="glass rounded-xl p-3 border border-[rgba(255,255,255,0.05)]">
                <div className="text-[10px] uppercase tracking-widest text-[#555] mb-2">EEG Signal</div>
                <MiniWaveform active={status === 'running' && currentStep <= 1} />
              </div>
              <div className="glass rounded-xl p-3 border border-[rgba(255,255,255,0.05)]">
                <div className="text-[10px] uppercase tracking-widest text-[#555] mb-2">Neural Heatmap</div>
                <MiniHeatmap active={status === 'running' && currentStep >= 1 && currentStep <= 3} />
              </div>
            </div>
          </div>

          {/* Right: Output */}
          <div className="flex flex-col gap-4">
            <div className="glass rounded-2xl p-6 flex flex-col gap-4 min-h-[220px] justify-center">
              <div className="text-[#666] text-xs uppercase tracking-widest">Neural Decoded Output</div>
              <div className="min-h-[60px] flex flex-col justify-center">
                {status === 'idle' && (
                  <span className="text-[#444] text-lg font-mono">Awaiting neural input...</span>
                )}
                {status === 'running' && !showText && currentStep >= 0 && (
                  <motion.span
                    className="text-[#666] text-lg font-mono"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    Decoding array...
                  </motion.span>
                )}
                {showText && <TypewriterText text={DEMO_TEXT} />}
              </div>
              {showText && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-wrap gap-4 pt-4 mt-2 border-t border-[rgba(255,255,255,0.06)]"
                >
                  <div className="text-[10px] uppercase tracking-widest text-[#555]">Confidence <span className="text-white font-mono ml-1 text-xs">92.1%</span></div>
                  <div className="text-[10px] uppercase tracking-widest text-[#555]">CER <span className="text-[#aaa] font-mono ml-1 text-xs">21.53%</span></div>
                  <div className="text-[10px] uppercase tracking-widest text-[#555]">Tokens <span className="text-[#888] font-mono ml-1 text-xs">3</span></div>
                  <div className="text-[10px] uppercase tracking-widest text-[#555]">Latency <span className="text-[#888] font-mono ml-1 text-xs">47ms</span></div>
                </motion.div>
              )}
            </div>

            <AnimatePresence>
              {showBeam && (
                <motion.div
                  className="glass rounded-2xl p-4"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="text-[#666] text-[10px] uppercase tracking-widest mb-3">Beam Search Iterations</div>
                  <div className="flex flex-col gap-1">
                    {BEAM_CANDIDATES.map((cand, i) => (
                      <motion.div
                        key={cand.rank}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className={`flex items-center gap-3 p-2.5 rounded-xl border transition-colors ${
                          i === 0 ? 'border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.04)]' : 'border-[rgba(255,255,255,0.03)]'
                        }`}
                      >
                        <span className={`text-[10px] font-mono w-4 bg-[rgba(255,255,255,0.06)] text-center rounded text-[#aaa]`}>
                          {cand.rank}
                        </span>
                        <span className={`text-xs font-mono flex-1 ${i === 0 ? 'text-white' : 'text-[#888]'}`}>{cand.text}</span>
                        <span className="text-[10px] font-mono text-[#555]">{cand.logProb}</span>
                        <span className={`text-[10px] font-mono ${i === 0 ? 'text-[#aaa]' : 'text-[#555]'}`}>{cand.prob}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
