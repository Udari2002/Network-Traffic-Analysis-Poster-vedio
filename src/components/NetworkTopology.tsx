import React from 'react';
import { motion } from 'framer-motion';
import { Server, Monitor, Router as RouterIcon, Network, ShieldAlert, Laptop } from 'lucide-react';
export function NetworkTopology() {
  return <div className="relative w-full max-w-5xl mx-auto p-8 aspect-[16/9] bg-cyber-dark/50 rounded-3xl border border-white/10 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,153,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,153,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <h2 className="relative text-3xl font-bold text-white mb-8 text-center tracking-widest uppercase">
        <span className="text-neon-blue">Network</span> Topology
      </h2>

      {/* SVG Diagram Layer */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{
      overflow: 'visible'
    }}>
        <defs>
          <linearGradient id="gradBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0099ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#0099ff" stopOpacity="1" />
            <stop offset="100%" stopColor="#0099ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gradRed" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff3333" stopOpacity="0" />
            <stop offset="50%" stopColor="#ff3333" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff3333" stopOpacity="0" />
          </linearGradient>
          <marker id="arrowBlue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L9,3 z" fill="#0099ff" />
          </marker>
        </defs>

        {/* Connections */}
        {/* Router to Switch */}
        <motion.path d="M 500 150 L 500 350" stroke="#334155" strokeWidth="2" fill="none" />
        {/* Router to Attacker */}
        <motion.path d="M 550 120 L 800 120" stroke="#334155" strokeWidth="2" fill="none" />

        {/* Switch to PC1 */}
        <motion.path d="M 450 400 L 200 500" stroke="#334155" strokeWidth="2" fill="none" />
        {/* Switch to PC2 */}
        <motion.path d="M 500 420 L 400 550" stroke="#334155" strokeWidth="2" fill="none" />
        {/* Switch to Server */}
        <motion.path d="M 550 400 L 800 500" stroke="#334155" strokeWidth="2" fill="none" />

        {/* Animated Traffic Flows */}
        {/* Normal Traffic: PC1 -> Switch -> Router -> Server */}
        <motion.path d="M 200 500 L 450 400 L 500 350 L 500 150 L 500 350 L 550 400 L 800 500" stroke="url(#gradBlue)" strokeWidth="3" fill="none" strokeDasharray="10 20" animate={{
        strokeDashoffset: [0, -200]
      }} transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'linear'
      }} opacity="0.6" />

        {/* Attack Traffic: Attacker -> Router -> Switch -> Server */}
        <motion.path d="M 800 120 L 550 120 L 500 150 L 500 350 L 550 400 L 800 500" stroke="url(#gradRed)" strokeWidth="3" fill="none" strokeDasharray="15 15" animate={{
        strokeDashoffset: [0, -300]
      }} transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'linear'
      }} opacity="0.4" />
      </svg>

      {/* Nodes Layer */}
      <div className="relative z-10 h-full w-full">
        {/* Router */}
        <div className="absolute top-[80px] left-1/2 -translate-x-1/2 flex flex-col items-center">
          <motion.div animate={{
          boxShadow: ['0 0 10px #0099ff', '0 0 30px #0099ff', '0 0 10px #0099ff']
        }} transition={{
          duration: 2,
          repeat: Infinity
        }} className="bg-cyber-bg p-4 rounded-full border-2 border-neon-blue">
            <RouterIcon size={48} className="text-neon-blue" />
          </motion.div>
          <div className="mt-2 text-center bg-cyber-bg/90 p-2 rounded border border-neon-blue/30">
            <p className="font-bold text-white">Core Router</p>
            <p className="font-mono text-xs text-neon-blue">Gi0/0.10 .10.1</p>
            <p className="font-mono text-xs text-neon-green">Gi0/0.20 .20.1</p>
            <p className="font-mono text-xs text-neon-red">Gi0/1 .30.1</p>
          </div>
        </div>

        {/* Attacker */}
        <div className="absolute top-[80px] right-[50px] flex flex-col items-center">
          <motion.div animate={{
          scale: [1, 1.1, 1]
        }} transition={{
          duration: 0.5,
          repeat: Infinity
        }} className="bg-cyber-bg p-4 rounded-lg border-2 border-neon-red">
            <ShieldAlert size={40} className="text-neon-red" />
          </motion.div>
          <div className="mt-2 text-center bg-cyber-bg/90 p-2 rounded border border-neon-red/30">
            <p className="font-bold text-neon-red">Attacker PC</p>
            <p className="font-mono text-xs text-gray-400">192.168.30.x</p>
            <p className="text-xs text-neon-red font-bold animate-pulse">
              FLOODING
            </p>
          </div>
        </div>

        {/* Switch */}
        <div className="absolute top-[350px] left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="bg-cyber-bg p-3 rounded-lg border border-gray-500 w-32 flex justify-center">
            <Network size={32} className="text-gray-300" />
          </div>
          <p className="mt-1 text-sm text-gray-400">Distribution Switch</p>
        </div>

        {/* User PC 1 */}
        <div className="absolute bottom-[50px] left-[100px] flex flex-col items-center">
          <div className="bg-cyber-bg p-3 rounded-lg border border-neon-blue">
            <Monitor size={32} className="text-neon-blue" />
          </div>
          <div className="mt-2 text-center">
            <p className="font-bold text-white">User PC 1</p>
            <p className="font-mono text-xs text-neon-blue">192.168.10.10</p>
            <p className="text-xs text-gray-400">VLAN 10</p>
          </div>
        </div>

        {/* User PC 2 */}
        <div className="absolute bottom-[20px] left-[350px] flex flex-col items-center">
          <div className="bg-cyber-bg p-3 rounded-lg border border-neon-blue">
            <Laptop size={32} className="text-neon-blue" />
          </div>
          <div className="mt-2 text-center">
            <p className="font-bold text-white">User PC 2</p>
            <p className="font-mono text-xs text-neon-blue">192.168.10.11</p>
            <p className="text-xs text-gray-400">VLAN 10</p>
          </div>
        </div>

        {/* Server */}
        <div className="absolute bottom-[50px] right-[100px] flex flex-col items-center">
          <motion.div animate={{
          boxShadow: ['0 0 10px #39ff14', '0 0 25px #39ff14', '0 0 10px #39ff14']
        }} transition={{
          duration: 3,
          repeat: Infinity
        }} className="bg-cyber-bg p-4 rounded-lg border-2 border-neon-green">
            <Server size={48} className="text-neon-green" />
          </motion.div>
          <div className="mt-2 text-center bg-cyber-bg/90 p-2 rounded border border-neon-green/30">
            <p className="font-bold text-white">App Server</p>
            <p className="font-mono text-xs text-neon-green">192.168.20.100</p>
            <p className="text-xs text-gray-400">VLAN 20</p>
            <div className="mt-1 flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></span>
              <span className="text-[10px] text-neon-green">ACTIVE</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}