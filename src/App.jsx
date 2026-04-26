import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/ui/Navbar'
import HeroSection from './components/sections/HeroSection'
import Phase1PipelineSection from './components/sections/Phase1PipelineSection'
import Phase1TrainingResults from './components/sections/Phase1TrainingResults'
import Phase1Dashboard from './components/sections/Phase1Dashboard'

// Phase 2 components
import LiveSignalSection from './components/sections/LiveSignalSection'
import PhaseComparisonSection from './components/sections/PhaseComparisonSection'
import PipelineFlowSection from './components/sections/PipelineFlowSection'
import TransformerSection from './components/sections/TransformerSection'
import TrainingDashboardSection from './components/sections/TrainingDashboardSection'
import LiveDemoSection from './components/sections/LiveDemoSection'
import ResultsPanel from './components/sections/ResultsPanel'
import ImpactSection from './components/sections/ImpactSection'

export default function App() {
  const [activePhase, setActivePhase] = useState(1); // 1 = Motor Imagery, 2 = Brain-to-Text

  return (
    <div className="min-h-screen text-white bg-[#03060f]">
      <Navbar />
      
      <main className="pt-16">
        {/* Phase Toggle Switch (Sticky) */}
        <div className="sticky top-20 z-40 flex justify-center mb-8 pointer-events-none">
          <div className="pointer-events-auto glass p-1.5 flex gap-1 rounded-xl shadow-2xl shadow-cyan-900/20">
            <button 
              onClick={() => setActivePhase(1)}
              className={`phase-tab ${activePhase === 1 ? 'phase-tab-active-1' : 'phase-tab-inactive'}`}
            >
              Phase 1: Motor Imagery
            </button>
            <button 
              onClick={() => setActivePhase(2)}
              className={`phase-tab ${activePhase === 2 ? 'phase-tab-active-2' : 'phase-tab-inactive'}`}
            >
              Phase 2: Brain-to-Text
            </button>
          </div>
        </div>

        {/* Dynamic Content Switching */}
        <AnimatePresence mode="wait">
          {activePhase === 1 && (
            <motion.div
              key="phase1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <HeroSection phase={1} />
              <Phase1PipelineSection />
              <Phase1TrainingResults />
              <Phase1Dashboard />
            </motion.div>
          )}

          {activePhase === 2 && (
            <motion.div
              key="phase2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="legacy-phase"
            >
              <HeroSection phase={2} />
              <LiveSignalSection />
              <PhaseComparisonSection />
              <PipelineFlowSection />
              <TransformerSection />
              <TrainingDashboardSection />
              <LiveDemoSection />
              <ResultsPanel />
              <ImpactSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
