import React from 'react';
import { Scan, Activity, BarChart3, ShieldCheck, AlertTriangle, MonitorPlay } from 'lucide-react';
import { CyberCard } from './ui/CyberCard';
const features = [{
  icon: Scan,
  title: 'Packet Capturing',
  desc: 'Real-time traffic interception using Wireshark & Tcpdump',
  color: 'blue'
}, {
  icon: Activity,
  title: 'Traffic Analysis',
  desc: 'Identifying protocols, ports, and conversation flows',
  color: 'purple'
}, {
  icon: AlertTriangle,
  title: 'DoS Simulation',
  desc: 'Visualizing high-volume attack traffic spikes',
  color: 'red'
}, {
  icon: MonitorPlay,
  title: 'Interface Monitoring',
  desc: 'Tracking Gi0/0.20 load and bandwidth saturation',
  color: 'green'
}, {
  icon: BarChart3,
  title: 'Anomaly Detection',
  desc: 'Spotting deviations from baseline traffic patterns',
  color: 'blue'
}, {
  icon: ShieldCheck,
  title: 'Security Posture',
  desc: 'Improving defense through visibility and analysis',
  color: 'green'
}];
export function DemonstrationPurpose() {
  return <div className="py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          WHAT WE{' '}
          <span className="text-neon-purple text-glow">DEMONSTRATE</span>
        </h2>
        <div className="h-1 w-32 bg-gradient-to-r from-transparent via-neon-purple to-transparent mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
        {features.map((feature, index) => <CyberCard key={index} delay={index * 0.1} glowColor={feature.color as any} className="group hover:-translate-y-1 transition-transform duration-300">
            <div className="flex flex-col items-center text-center">
              <div className={`
                p-4 rounded-full mb-4 bg-opacity-10 
                ${feature.color === 'blue' ? 'bg-neon-blue text-neon-blue' : ''}
                ${feature.color === 'purple' ? 'bg-neon-purple text-neon-purple' : ''}
                ${feature.color === 'green' ? 'bg-neon-green text-neon-green' : ''}
                ${feature.color === 'red' ? 'bg-neon-red text-neon-red' : ''}
              `}>
                <feature.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </div>
          </CyberCard>)}
      </div>
    </div>;
}