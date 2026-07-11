'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ROADMAP_PHASES = [
  {
    phase: 'Phase 1',
    title: 'The Foundation',
    description: 'Conversational AI, Core Concepts, and offline-first persistence. The beginning of localized Bitcoin understanding.',
    status: 'In Progress',
    features: ['Ora Conversational Agent', 'Offline DB Sync', 'Visualized UTXOs']
  },
  {
    phase: 'Phase 2',
    title: 'The Builder',
    description: 'Transitioning from theory to execution. Interactive sandboxes for building real Bitcoin software.',
    status: 'Upcoming',
    features: ['Interactive Rust Sandbox', 'Testnet Deployments', 'Custom Wallet Creation']
  },
  {
    phase: 'Phase 3',
    title: 'The Master',
    description: 'Advanced protocols and layered scaling solutions. Deep dives into the cutting edge of the Bitcoin network.',
    status: 'Future',
    features: ['Lightning Network Nodes', 'Advanced Scripting', 'Miniscript Integration']
  }
];

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="relative bg-[#05070B] py-32 sm:py-48 px-6 sm:px-12 flex flex-col items-center overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto w-full z-10 flex flex-col items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <p className="font-mono text-sm tracking-widest uppercase text-[#F7931A] mb-4">The Journey</p>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white tracking-tight mb-6">
            The Satori Roadmap
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light">
            We are building an ecosystem that scales with your knowledge, from your first question to your first mainnet deployment.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative w-full max-w-2xl mx-auto">
          
          {/* Vertical Line */}
          <div className="absolute left-[27px] sm:left-1/2 sm:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-[#F7931A]/0 via-[#F7931A] to-[#F7931A]/0"
              animate={{ top: ['-30%', '130%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="flex flex-col gap-16 sm:gap-24">
            {ROADMAP_PHASES.map((phase, index) => {
              const isEven = index % 2 === 0;
              const isActive = index === 0;
              
              return (
                <div key={phase.phase} className="relative flex flex-col sm:flex-row items-start sm:items-center w-full group">
                  
                  {/* Desktop Layout: Left side */}
                  <div className={`hidden sm:block w-1/2 pr-12 text-right ${!isEven ? 'order-1' : 'order-3 pl-12 pr-0 text-left'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <h3 className="text-2xl font-bold text-white mb-2">{phase.title}</h3>
                      <p className="text-slate-400 leading-relaxed text-sm mb-4">{phase.description}</p>
                      <ul className={`flex flex-col gap-2 ${!isEven ? 'items-end' : 'items-start'}`}>
                        {phase.features.map(feat => (
                          <li key={feat} className="flex items-center gap-2 text-xs font-mono text-slate-500">
                            {isEven && <span className="w-1.5 h-1.5 rounded-full bg-[#F7931A]/50"></span>}
                            {feat}
                            {!isEven && <span className="w-1.5 h-1.5 rounded-full bg-[#F7931A]/50"></span>}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-[16px] sm:static sm:w-auto sm:order-2 flex flex-col items-center justify-center z-10">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border-4 border-[#05070B] ${isActive ? 'bg-[#F7931A] shadow-[0_0_15px_rgba(247,147,26,0.6)]' : 'bg-slate-700'} transition-all duration-500 group-hover:scale-125`}>
                      {isActive && <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>}
                    </div>
                  </div>

                  {/* Mobile Layout (and Desktop Empty Side) */}
                  <div className={`w-full pl-16 sm:w-1/2 sm:p-0 ${!isEven ? 'sm:order-3' : 'sm:order-1'}`}>
                    {/* Mobile content wrapper (only visible on mobile, duplicates desktop content for simple responsive structure) */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5 }}
                      className="sm:hidden block"
                    >
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 border ${isActive ? 'bg-[#F7931A]/10 text-[#F7931A] border-[#F7931A]/20' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                        {phase.status}
                      </span>
                      <h3 className="text-xl font-bold text-white mb-2">{phase.phase}: {phase.title}</h3>
                      <p className="text-slate-400 leading-relaxed text-sm mb-4">{phase.description}</p>
                      <ul className="flex flex-col gap-2 items-start">
                        {phase.features.map(feat => (
                          <li key={feat} className="flex items-center gap-2 text-xs font-mono text-slate-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F7931A]/50"></span>
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </motion.div>

                    {/* Desktop Status Tag */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className={`hidden sm:flex ${!isEven ? 'justify-start pl-12' : 'justify-end pr-12'}`}
                    >
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${isActive ? 'bg-[#F7931A]/10 text-[#F7931A] border-[#F7931A]/20' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                        {phase.status}
                      </span>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
