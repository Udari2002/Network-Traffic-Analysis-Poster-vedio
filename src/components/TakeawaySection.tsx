import React from 'react';
import { Shield, Eye, Zap, Lock, Search } from 'lucide-react';
const takeaways = [{
  icon: Eye,
  text: 'Detect Attacks Early'
}, {
  icon: Zap,
  text: 'Optimize Traffic Flow'
}, {
  icon: Search,
  text: 'Identify Anomalies'
}, {
  icon: Shield,
  text: 'Protect Systems'
}, {
  icon: Lock,
  text: 'Enhance Security'
}];
export function TakeawaySection() {
  return <div className="py-20 bg-gradient-to-t from-cyber-bg to-cyber-panel">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="inline-block p-4 rounded-full bg-neon-blue/10 border border-neon-blue mb-8">
          <Shield size={48} className="text-neon-blue" />
        </div>

        <h2 className="text-4xl font-bold text-white mb-12">
          WHY NETWORK TRAFFIC ANALYSIS{' '}
          <span className="text-neon-blue">MATTERS</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {takeaways.map((item, index) => <div key={index} className="flex items-center gap-3 bg-cyber-bg border border-gray-800 px-6 py-4 rounded-full hover:border-neon-blue transition-colors group">
              <item.icon size={20} className="text-gray-400 group-hover:text-neon-blue transition-colors" />
              <span className="text-lg text-gray-300 font-medium">
                {item.text}
              </span>
            </div>)}
        </div>

        <div className="mt-16 text-gray-500 text-sm font-mono">
          CYBERSECURITY EXHIBITION • NETWORK DEFENSE DEMO • 2024
        </div>
      </div>
    </div>;
}