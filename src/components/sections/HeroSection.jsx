import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import NeonButton from '../ui/NeonButton'

function BrainViz({ phase = 1 }) {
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
        const p = i * 0.7
        const r = 3.5 + Math.sin(t + p) * 2
        const opacity = 0.3 + Math.sin(t * 1.3 + p) * 0.4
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

  // Nodes for brain-like structure
  const nodes = [
    [50, 20], [30, 40], [70, 40], [20, 70], [50, 60], [80, 70], [35, 90], [65, 90]
  ]

  // Color mapping based on phase
  const glowColor = phase === 1 ? '#22d3ee' : '#a855f7'
  const filterId = phase === 1 ? 'glow-cyan' : 'glow-purple'

  return (
    <div className="relative w-full aspect-square max-w-[400px] mx-auto">
      <svg ref={svgRef} viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        <defs>
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-purple" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Synapses (Connections) */}
        <g stroke={glowColor} strokeWidth="0.5" className="synapse">
          {nodes.map((n1, i) => 
            nodes.map((n2, j) => {
              if (i < j) {
                // Only connect some nodes
                if (Math.hypot(n1[0]-n2[0], n1[1]-n2[1]) < 45) {
                  return <line key={`${i}-${j}`} x1={n1[0]} y1={n1[1]} x2={n2[0]} y2={n2[1]} />
                }
              }
              return null
            })
          )}
        </g>

        {/* Neurons */}
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n[0]}
            cy={n[1]}
            r="3"
            fill={glowColor}
            className="neuron"
            filter={`url(#${filterId})`}
          />
        ))}

        {/* Floating Data Packets (Static fallback to avoid framer-motion SVG parsing issues) */}
        <circle
          cx={nodes[0][0]} cy={nodes[0][1]} r="1.5" fill="#fff"
          filter={`url(#${filterId})`}
          className="packet"
        >
          <animate attributeName="cx" values={`${nodes[0][0]};${nodes[4][0]};${nodes[6][0]};${nodes[0][0]}`} dur="3s" repeatCount="indefinite" />
          <animate attributeName="cy" values={`${nodes[0][1]};${nodes[4][1]};${nodes[6][1]};${nodes[0][1]}`} dur="3s" repeatCount="indefinite" />
        </circle>
        
        <circle
          cx={nodes[2][0]} cy={nodes[2][1]} r="1.5" fill="#fff"
          filter={`url(#${filterId})`}
          className="packet"
        >
          <animate attributeName="cx" values={`${nodes[2][0]};${nodes[5][0]};${nodes[7][0]};${nodes[2][0]}`} dur="4s" repeatCount="indefinite" />
          <animate attributeName="cy" values={`${nodes[2][1]};${nodes[5][1]};${nodes[7][1]};${nodes[2][1]}`} dur="4s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}

export default function HeroSection({ phase = 1 }) {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden" id="hero">
      {/* Backgrounds */}
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_top,${phase === 1 ? 'rgba(34,211,238,0.15)' : 'rgba(168,85,247,0.15)'},transparent_50%)] pointer-events-none`} />
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="max-w-2xl">
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-6 backdrop-blur-md ${
                phase === 1 ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' : 'bg-purple-500/10 border-purple-500/30 text-purple-400'
              }`}
            >
              <span className={`w-2 h-2 rounded-full animate-pulse ${phase === 1 ? 'bg-cyan-400 glow-cyan' : 'bg-purple-400 glow-purple'}`} />
              <span className="text-sm font-medium tracking-wider uppercase">
                {phase === 1 ? 'Live Motor Imagery Detection' : 'Live Brain-to-Text System'}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black font-display tracking-tight leading-[1.1] mb-6"
            >
              {phase === 1 ? (
                <>
                  Decoding <span className="gradient-text-cyan">Movement</span><br />
                  <span className="text-gray-400">from Brainwaves</span>
                </>
              ) : (
                <>
                  Thoughts into <br/>
                  <span className="gradient-text-purple">Words</span> in <br/>
                  <span className="text-gray-400">Milliseconds</span>
                </>
              )}
            </motion.h1>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed"
            >
              {phase === 1 
                ? "Utilizing a custom BCI pipeline with Common Spatial Patterns and Bandpower features to predict left vs right hand motor imagery intents in real-time."
                : "Advanced non-invasive Neural Interface powered by Transformer models. Translating complex EEG patterns into natural language."}
            </motion.p>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex gap-8 mb-12"
            >
              <div>
                <p className={`text-3xl font-bold font-display ${phase === 1 ? 'text-cyan-400' : 'text-purple-400'}`}>
                  {phase === 1 ? '118' : '98.2%'}
                </p>
                <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">
                  {phase === 1 ? 'EEG Channels' : 'Accuracy'}
                </p>
              </div>
              <div className="w-px bg-gray-800" />
              <div>
                <p className={`text-3xl font-bold font-display ${phase === 1 ? 'text-cyan-400' : 'text-purple-400'}`}>
                  {phase === 1 ? '3.5s' : '<100ms'}
                </p>
                <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">
                  {phase === 1 ? 'Trial Duration' : 'Latency'}
                </p>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <NeonButton variant="solid" onClick={() => {
                  const target = phase === 1 ? 'phase1' : 'demo';
                  const el = document.getElementById(target);
                  el?.scrollIntoView({ behavior: 'smooth' })
                }} id="hero-demo-btn">
                ⚡ Watch Live Demo
              </NeonButton>
              <NeonButton variant="cyan" onClick={() => {
                  const target = phase === 1 ? 'phase1-pipeline' : 'pipeline';
                  const el = document.getElementById(target);
                  el?.scrollIntoView({ behavior: 'smooth' })
                }} id="hero-explore-btn">
                Explore Pipeline
              </NeonButton>
            </motion.div>
          </div>

          {/* Right Visualizer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none opacity-50 ${phase === 1 ? 'bg-cyan-600/30' : 'bg-purple-600/30'}`} />
            
            <div className="relative z-10 glass p-8 rounded-3xl border border-white/10 backdrop-blur-xl">
              <BrainViz phase={phase} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
