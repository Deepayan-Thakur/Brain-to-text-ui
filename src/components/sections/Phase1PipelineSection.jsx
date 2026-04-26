import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

export default function Phase1PipelineSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: 'Raw EEG Acquisition',
      desc: '118-channel EEG signals are captured from the motor cortex during left/right hand imagery tasks.',
      icon: (
        <svg className="w-8 h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Bandpass Filtering',
      desc: 'Signals are filtered into Mu (7-13 Hz) and Beta (13-30 Hz) bands to isolate motor movement frequencies.',
      icon: (
        <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'CSP Spatial Filter',
      desc: 'Common Spatial Patterns (CSP) maximizes the variance difference between left and right hand signals.',
      icon: (
        <svg className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Log-Variance Features',
      desc: 'The spatially filtered signals are transformed into log-variance features to stabilize the variance.',
      icon: (
        <svg className="w-8 h-8 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      id: 5,
      title: 'Logistic Regression',
      desc: 'A tuned Logistic Regression classifier processes the feature vector to predict the motor imagery intent.',
      icon: (
        <svg className="w-8 h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [steps.length]);

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="phase1-pipeline" className="py-32 relative overflow-hidden bg-[#02040a]" ref={containerRef}>
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-900/50 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black font-display text-white mb-6"
          >
            Motor Imagery <span className="gradient-text-cyan">Architecture</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            A high-performance pipeline extracting spatial variance from multi-channel EEG signals.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Animated Flow Visualization */}
          <div className="relative h-[500px] rounded-2xl border border-gray-800/50 bg-black/40 overflow-hidden flex items-center justify-center p-8">
            <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
            
            {/* Dynamic visual representation based on active step */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full h-full flex flex-col items-center justify-center"
              >
                <div className="w-24 h-24 mb-6 rounded-full bg-cyan-900/30 border border-cyan-500/30 flex items-center justify-center glow-cyan">
                  {steps[activeStep].icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 font-display text-center">{steps[activeStep].title}</h3>
                
                {/* Abstract Data Flow Animation */}
                <div className="w-full max-w-md h-32 relative mt-8">
                  {activeStep === 0 && (
                    <div className="absolute inset-0 flex flex-col justify-around">
                      {[...Array(5)].map((_, i) => (
                        <motion.div 
                          key={i}
                          className="h-px bg-cyan-500/50 w-full"
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{ scaleX: 1, opacity: Math.random() * 0.5 + 0.5 }}
                          transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: i * 0.1 }}
                        />
                      ))}
                    </div>
                  )}
                  {activeStep === 1 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div 
                        className="w-full h-16 border-y-2 border-blue-500/50 bg-blue-500/10"
                        animate={{ height: ["4rem", "2rem", "4rem"] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                  )}
                  {activeStep === 2 && (
                    <div className="absolute inset-0 flex justify-between items-center px-8">
                      <div className="w-16 h-16 rounded-full border border-purple-500/50 animate-ping" />
                      <div className="w-16 h-16 rounded-full border border-purple-500/50 animate-ping" style={{ animationDelay: '0.5s' }} />
                    </div>
                  )}
                  {activeStep === 3 && (
                    <div className="absolute inset-0 flex items-end justify-around gap-2 pb-4">
                      {[...Array(8)].map((_, i) => (
                        <motion.div 
                          key={i}
                          className="w-4 bg-pink-500/60 rounded-t"
                          initial={{ height: "10%" }}
                          animate={{ height: `${Math.random() * 80 + 20}%` }}
                          transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
                        />
                      ))}
                    </div>
                  )}
                  {activeStep === 4 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-full h-full" viewBox="0 0 200 100">
                        <motion.path
                          d="M 20 80 Q 100 80 100 50 T 180 20"
                          fill="none"
                          stroke="rgba(34,211,238,0.8)"
                          strokeWidth="4"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Steps List */}
          <div className="flex flex-col gap-6 relative">
            <div className="absolute left-6 top-6 bottom-6 w-px bg-gray-800" />
            
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              const isPast = index < activeStep;
              
              return (
                <div 
                  key={step.id} 
                  className="relative pl-16 cursor-pointer group"
                  onClick={() => setActiveStep(index)}
                >
                  <div className={`absolute left-[23px] top-4 w-3 h-3 rounded-full -translate-x-1/2 transition-all duration-300 ${
                    isActive ? 'bg-cyan-400 shadow-[0_0_12px_#22d3ee] scale-125' : 
                    isPast ? 'bg-cyan-900 border border-cyan-700' : 'bg-gray-800'
                  }`} />
                  
                  <div className={`p-5 rounded-xl border transition-all duration-300 ${
                    isActive ? 'bg-cyan-900/10 border-cyan-500/30 glow-cyan' : 'bg-transparent border-transparent hover:border-gray-800'
                  }`}>
                    <h4 className={`text-lg font-bold font-display mb-1 transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'}`}>
                      {step.title}
                    </h4>
                    <p className={`text-sm transition-colors ${isActive ? 'text-cyan-100/70' : 'text-gray-600'}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
