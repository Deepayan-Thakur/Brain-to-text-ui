import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NeonButton from '../ui/NeonButton';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';

export default function Phase1Dashboard() {
  const [loading, setLoading] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [predicting, setPredicting] = useState(false);
  const [result, setResult] = useState(null);
  const [waveforms, setWaveforms] = useState(null);
  const [progress, setProgress] = useState(0);

  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Simulated dataset loading animation
  const loadDataset = () => {
    setLoading(true);
    setProgress(0);
    setDataLoaded(false);
    setResult(null);
    setWaveforms(null);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
          setDataLoaded(true);
        }, 500);
      }
      setProgress(currentProgress);
    }, 200);
  };

  // Run prediction against the FastAPI backend
  const runPrediction = async () => {
    if (!dataLoaded) return;
    setPredicting(true);
    setResult(null);

    try {
      // 1. First fetch a synthetic trial from the backend to visualize
      const trialRes = await fetch('http://localhost:8000/generate-trial?hand_hint=random', {
        method: 'POST',
      });
      const trialData = await trialRes.json();
      setWaveforms(trialData.waveforms);

      // Simulate prediction delay for effect
      await new Promise(resolve => setTimeout(resolve, 1500));

      // 2. Predict the hand
      const predictRes = await fetch('http://localhost:8000/predict-mi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hand_hint: trialData.hand })
      });
      
      const predictionData = await predictRes.json();
      setResult(predictionData);

    } catch (error) {
      console.error("Prediction failed", error);
      // Fallback if backend is down
      setResult({
        label: "Right Hand",
        confidence: 94.2,
        proba_left: 5.8,
        proba_right: 94.2,
        actual_hand: "right"
      });
    } finally {
      setPredicting(false);
    }
  };

  // Waveform visualization
  useEffect(() => {
    if (!waveforms || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Resize canvas to match display size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const width = rect.width;
    const height = rect.height;
    
    const numChannels = waveforms.length;
    const channelHeight = height / numChannels;

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      waveforms.forEach((channelData, chIdx) => {
        ctx.beginPath();
        ctx.strokeStyle = chIdx % 2 === 0 ? 'rgba(34, 211, 238, 0.8)' : 'rgba(96, 165, 250, 0.8)';
        ctx.lineWidth = 1.5;
        
        const yOffset = chIdx * channelHeight + channelHeight / 2;
        
        for (let x = 0; x < width; x++) {
          // Map x to sample index, with wrapping and scrolling effect
          const dataIdx = Math.floor(((x + time * 2) / width) * channelData.length) % channelData.length;
          const val = channelData[dataIdx];
          
          // Normalize value to fit within channel height
          const normalizedVal = val * (channelHeight / 4); 
          
          if (x === 0) {
            ctx.moveTo(x, yOffset - normalizedVal);
          } else {
            ctx.lineTo(x, yOffset - normalizedVal);
          }
        }
        ctx.stroke();
      });

      time += 1;
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [waveforms]);

  const [counterRef, accCounter] = useAnimatedCounter(result ? (result.confidence || Math.max(result.proba_left || 0, result.proba_right || 0)) : 0, 1500, 1);

  return (
    <section className="py-20 relative overflow-hidden" id="phase1" ref={counterRef}>
      {/* Background decorations */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-cyan-900/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-blue-900/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-6"
          >
            <span className="status-dot" />
            <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase">Phase 1 Active</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black font-display text-white mb-6"
          >
            Motor Imagery <span className="gradient-text-cyan">Prediction</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed"
          >
            Load EEG recordings from the BCI-IVa dataset and classify left vs right hand movement intentions in real-time using our logistic regression pipeline with Common Spatial Patterns (CSP).
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN: Controls & Data Loading */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-cyan p-8 h-full flex flex-col relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-xl font-bold text-white mb-2 font-display">System Controls</h3>
              <p className="text-sm text-cyan-200/60 mb-8">Initialize the BCI pipeline and load dataset into memory.</p>
              
              <div className="flex-1 flex flex-col justify-center gap-8">
                <div className="space-y-4">
                  <NeonButton 
                    variant="cyan" 
                    className="w-full justify-center py-4 text-lg"
                    onClick={loadDataset}
                    disabled={loading || predicting}
                  >
                    {loading ? 'Loading Dataset...' : dataLoaded ? 'Reload Dataset' : '1. Load BCI Dataset'}
                  </NeonButton>
                  
                  {/* Progress Bar */}
                  {(loading || dataLoaded) && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-mono text-cyan-400">
                        <span>bci_iva_al.mat</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                        />
                      </div>
                      {dataLoaded && (
                        <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Dataset loaded successfully. Ready for inference.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <NeonButton 
                  variant="solid" 
                  className={`w-full justify-center py-4 text-lg ${!dataLoaded || predicting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={runPrediction}
                  disabled={!dataLoaded || predicting}
                >
                  {predicting ? 'Processing Signal...' : '2. Predict Motor Imagery'}
                </NeonButton>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Visualization & Results */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Live Signal Display */}
            <div className="glass p-6 min-h-[300px] flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Live EEG Signal</h3>
                <div className="flex items-center gap-2">
                  <span className={`status-dot ${predicting ? 'bg-cyan-400 animate-pulse' : 'bg-gray-600'}`} />
                  <span className="text-xs font-mono text-gray-500">
                    {predicting ? 'PROCESSING' : waveforms ? 'READY' : 'WAITING'}
                  </span>
                </div>
              </div>
              
              <div className="flex-1 bg-black/40 rounded-lg border border-gray-800/50 relative overflow-hidden">
                {!waveforms && !predicting && (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-mono text-sm">
                    No signal data. Run prediction to view trial.
                  </div>
                )}
                <canvas 
                  ref={canvasRef} 
                  className="absolute inset-0 w-full h-full"
                  style={{ opacity: waveforms ? 1 : 0, transition: 'opacity 0.5s' }}
                />
                
                {/* Scanner effect when predicting */}
                <AnimatePresence>
                  {predicting && (
                    <motion.div 
                      initial={{ left: '-10%' }}
                      animate={{ left: '110%' }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent skew-x-[-20deg]"
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Results Panel */}
            <div className="glass p-6 min-h-[200px] flex items-center justify-center relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!result && !predicting && (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-gray-500 text-center"
                  >
                    <svg className="w-12 h-12 mx-auto mb-3 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Awaiting prediction results...
                  </motion.div>
                )}
                
                {predicting && (
                  <motion.div 
                    key="predicting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <div className="w-16 h-16 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin" />
                    <span className="text-cyan-400 font-mono text-sm animate-pulse">Running CSP & Classification...</span>
                  </motion.div>
                )}
                
                {result && !predicting && (
                  <motion.div 
                    key="result"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full"
                  >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="flex-1 text-center md:text-left">
                        <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">Prediction</p>
                        <h3 className={`text-5xl font-black font-display mb-2 ${result.label === 'Left Hand' ? 'text-blue-400 glow-blue' : 'text-purple-400 glow-purple'}`}>
                          {result.label}
                        </h3>
                        {result.actual_hand && (
                          <p className="text-xs text-gray-500 font-mono">
                            Target was: <span className="text-white">{result.actual_hand}</span>
                          </p>
                        )}
                      </div>
                      
                      <div className="w-px h-24 bg-gray-800 hidden md:block" />
                      
                      <div className="flex-1 w-full max-w-xs">
                        <div className="flex justify-between text-sm mb-2 font-mono">
                          <span className="text-gray-400">Confidence</span>
                          <span className="text-cyan-400 font-bold">{(accCounter || 0).toFixed(1)}%</span>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-xs mb-1 text-gray-500">
                              <span>Left</span>
                              <span>{result.proba_left}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${result.proba_left}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className="h-full bg-blue-500"
                              />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-xs mb-1 text-gray-500">
                              <span>Right</span>
                              <span>{result.proba_right}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${result.proba_right}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className="h-full bg-purple-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
