'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, PlaySquare, Globe2, Wifi, ArrowDown } from 'lucide-react';

const problems = [
  {
    icon: BookOpen,
    label: 'Books',
    result: 'Confusing',
    delay: 0.1
  },
  {
    icon: PlaySquare,
    label: 'Videos',
    result: 'Too advanced',
    delay: 0.2
  },
  {
    icon: Globe2,
    label: 'English',
    result: 'Language barrier',
    delay: 0.3
  },
  {
    icon: Wifi,
    label: 'Internet',
    result: 'Expensive data',
    delay: 0.4
  }
];

export default function TheProblem() {
  return (
    <section id="problem" className="bg-[#05070B] py-24 sm:py-32 px-6 sm:px-12 flex flex-col items-center">
      <div className="max-w-[1000px] mx-auto w-full flex flex-col items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight max-w-2xl mx-auto leading-tight">
            Understanding Bitcoin shouldn&apos;t feel like solving a puzzle.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-24">
          {problems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: item.delay }}
                className="flex flex-col items-center p-8 rounded-3xl bg-slate-900/40 border border-slate-800 shadow-sm relative group hover:bg-slate-900/60 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 mb-4 group-hover:text-white transition-colors">
                  <Icon size={24} />
                </div>
                <span className="text-white font-semibold text-lg mb-4">{item.label}</span>
                
                <div className="text-slate-600 mb-4">
                  <ArrowDown size={20} />
                </div>

                <span className="text-[#F7931A] font-medium text-sm px-4 py-1.5 rounded-full bg-[#F7931A]/10 border border-[#F7931A]/20">
                  {item.result}
                </span>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-heading font-medium text-2xl sm:text-3xl text-slate-300 tracking-tight leading-relaxed max-w-3xl mx-auto">
            Bitcoin understanding should adapt to people.<br />
            <span className="text-white font-bold">Not the other way around.</span>
          </p>
        </motion.div>

      </div>
    </section>
  );
}
