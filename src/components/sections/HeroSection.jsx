import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import NeonButton from '../ui/NeonButton'

function BrainViz() {
  const svgRef = useRef(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const circles = svg.querySelectorAll('.neuron')
    const lines = svg.querySelectorAll('.synapse')
    let t = 0
    let animId

    const animate = () => {
      t += 0.02
      circles.forEach((c, i) => {
        const phase = i * 0.7
        const r = 3.5 + Math.sin(t + phase) * 2
        const opacity = 0.3 + Math.sin(t * 1.3 + phase) * 0.4
        c.setAttribute('r', r)
        c.style.opacity = opacity
      })
      lines.forEach((l, i) => {
        const opacity = 0.06 + Math.abs(Math.sin(t * 0.9 + i * 0.4)) * 0.22
        l.style.opacity = opacity
      })
      animId = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(animId)
  }, [])

  const neurons = [
    { cx: 200, cy: 150 }, { cx: 280, cy: 110 }, { cx: 350, cy: 140 },
    { cx: 160, cy: 220 }, { cx: 240, cy: 200 }, { cx: 320, cy: 190 },
    { cx: 390, cy: 170 }, { cx: 180, cy: 290 }, { cx: 260, cy: 270 },
    { cx: 340, cy: 255 }, { cx: 420, cy: 230 }, { cx: 210, cy: 350 },
    { cx: 300, cy: 330 }, { cx: 370, cy: 310 }, { cx: 440, cy: 280 },
    { cx: 150, cy: 360 }, { cx: 230, cy: 400 }, { cx: 310, cy: 380 },
    { cx: 460, cy: 200 }, { cx: 130, cy: 170 },
  ]

  const synapses = [
    [0,1],[1,2],[2,6],[0,3],[1,4],[2,5],[3,4],[4,5],[5,6],
    [3,7],[4,8],[5,9],[6,10],[7,8],[8,9],[9,10],[7,11],[8,12],
    [9,13],[10,14],[11,12],[12,13],[13,14],[11,15],[12,16],[13,17],
    [0,4],[2,9],[5,12],[6,18],[1,19],
  ]

  return (
    <div className="relative w-full max-w-[580px] mx-auto">
      {/* Subtle ring animation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-72 h-72 rounded-full border border-[rgba(255,255,255,0.04)] animate-ping" style={{ animationDuration: '5s' }} />
        <div className="absolute w-56 h-56 rounded-full border border-[rgba(255,255,255,0.03)] animate-ping" style={{ animationDuration: '7s' }} />
      </div>

      <svg
        ref={svgRef}
        viewBox="0 80 600 400"
        className="w-full"
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Brain outline */}
        <path
          d="M 170 200 C 150 160 160 120 200 110 C 230 100 260 115 280 108 C 310 98 345 105 370 125 C 400 148 415 170 420 200 C 430 235 425 265 415 290 C 400 320 380 340 355 355 C 330 370 300 375 270 368 C 245 362 220 350 200 330 C 178 308 168 280 170 250 Z"
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1.5"
        />

        {/* Corpus callosum */}
        <path
          d="M 220 250 Q 295 240 370 250"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Cortical folds */}
        {[
          'M 185 220 Q 210 210 235 225',
          'M 230 175 Q 255 165 280 180',
          'M 320 160 Q 350 150 375 165',
          'M 390 210 Q 405 230 395 255',
          'M 200 310 Q 225 325 255 315',
          'M 310 340 Q 340 350 365 335',
        ].map((d, i) => (
          <path key={i} d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        ))}

        {/* Synapses */}
        {synapses.map(([a, b], i) => (
          <line
            key={i}
            className="synapse"
            x1={neurons[a].cx} y1={neurons[a].cy}
            x2={neurons[b].cx} y2={neurons[b].cy}
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="0.7"
          />
        ))}

        {/* Neurons */}
        {neurons.map((n, i) => (
          <circle
            key={i}
            className="neuron"
            cx={n.cx} cy={n.cy} r={3.5}
            fill="rgba(255,255,255,0.85)"
            filter="url(#glow)"
          />
        ))}

        {/* Signal output */}
        <motion.line
          x1="420" y1="230" x2="530" y2="230"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.8, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <text x="536" y="234" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="JetBrains Mono, monospace">→ Text</text>
      </svg>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Very subtle radial gradient bg */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)] pointer-events-none" />

      <div className="section-container relative z-10 py-24 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 text-[#777] text-xs font-medium uppercase tracking-[0.2em] px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]">
                <span className="status-dot" />
                Neural AI Research · Phase 2 Active
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black font-display leading-[1.1] text-white"
            >
              Brain-to-Text
              <br />
              <span className="text-[#aaa]">Communication</span>
              <br />
              System
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#666] text-lg leading-relaxed max-w-lg"
            >
              Decoding Thoughts into Language — using a Transformer-based deep learning model that converts intracortical neural signals into full text sentences with{' '}
              <span className="text-[#bbb] font-medium">98.23% accuracy</span>.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-6"
            >
              {[
                { label: 'Accuracy', value: '98.23%' },
                { label: 'CER', value: '21.53%' },
                { label: 'Channels', value: '512' },
                { label: 'Parameters', value: '~30M' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold font-display text-white">{s.value}</div>
                  <div className="text-[#555] text-xs uppercase tracking-widest">{s.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <NeonButton variant="solid" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })} id="hero-demo-btn">
                ⚡ Watch Live Demo
              </NeonButton>
              <NeonButton variant="cyan" onClick={() => document.getElementById('pipeline')?.scrollIntoView({ behavior: 'smooth' })} id="hero-explore-btn">
                Explore Pipeline
              </NeonButton>
            </motion.div>
          </div>

          {/* Right: Brain */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="relative flex items-center justify-center"
          >
            <BrainViz />
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#444] text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-[rgba(255,255,255,0.3)] to-transparent"
        />
      </motion.div>
    </section>
  )
}
