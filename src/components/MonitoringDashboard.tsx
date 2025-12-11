import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, HardDrive, Network } from 'lucide-react';
import { CyberCard } from './ui/CyberCard';
export function MonitoringDashboard() {
  return <div className="py-16 bg-cyber-dark/80">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">
            <span className="text-neon-cyan">LIVE</span> MONITORING DASHBOARD
          </h2>
          <div className="font-mono text-neon-cyan text-sm border border-neon-cyan/30 px-3 py-1 rounded">
            INTERFACE: Gi0/0.20
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Metrics Sidebar */}
          <div className="space-y-4">
            <CyberCard glowColor="blue" className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">Packet Rate</span>
                <Activity size={16} className="text-neon-blue" />
              </div>
              <div className="text-2xl font-mono font-bold text-white">
                124,502 <span className="text-xs text-gray-500">pps</span>
              </div>
              <div className="text-xs text-neon-red mt-1">↑ 12,000% spike</div>
            </CyberCard>

            <CyberCard glowColor="purple" className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">Bandwidth</span>
                <Network size={16} className="text-neon-purple" />
              </div>
              <div className="text-2xl font-mono font-bold text-white">
                982 <span className="text-xs text-gray-500">Mbps</span>
              </div>
              <div className="w-full bg-gray-800 h-1 mt-2 rounded-full overflow-hidden">
                <div className="bg-neon-purple h-full w-[98%]" />
              </div>
            </CyberCard>

            <CyberCard glowColor="green" className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">CPU Load</span>
                <Cpu size={16} className="text-neon-green" />
              </div>
              <div className="text-2xl font-mono font-bold text-white">
                99.8 <span className="text-xs text-gray-500">%</span>
              </div>
              <div className="text-xs text-neon-red mt-1">CRITICAL</div>
            </CyberCard>
          </div>

          {/* Main Graph Area */}
          <CyberCard glowColor="blue" className="lg:col-span-3 min-h-[400px] relative flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-white font-bold">Traffic Volume (Mbps)</h3>
              <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-1 bg-neon-green"></span>
                  <span className="text-gray-400">Normal</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-1 bg-neon-red"></span>
                  <span className="text-gray-400">Attack</span>
                </div>
              </div>
            </div>

            {/* Graph Visualization */}
            <div className="flex-1 relative border-l border-b border-gray-700 ml-8 mb-8">
              {/* Y-Axis Labels */}
              <div className="absolute -left-8 top-0 text-xs text-gray-500">
                1G
              </div>
              <div className="absolute -left-8 top-1/2 text-xs text-gray-500">
                500M
              </div>
              <div className="absolute -left-8 bottom-0 text-xs text-gray-500">
                0
              </div>

              {/* Grid Lines */}
              <div className="absolute top-0 w-full h-px bg-gray-800" />
              <div className="absolute top-1/2 w-full h-px bg-gray-800" />

              {/* The Graph Line SVG */}
              <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="graphGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff3333" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#ff3333" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Normal Traffic Line (Green) */}
                <motion.path d="M 0 300 L 50 290 L 100 295 L 150 280 L 200 290 L 250 285 L 300 290" fill="none" stroke="#39ff14" strokeWidth="2" initial={{
                pathLength: 0
              }} animate={{
                pathLength: 1
              }} transition={{
                duration: 2
              }} />

                {/* Attack Spike (Red) */}
                <motion.path d="M 300 290 L 320 50 L 350 20 L 400 40 L 450 10 L 500 30 L 550 10 L 600 20 L 800 20" fill="url(#graphGradient)" stroke="#ff3333" strokeWidth="3" initial={{
                pathLength: 0,
                opacity: 0
              }} animate={{
                pathLength: 1,
                opacity: 1
              }} transition={{
                duration: 2,
                delay: 2
              }} />
              </svg>

              {/* Labels */}
              <div className="absolute bottom-2 left-[10%] text-xs text-neon-green">
                Normal Operations
              </div>
              <div className="absolute top-4 right-[20%] text-xs text-neon-red font-bold animate-pulse">
                DoS ATTACK SPIKE
              </div>
            </div>
          </CyberCard>
        </div>
      </div>
    </div>;
}