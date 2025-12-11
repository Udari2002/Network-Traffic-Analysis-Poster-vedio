import React from 'react';
import { CheckCircle2, XCircle, Gamepad2, Wifi, WifiOff } from 'lucide-react';
import { CyberCard } from './ui/CyberCard';
export function UserActivityPanel() {
  return <div className="py-12 max-w-7xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <Gamepad2 className="text-neon-blue" />
        USER EXPERIENCE:{' '}
        <span className="text-gray-400">CHESS APPLICATION</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Normal State */}
        <CyberCard glowColor="green" title="BEFORE ATTACK" className="border-l-4 border-l-neon-green">
          <div className="flex items-start gap-4">
            <div className="bg-green-900/30 p-3 rounded-lg">
              <Wifi size={32} className="text-neon-green" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block w-2 h-2 rounded-full bg-neon-green animate-pulse"></span>
                <h4 className="font-bold text-white">Connection Stable</h4>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Latency: 12ms | Jitter: 1ms
              </p>

              {/* Mock Chess Board Mini */}
              <div className="grid grid-cols-4 gap-1 w-32 h-32 bg-gray-800 p-1 rounded border border-gray-700 opacity-80">
                {[...Array(16)].map((_, i) => <div key={i} className={`
                    ${(Math.floor(i / 4) + i) % 2 === 0 ? 'bg-gray-600' : 'bg-gray-400'}
                    rounded-sm
                  `} />)}
              </div>

              <div className="mt-4 flex items-center gap-2 text-neon-green text-sm font-bold">
                <CheckCircle2 size={16} />
                <span>Game Running Smoothly</span>
              </div>
            </div>
          </div>
        </CyberCard>

        {/* Attacked State */}
        <CyberCard glowColor="red" title="DURING ATTACK" className="border-l-4 border-l-neon-red">
          <div className="flex items-start gap-4">
            <div className="bg-red-900/30 p-3 rounded-lg">
              <WifiOff size={32} className="text-neon-red" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block w-2 h-2 rounded-full bg-neon-red animate-pulse"></span>
                <h4 className="font-bold text-white">Connection Lost</h4>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Latency: &gt;5000ms | Packet Loss: 98%
              </p>

              {/* Mock Chess Board Glitched */}
              <div className="relative w-32 h-32 bg-gray-800 p-1 rounded border border-red-900/50 opacity-50 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10">
                  <span className="text-xs text-red-500 font-mono">
                    RECONNECTING...
                  </span>
                </div>
                {[...Array(16)].map((_, i) => <div key={i} className="absolute bg-red-500/20 w-full h-1" style={{
                top: `${i * 10}%`
              }} />)}
              </div>

              <div className="mt-4 flex items-center gap-2 text-neon-red text-sm font-bold">
                <XCircle size={16} />
                <span>Server Unresponsive</span>
              </div>
            </div>
          </div>
        </CyberCard>
      </div>
    </div>;
}