import Navbar from './components/ui/Navbar'
import HeroSection from './components/sections/HeroSection'
import LiveSignalSection from './components/sections/LiveSignalSection'
import PhaseComparisonSection from './components/sections/PhaseComparisonSection'
import PipelineFlowSection from './components/sections/PipelineFlowSection'
import TransformerSection from './components/sections/TransformerSection'
import TrainingDashboardSection from './components/sections/TrainingDashboardSection'
import LiveDemoSection from './components/sections/LiveDemoSection'
import ResultsPanel from './components/sections/ResultsPanel'
import ImpactSection from './components/sections/ImpactSection'

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#050510' }}>
      <Navbar />
      <main>
        <HeroSection />
        <LiveSignalSection />
        <PhaseComparisonSection />
        <PipelineFlowSection />
        <TransformerSection />
        <TrainingDashboardSection />
        <LiveDemoSection />
        <ResultsPanel />
        <ImpactSection />
      </main>
    </div>
  )
}
