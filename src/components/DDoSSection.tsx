import React, { memo } from 'react';
import { Shield, Server, Globe, Activity, AlertTriangle, Zap, Layers, Lock, Cpu } from 'lucide-react';
export function DDoSSection() {
  return <div className="w-full max-w-7xl mx-auto px-4">
      {/* Section Header */}
      <div className="text-center mb-16">
        <div className="inline-block px-4 py-1 rounded-full border border-neon-red/50 bg-neon-red/10 text-neon-red font-mono text-sm mb-4">
          THREAT INTELLIGENCE
        </div>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-white drop-shadow-[0_0_10px_rgba(255,0,64,0.5)]">
          DDoS ATTACK{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-orange-500">
            DEEP DIVE
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
          Real-World Examples, Attack Mechanics, and Defense Strategies
        </p>
      </div>

      {/* Real-World Examples Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <div className="bg-cyber-panel/50 border border-neon-red/30 rounded-xl p-6 relative overflow-hidden group hover:border-neon-red/60 transition-all duration-300">
          <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
            <Globe size={64} />
          </div>
          <div className="inline-block px-3 py-1 bg-neon-red/20 text-neon-red rounded text-xs font-mono mb-4 border border-neon-red/30">
            2018
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">GitHub Attack</h3>
          <div className="text-4xl font-mono font-bold text-neon-red mb-4 text-shadow-red">
            1.35 Tbps
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Memcached amplification attack. The largest recorded attack at the
            time, disrupting services for 10 minutes before mitigation.
          </p>
          <div className="flex items-center text-xs text-gray-500 font-mono border-t border-white/10 pt-4">
            <Activity size={14} className="mr-2 text-neon-red" />
            <span>AMPLIFICATION FACTOR: 51,000x</span>
          </div>
        </div>

        <div className="bg-cyber-panel/50 border border-neon-blue/30 rounded-xl p-6 relative overflow-hidden group hover:border-neon-blue/60 transition-all duration-300">
          <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
            <Server size={64} />
          </div>
          <div className="inline-block px-3 py-1 bg-neon-blue/20 text-neon-blue rounded text-xs font-mono mb-4 border border-neon-blue/30">
            2020
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">AWS Attack</h3>
          <div className="text-4xl font-mono font-bold text-neon-blue mb-4 text-shadow-blue">
            2.3 Tbps
          </div>
          <p className="text-gray-400 text-sm mb-4">
            CLDAP reflection attack. A record-breaking volumetric attack
            successfully mitigated by AWS Shield Advanced.
          </p>
          <div className="flex items-center text-xs text-gray-500 font-mono border-t border-white/10 pt-4">
            <Shield size={14} className="mr-2 text-neon-blue" />
            <span>MITIGATED AUTOMATICALLY</span>
          </div>
        </div>

        <div className="bg-cyber-panel/50 border border-neon-purple/30 rounded-xl p-6 relative overflow-hidden group hover:border-neon-purple/60 transition-all duration-300">
          <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
            <Zap size={64} />
          </div>
          <div className="inline-block px-3 py-1 bg-neon-purple/20 text-neon-purple rounded text-xs font-mono mb-4 border border-neon-purple/30">
            2016
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Dyn DNS Attack</h3>
          <div className="text-4xl font-mono font-bold text-neon-purple mb-4 text-shadow-purple">
            100k+ Bots
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Mirai botnet attack using compromised IoT devices. Took down major
            platforms like Twitter, Netflix, and Reddit.
          </p>
          <div className="flex items-center text-xs text-gray-500 font-mono border-t border-white/10 pt-4">
            <Cpu size={14} className="mr-2 text-neon-purple" />
            <span>IOT DEVICE EXPLOITATION</span>
          </div>
        </div>
      </div>

      {/* Attack Mechanics Flow */}
      <div className="mb-20">
        <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
          <Activity className="mr-3 text-neon-blue" />
          ATTACK MECHANICS
        </h3>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-neon-red/20 via-neon-purple/20 to-neon-blue/20 -translate-y-1/2 z-0"></div>

          {/* Step 1 */}
          <div className="relative z-10 bg-cyber-bg border border-white/10 p-6 rounded-xl text-center hover:border-neon-red/50 transition-colors">
            <div className="w-16 h-16 mx-auto bg-neon-red/10 rounded-full flex items-center justify-center mb-4 border border-neon-red/30 shadow-[0_0_15px_rgba(255,0,64,0.2)]">
              <Cpu className="text-neon-red" size={32} />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              1. Botnet Assembly
            </h4>
            <p className="text-sm text-gray-400">
              Attacker compromises vulnerable devices (IoT, servers) to create a
              coordinated "zombie" army controlled remotely.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative z-10 bg-cyber-bg border border-white/10 p-6 rounded-xl text-center hover:border-neon-purple/50 transition-colors">
            <div className="w-16 h-16 mx-auto bg-neon-purple/10 rounded-full flex items-center justify-center mb-4 border border-neon-purple/30 shadow-[0_0_15px_rgba(188,19,254,0.2)]">
              <Zap className="text-neon-purple" size={32} />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              2. Traffic Flood
            </h4>
            <p className="text-sm text-gray-400">
              Command & Control server orders botnet to send massive
              simultaneous requests to the target IP address.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative z-10 bg-cyber-bg border border-white/10 p-6 rounded-xl text-center hover:border-neon-blue/50 transition-colors">
            <div className="w-16 h-16 mx-auto bg-neon-blue/10 rounded-full flex items-center justify-center mb-4 border border-neon-blue/30 shadow-[0_0_15px_rgba(0,153,255,0.2)]">
              <AlertTriangle className="text-neon-blue" size={32} />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              3. Resource Exhaustion
            </h4>
            <p className="text-sm text-gray-400">
              Target server's CPU, memory, or bandwidth becomes saturated,
              denying service to legitimate users (DoS).
            </p>
          </div>
        </div>
      </div>

      {/* Attack Types & Defense Strategy Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Attack Types */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Layers className="mr-3 text-neon-purple" />
            ATTACK VECTORS
          </h3>
          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-start">
              <div className="bg-neon-blue/20 p-2 rounded mr-4">
                <Activity size={20} className="text-neon-blue" />
              </div>
              <div>
                <h4 className="font-bold text-white">Volumetric Attacks</h4>
                <p className="text-sm text-gray-400 mt-1">
                  Consumes bandwidth. Examples: UDP floods, ICMP floods, DNS
                  amplification. Measured in bits per second (bps).
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-start">
              <div className="bg-neon-purple/20 p-2 rounded mr-4">
                <Server size={20} className="text-neon-purple" />
              </div>
              <div>
                <h4 className="font-bold text-white">Protocol Attacks</h4>
                <p className="text-sm text-gray-400 mt-1">
                  Consumes server resources. Examples: SYN floods, fragmented
                  packets, Ping of Death. Measured in packets per second (pps).
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-start">
              <div className="bg-neon-red/20 p-2 rounded mr-4">
                <Globe size={20} className="text-neon-red" />
              </div>
              <div>
                <h4 className="font-bold text-white">Application Layer</h4>
                <p className="text-sm text-gray-400 mt-1">
                  Crashes the web server. Examples: HTTP floods, Slowloris, API
                  abuse. Measured in requests per second (rps).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Resolution Strategies */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Shield className="mr-3 text-green-400" />
            DEFENSE STRATEGIES
          </h3>
          <div className="relative border-l-2 border-green-500/30 ml-3 pl-8 space-y-8">
            <div className="relative">
              <div className="absolute -left-[41px] bg-cyber-bg border-2 border-green-500 rounded-full w-6 h-6 flex items-center justify-center text-[10px] font-bold text-green-500">
                1
              </div>
              <h4 className="font-bold text-white text-lg mb-2">
                Detection (Layer 1)
              </h4>
              <ul className="text-sm text-gray-400 space-y-2 list-disc pl-4">
                <li>Real-time traffic monitoring & baseline analysis</li>
                <li>Anomaly detection algorithms</li>
                <li>Signature-based threat identification</li>
              </ul>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] bg-cyber-bg border-2 border-green-500 rounded-full w-6 h-6 flex items-center justify-center text-[10px] font-bold text-green-500">
                2
              </div>
              <h4 className="font-bold text-white text-lg mb-2">
                Mitigation (Layer 2)
              </h4>
              <ul className="text-sm text-gray-400 space-y-2 list-disc pl-4">
                <li>Rate limiting and traffic shaping</li>
                <li>IP reputation filtering and geo-blocking</li>
                <li>Web Application Firewall (WAF) rules</li>
              </ul>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] bg-cyber-bg border-2 border-green-500 rounded-full w-6 h-6 flex items-center justify-center text-[10px] font-bold text-green-500">
                3
              </div>
              <h4 className="font-bold text-white text-lg mb-2">
                Infrastructure (Layer 3)
              </h4>
              <ul className="text-sm text-gray-400 space-y-2 list-disc pl-4">
                <li>Anycast network distribution (CDN)</li>
                <li>Auto-scaling server capacity</li>
                <li>Dedicated DDoS protection (AWS Shield, Cloudflare)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>;
}