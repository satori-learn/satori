'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareCode, WifiOff, Component, Layers, Zap } from 'lucide-react';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-[#05070B] py-24 sm:py-32 px-6 sm:px-12 flex flex-col items-center overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#F7931A]/5 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>

      <div className="max-w-[1200px] mx-auto w-full z-10 flex flex-col items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-6">
            The anatomy of <span className="text-[#F7931A]">Satori.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light">
            We stripped away the noise and built a focused environment designed specifically for mastering Bitcoin.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[280px]">
          
          {/* Card 1: Conversational Learning (Large) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-4 rounded-3xl bg-slate-900/40 border border-slate-800 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group hover:border-slate-700 transition-colors"
          >
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#F7931A]/10 rounded-full blur-[80px] pointer-events-none translate-x-1/2 -translate-y-1/2 group-hover:bg-[#F7931A]/20 transition-colors duration-700"></div>
            
            <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-8 relative z-10 text-[#F7931A]">
              <MessageSquareCode size={28} />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-3">Conversational Learning</h3>
              <p className="text-slate-400 leading-relaxed max-w-md">
                Ask questions in any language. Get code in your preferred stack. Ora analyzes your knowledge gaps and dynamically generates exercises tailored to you.
              </p>
            </div>

            {/* Decorative Code Snippet */}
            <div className="absolute -bottom-8 -right-8 w-[350px] bg-[#0A0D14] border border-slate-800 rounded-xl p-4 shadow-2xl opacity-60 group-hover:opacity-100 group-hover:-translate-y-4 group-hover:-translate-x-4 transition-all duration-500 hidden sm:block">
              <div className="flex gap-2 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
              </div>
              <pre className="text-[10px] text-slate-300 font-mono leading-relaxed">
                <span className="text-[#F7931A]">fn</span> <span className="text-blue-400">create_wallet</span>() -&gt; <span className="text-green-400">Result</span>&lt;Wallet, Error&gt; {'{\n'}
                {'  '}let descriptor = <span className="text-yellow-300">&quot;wpkh(tprv...)&quot;</span>;{'\n'}
                {'  '}let wallet = Wallet::new(descriptor);{'\n'}
                {'  '}Ok(wallet){'\n'}
                {'}'}
              </pre>
            </div>
          </motion.div>

          {/* Card 2: Offline Resilience (Small) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 rounded-3xl bg-slate-900/40 border border-slate-800 p-8 flex flex-col justify-between relative overflow-hidden group hover:border-slate-700 transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-6 relative z-10 text-white group-hover:text-[#F7931A] transition-colors">
              <WifiOff size={24} />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-3">Offline-First</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Learn anywhere, even on a flight. Satori caches your progress locally and syncs seamlessly the moment you reconnect.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Visualized Concepts (Medium) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-3 rounded-3xl bg-slate-900/40 border border-slate-800 p-8 flex flex-col justify-between relative overflow-hidden group hover:border-slate-700 transition-colors"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-white group-hover:text-blue-400 transition-colors">
                <Layers size={24} />
              </div>
              
              <div className="flex gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                </div>
                <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#F7931A]"></div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-3">Visualized Protocol</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Stop guessing how UTXOs or Mempools work. Satori provides interactive, real-time visual node simulations.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Real Projects (Medium) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-3 rounded-3xl bg-[#F7931A] p-8 flex flex-col justify-between relative overflow-hidden group hover:bg-[#e08415] transition-colors"
          >
            {/* Inner shadow/texture */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>

            <div className="w-12 h-12 rounded-2xl bg-black/10 flex items-center justify-center mb-6 relative z-10 text-black">
              <Component size={24} />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-black mb-3">Build Real Software</h3>
              <p className="text-black/70 text-sm font-medium leading-relaxed">
                Theory is useless without execution. Transition seamlessly from conversational learning into a full IDE to build actual wallets and nodes.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
