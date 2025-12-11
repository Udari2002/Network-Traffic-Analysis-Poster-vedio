import React from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, ArrowDown, ServerCrash, ShieldAlert } from 'lucide-react';
import { CyberCard } from './ui/CyberCard';
export function AttackVisualization() {
  return <div className="py-16 relative overflow-hidden">
      {/* Background Warning Pulse */}
      <div className="absolute inset-0 bg-neon-red/5 animate-pulse pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex items-center justify-center gap-4 mb-12">
          <AlertOctagon className="text-neon-red animate-pulse" size={48} />
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
            DoS ATTACK{' '}
            <span className="text-neon-red text-glow-red">SIMULATION</span>
          </h2>
          <AlertOctagon className="text-neon-red animate-pulse" size={48} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Attacker Column */}
          <CyberCard glowColor="red" className="flex flex-col items-center text-center h-full justify-center border-neon-red">
            <div className="relative">
              <ShieldAlert size={80} className="text-neon-red mb-4" />
              <motion.div className="absolute inset-0 bg-neon-red rounded-full blur-xl opacity-20" animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.5, 0.2]
            }} transition={{
              duration: 1,
              repeat: Infinity
            }} />
            </div>
            <h3 className="text-2xl font-bold text-neon-red mb-2">ATTACKER</h3>
            <p className="font-mono text-sm text-gray-400 mb-4">
              IP: 192.168.30.x
            </p>
            <div className="bg-red-950/50 border border-red-500/30 p-4 rounded w-full">
              <p className="text-red-400 font-mono text-sm">
                &gt; hping3 --flood
                <br />
                &gt; Sending packets...
                <br />
                &gt; Target: 192.168.20.100
              </p>
            </div>
          </CyberCard>

          {/* Attack Flow Visualization */}
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="text-neon-red font-bold tracking-widest text-xl animate-pulse">
              TRAFFIC FLOOD
            </div>
            <div className="w-full h-32 relative flex items-center justify-center overflow-hidden bg-cyber-dark/50 rounded-lg border border-red-900/30">
              {/* Animated Arrows */}
              {[...Array(12)].map((_, i) => <motion.div key={i} className="absolute" initial={{
              x: -200,
              opacity: 0
            }} animate={{
              x: 200,
              opacity: [0, 1, 0]
            }} transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'linear'
            }}>
                  <ArrowDown className="text-neon-red rotate-[-90deg]" size={32} />
                </motion.div>)}
            </div>
            <div className="flex gap-4">
              <div className="bg-red-500/20 px-4 py-2 rounded text-red-300 font-mono text-sm border border-red-500/30">
                TCP SYN FLOOD
              </div>
              <div className="bg-red-500/20 px-4 py-2 rounded text-red-300 font-mono text-sm border border-red-500/30">
                100k pps
              </div>
            </div>
          </div>

          {/* Victim Server Column */}
          <CyberCard glowColor="red" className="flex flex-col items-center text-center h-full justify-center">
            <div className="relative">
              <ServerCrash size={80} className="text-white mb-4" />
              <motion.div className="absolute -top-2 -right-2 text-neon-red font-bold text-xl" animate={{
              opacity: [0, 1, 0]
            }} transition={{
              duration: 0.5,
              repeat: Infinity
            }}>
                !!!
              </motion.div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              TARGET SERVER
            </h3>
            <p className="font-mono text-sm text-gray-400 mb-4">
              IP: 192.168.20.100
            </p>

            <div className="w-full space-y-2">
              <div className="flex justify-between text-sm text-gray-400">
                <span>CPU Load</span>
                <span className="text-neon-red font-bold">99%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <motion.div className="bg-neon-red h-2 rounded-full" initial={{
                width: '20%'
              }} animate={{
                width: ['20%', '99%', '95%', '99%']
              }} transition={{
                duration: 4,
                times: [0, 0.2, 0.6, 1]
              }} />
              </div>

              <div className="flex justify-between text-sm text-gray-400 mt-2">
                <span>Bandwidth</span>
                <span className="text-neon-red font-bold">SATURATED</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <motion.div className="bg-neon-red h-2 rounded-full" initial={{
                width: '10%'
              }} animate={{
                width: ['10%', '100%']
              }} transition={{
                duration: 0.5,
                delay: 1
              }} />
              </div>
            </div>
          </CyberCard>
        </div>
      </div>
    </div>;
}