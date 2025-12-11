import React from 'react';
import { motion } from 'framer-motion';
import { PresentationController } from '../components/PresentationController';
import { NetworkTopology } from '../components/NetworkTopology';
import { DemonstrationPurpose } from '../components/DemonstrationPurpose';
import { AttackVisualization } from '../components/AttackVisualization';
import { DDoSSection } from '../components/DDoSSection';
import { UserActivityPanel } from '../components/UserActivityPanel';
import { MonitoringDashboard } from '../components/MonitoringDashboard';
import { TakeawaySection } from '../components/TakeawaySection';

export function CyberPresentation() {
  // Title slide component
  const TitleSlide = () => (
    <div className="min-h-screen bg-cyber-bg text-white flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/30 to-cyan-900/30" />
      <div className="relative z-10 text-center px-4 max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-blue-400 drop-shadow-[0_0_30px_rgba(0,153,255,0.8)]"
        >
          NETWORK TRAFFIC ANALYSIS
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
        >
          & CYBERSECURITY
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed"
        >
          Visualizing Threats • Detecting Anomalies • Defending Infrastructure
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-12 text-cyan-400 text-lg"
        >
          Interactive Security Analysis Presentation
        </motion.div>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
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
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2 
            }}
          />
        ))}
      </div>
    </div>
  );

  // Slide wrapper component for consistent styling
  const SlideWrapper = ({ children, title }: { children: React.ReactNode; title?: string }) => (
    <div className="min-h-screen bg-cyber-bg text-white overflow-hidden relative pb-16">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 via-blue-900/30 to-purple-900/50" />
      <div className="relative z-10 h-full">
        {title && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center pt-6 pb-4"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              {title}
            </h2>
          </motion.div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-full"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );

  const slides = [
    <TitleSlide key="title" />,
    <SlideWrapper key="network" title="Network Infrastructure">
      <div className="px-4">
        <NetworkTopology />
      </div>
    </SlideWrapper>,
    <SlideWrapper key="purpose" title="Demonstration Purpose">
      <DemonstrationPurpose />
    </SlideWrapper>,
    <SlideWrapper key="attacks" title="Attack Vectors & Threats">
      <AttackVisualization />
    </SlideWrapper>,
    <SlideWrapper key="ddos" title="DDoS Attack Analysis">
      <div className="bg-black/30 border-y border-neon-red/10 py-16">
        <DDoSSection />
      </div>
    </SlideWrapper>,
    <SlideWrapper key="activity" title="User Activity Monitoring">
      <div className="bg-cyber-panel/50 border-y border-white/5 py-8">
        <UserActivityPanel />
      </div>
    </SlideWrapper>,
    <SlideWrapper key="dashboard" title="Security Monitoring Dashboard">
      <MonitoringDashboard />
    </SlideWrapper>,
    <SlideWrapper key="takeaways" title="Key Takeaways & Best Practices">
      <TakeawaySection />
    </SlideWrapper>
  ];

  const slideTitles = [
    "Network Traffic Analysis & Cybersecurity",
    "Network Infrastructure Overview",
    "Demonstration Purpose & Scope",
    "Attack Vectors & Threat Analysis",
    "DDoS Attack Detection & Mitigation",
    "User Activity & Behavior Monitoring",
    "Real-time Security Dashboard",
    "Security Best Practices & Takeaways"
  ];

  // Custom durations for each slide (in milliseconds)
  const slideDurations = [
    15000, // Title slide - 15 seconds (shorter intro)
    25000, // Network topology - 25 seconds
    20000, // Demonstration purpose - 20 seconds  
    35000, // Attack visualization - 35 seconds (more complex)
    40000, // DDoS section - 40 seconds (detailed analysis)
    30000, // User activity - 30 seconds
    45000, // Monitoring dashboard - 45 seconds (lots of data)
    25000  // Takeaways - 25 seconds (conclusion)
  ];

  return (
    <PresentationController 
      slides={slides} 
      slideTitles={slideTitles}
      slideDurations={slideDurations}
      defaultSpeed={30000}
      autoStart={true}
      loop={true}
    />
  );
}