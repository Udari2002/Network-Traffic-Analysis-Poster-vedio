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
        {/* Router to Switch - Main trunk */}
        <motion.line x1="50%" y1="140" x2="50%" y2="330" 
          stroke="#0099ff" strokeWidth="3" 
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
        
        {/* Router to External/Internet */}
        <motion.line x1="52%" y1="100" x2="78%" y2="100" 
          stroke="#ff3333" strokeWidth="2" strokeDasharray="5,5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1 }}
        />

        {/* Switch to PC1 */}
        <motion.line x1="45%" y1="380" x2="20%" y2="480" 
          stroke="#0099ff" strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        />
        
        {/* Switch to PC2 */}
        <motion.line x1="48%" y1="400" x2="38%" y2="520" 
          stroke="#0099ff" strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.7 }}
        />
        
        {/* Switch to Server */}
        <motion.line x1="55%" y1="380" x2="80%" y2="480" 
          stroke="#39ff14" strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.9 }}
        />

        {/* Animated Traffic Flows */}
        {/* Normal Traffic: PC -> Switch -> Server */}
        <motion.circle r="4" fill="#0099ff" opacity="0.8">
          <animateMotion 
            dur="3s" 
            repeatCount="indefinite"
            path="M 20% 480 L 45% 380 L 80% 480"
          />
        </motion.circle>

        {/* Attack Traffic: Attacker -> Router -> Switch */}
        <motion.circle r="6" fill="#ff3333" opacity="0.6">
          <animateMotion 
            dur="2s" 
            repeatCount="indefinite"
            path="M 78% 100 L 52% 100 L 50% 140 L 50% 330"
          />
        </motion.circle>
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
          <div className="mt-2 text-center bg-cyber-bg/90 px-3 py-2 rounded border border-neon-blue/30 min-w-[120px]">
            <p className="font-bold text-white text-sm">Core Router</p>
            <div className="text-xs space-y-0.5 mt-1">
              <p className="font-mono text-neon-blue">Gi0/0.10: 192.168.10.1</p>
              <p className="font-mono text-neon-green">Gi0/0.20: 192.168.20.1</p>
              <p className="font-mono text-neon-red">Gi0/1: 192.168.30.1</p>
            </div>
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
        <div className="absolute top-[330px] left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="bg-cyber-bg p-4 rounded-lg border-2 border-gray-400 w-28 h-20 flex items-center justify-center">
            <Network size={32} className="text-gray-300" />
          </div>
          <div className="mt-2 text-center bg-cyber-bg/90 px-2 py-1 rounded border border-gray-400/30">
            <p className="text-sm text-gray-300 font-semibold">Distribution Switch</p>
            <p className="text-xs text-gray-400">Layer 2/3</p>
          </div>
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