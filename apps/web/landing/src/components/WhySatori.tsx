'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const comparisons = [
  { trad: "One Course for Everyone", satori: "Personalized Journey" },
  { trad: "Static Video Lectures", satori: "Real Conversations" },
  { trad: "English Only", satori: "Multiple Languages" },
  { trad: "Memorize Facts", satori: "Understand Concepts" },
  { trad: "Search for Answers", satori: "Learn Naturally" }
];

export default function WhySatori() {
  return (
    <section id="why-satori" className="bg-[#05070B] py-24 px-6 sm:px-12 flex flex-col items-center">
      <div className="max-w-[900px] mx-auto w-full flex flex-col items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-6">
            Why Satori is Different
          </h2>
        </motion.div>

        <div className="w-full flex flex-col gap-4">
          {/* Header Row */}
          <div className="grid grid-cols-2 gap-4 sm:gap-8 mb-4 px-4 sm:px-8">
            <div className="text-slate-500 font-semibold text-sm sm:text-base uppercase tracking-wider text-center sm:text-left">
              Traditional Learning
            </div>
            <div className="text-[#F7931A] font-bold text-sm sm:text-base uppercase tracking-wider text-center sm:text-left">
              Satori
            </div>
          </div>

          {/* Comparison Rows */}
          {comparisons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="grid grid-cols-2 gap-4 sm:gap-8 items-center bg-slate-900/30 p-4 sm:p-6 rounded-2xl border border-slate-800/50 hover:bg-slate-900/50 transition-colors"
            >
              {/* Traditional */}
              <div className="flex items-center gap-3 sm:gap-4 text-slate-400 opacity-70">
                <div className="hidden sm:flex w-8 h-8 rounded-full bg-slate-800 items-center justify-center flex-shrink-0">
                  <X size={16} className="text-slate-500" />
                </div>
                <span className="font-medium text-sm sm:text-lg text-center sm:text-left w-full sm:w-auto">{item.trad}</span>
              </div>
              
              {/* Satori */}
              <div className="flex items-center gap-3 sm:gap-4 text-white">
                <div className="hidden sm:flex w-8 h-8 rounded-full bg-[#F7931A]/20 items-center justify-center flex-shrink-0">
                  <Check size={16} className="text-[#F7931A]" />
                </div>
                <span className="font-bold text-sm sm:text-lg text-center sm:text-left w-full sm:w-auto text-[#F7931A]">{item.satori}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
