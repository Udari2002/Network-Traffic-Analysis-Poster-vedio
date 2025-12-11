import React from 'react';
import { motion } from 'framer-motion';
interface CyberCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'blue' | 'green' | 'purple' | 'red';
  title?: string;
  delay?: number;
}
export function CyberCard({
  children,
  className = '',
  glowColor = 'blue',
  title,
  delay = 0
}: CyberCardProps) {
  const glowStyles = {
    blue: 'border-neon-blue/30 shadow-neon-blue/10 hover:shadow-neon-blue/30',
    green: 'border-neon-green/30 shadow-neon-green/10 hover:shadow-neon-green/30',
    purple: 'border-neon-purple/30 shadow-neon-purple/10 hover:shadow-neon-purple/30',
    red: 'border-neon-red/30 shadow-neon-red/10 hover:shadow-neon-red/30'
  };
  const titleColors = {
    blue: 'text-neon-blue',
    green: 'text-neon-green',
    purple: 'text-neon-purple',
    red: 'text-neon-red'
  };
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true
  }} transition={{
    duration: 0.6,
    delay
  }} className={`
        relative overflow-hidden rounded-xl border bg-cyber-panel/80 backdrop-blur-sm p-6
        transition-all duration-500
        ${glowStyles[glowColor]}
        ${className}
      `}>
      {/* Corner Accents */}
      <div className={`absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 ${titleColors[glowColor]} opacity-50`} />
      <div className={`absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 ${titleColors[glowColor]} opacity-50`} />
      <div className={`absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 ${titleColors[glowColor]} opacity-50`} />
      <div className={`absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 ${titleColors[glowColor]} opacity-50`} />

      {title && <h3 className={`mb-4 text-xl font-bold uppercase tracking-wider ${titleColors[glowColor]}`}>
          {title}
        </h3>}

      {children}
    </motion.div>;
}