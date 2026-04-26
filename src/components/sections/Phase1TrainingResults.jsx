import React from 'react';
import { motion } from 'framer-motion';

export default function Phase1TrainingResults() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#03060f]" id="training-results">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black font-display text-white mb-4"
          >
            Model <span className="gradient-text-cyan">Training Results</span>
          </motion.h2>
          <p className="text-gray-400">
            Performance metrics and evaluation data from the Logistic Regression BCI pipeline trained on the IVa dataset.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Classification Report & Accuracy */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl border border-white/5"
          >
            <h3 className="text-xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" /> Evaluation Metrics
            </h3>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-black/30 rounded-2xl p-6 border border-white/5">
                <div className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Train Accuracy</div>
                <div className="text-4xl font-display font-bold text-green-400">~91.07%</div>
              </div>
              <div className="bg-black/30 rounded-2xl p-6 border border-white/5">
                <div className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Test Accuracy</div>
                <div className="text-4xl font-display font-bold text-cyan-400">~90.5%</div>
              </div>
              <div className="bg-black/30 rounded-2xl p-6 border border-white/5">
                <div className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Cross-Validation</div>
                <div className="text-4xl font-display font-bold text-blue-400">90.2%</div>
              </div>
            </div>

            <div className="bg-black/40 rounded-xl p-4 border border-white/5 font-mono text-sm overflow-x-auto">
              <pre className="text-gray-300">
{`              precision    recall  f1-score   support

           0       0.91      0.94      0.93       34
           1       0.90      0.86      0.88       22

    accuracy                           0.91       56
   macro avg       0.91      0.90      0.91       56
weighted avg       0.91      0.91      0.91       56`}
              </pre>
            </div>
          </motion.div>

          {/* Confusion Matrix */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl border border-white/5 flex flex-col"
          >
            <h3 className="text-xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400" /> Confusion Matrix
            </h3>
            
            <div className="flex-1 flex items-center justify-center">
              <div className="relative w-full max-w-sm aspect-square">
                {/* Labels */}
                <div className="absolute -left-16 top-1/2 -translate-y-1/2 -rotate-90 text-sm text-gray-500 uppercase tracking-widest font-bold">True Label</div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-gray-500 uppercase tracking-widest font-bold">Predicted Label</div>
                
                {/* Grid */}
                <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-2">
                  <div className="bg-cyan-900/40 border border-cyan-500/20 rounded-xl flex flex-col items-center justify-center relative group">
                    <div className="text-4xl font-bold text-cyan-300">125</div>
                    <div className="text-xs text-cyan-300/50 uppercase mt-1">True Left</div>
                  </div>
                  <div className="bg-purple-900/20 border border-purple-500/10 rounded-xl flex flex-col items-center justify-center">
                    <div className="text-2xl font-bold text-gray-400">3</div>
                    <div className="text-xs text-gray-600 uppercase mt-1">False Right</div>
                  </div>
                  <div className="bg-purple-900/20 border border-purple-500/10 rounded-xl flex flex-col items-center justify-center">
                    <div className="text-2xl font-bold text-gray-400">2</div>
                    <div className="text-xs text-gray-600 uppercase mt-1">False Left</div>
                  </div>
                  <div className="bg-cyan-900/50 border border-cyan-400/30 rounded-xl flex flex-col items-center justify-center">
                    <div className="text-4xl font-bold text-cyan-400">121</div>
                    <div className="text-xs text-cyan-400/50 uppercase mt-1">True Right</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
