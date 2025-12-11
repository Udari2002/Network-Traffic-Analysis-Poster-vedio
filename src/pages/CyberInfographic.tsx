import React from 'react';
import { NetworkTopology } from '../components/NetworkTopology';
import { DemonstrationPurpose } from '../components/DemonstrationPurpose';
import { AttackVisualization } from '../components/AttackVisualization';
import { DDoSSection } from '../components/DDoSSection';
import { UserActivityPanel } from '../components/UserActivityPanel';
import { MonitoringDashboard } from '../components/MonitoringDashboard';
import { TakeawaySection } from '../components/TakeawaySection';
export function CyberInfographic() {
  return <main className="min-h-screen bg-cyber-bg text-white overflow-x-hidden selection:bg-neon-blue selection:text-white">
      {/* Header Section */}
      <header className="py-20 text-center relative overflow-hidden">
        <div className="relative z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-gray-400 drop-shadow-[0_0_15px_rgba(0,153,255,0.5)]">
            BASIC NETWORK TRAFFIC ANALYSIS AND SECURITY
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light">
            Visualizing Threats, Detecting Anomalies, and Defending
            Infrastructure
          </p>
        </div>
      </header>

      {/* Main Content Flow */}
      <div className="space-y-24 pb-24">
        <section className="px-4">
          <NetworkTopology />
        </section>

        <section className="relative">
          <div className="absolute inset-0 bg-neon-purple/5 skew-y-3 transform -z-10" />
          <DemonstrationPurpose />
        </section>

        <section>
          <AttackVisualization />
        </section>

        <section className="bg-black/30 border-y border-neon-red/10 py-16">
          <DDoSSection />
        </section>

        <section className="bg-cyber-panel/50 border-y border-white/5">
          <UserActivityPanel />
        </section>

        <section>
          <MonitoringDashboard />
        </section>

        <section>
          <TakeawaySection />
        </section>
      </div>
    </main>;
}