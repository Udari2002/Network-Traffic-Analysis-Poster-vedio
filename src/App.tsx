import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CyberInfographic } from './pages/CyberInfographic';
import { CyberPresentation } from './pages/CyberPresentation';
import { Play, FileText, ArrowRight } from 'lucide-react';

export function App() {
  const [mode, setMode] = useState<'menu' | 'static' | 'presentation'>('menu');

  if (mode === 'static') {
    return <CyberInfographic />;
  }

  if (mode === 'presentation') {
    return <CyberPresentation />;
  }

  // Mode selection menu
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-cyan-400 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0 
            }}
            animate={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: [0, 1, 0] 
            }}
            transition={{ 
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3 
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-blue-400 drop-shadow-[0_0_20px_rgba(0,153,255,0.5)]"
        >
          NETWORK TRAFFIC ANALYSIS
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-xl md:text-2xl text-gray-300 mb-16 font-light"
        >
          Choose your viewing experience
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Presentation Mode */}
          <motion.button
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            onClick={() => setMode('presentation')}
            className="group relative bg-gradient-to-br from-cyan-600/20 to-blue-700/20 border border-cyan-500/30 rounded-xl p-8 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:scale-105"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 p-4 bg-cyan-500/20 rounded-full group-hover:bg-cyan-500/30 transition-colors">
                <Play size={32} className="text-cyan-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-100 transition-colors">
                Video Presentation
              </h2>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Auto-playing slideshow with smooth transitions and controls. Perfect for presentations and demos.
              </p>
              <div className="flex items-center text-cyan-400 font-medium group-hover:translate-x-1 transition-transform">
                Start Presentation <ArrowRight size={16} className="ml-2" />
              </div>
            </div>
          </motion.button>

          {/* Static Infographic Mode */}
          <motion.button
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            onClick={() => setMode('static')}
            className="group relative bg-gradient-to-br from-purple-600/20 to-indigo-700/20 border border-purple-500/30 rounded-xl p-8 hover:border-purple-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:scale-105"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 p-4 bg-purple-500/20 rounded-full group-hover:bg-purple-500/30 transition-colors">
                <FileText size={32} className="text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-100 transition-colors">
                Static Infographic
              </h2>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Scrollable poster view with all content visible. Ideal for detailed exploration and reference.
              </p>
              <div className="flex items-center text-purple-400 font-medium group-hover:translate-x-1 transition-transform">
                View Infographic <ArrowRight size={16} className="ml-2" />
              </div>
            </div>
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 text-gray-400 text-sm"
        >
          <p className="mb-2">✨ New: Interactive video presentation mode with auto-play controls</p>
          <p>📊 Classic: Full infographic view for comprehensive analysis</p>
        </motion.div>
      </div>
    </div>
  );
}