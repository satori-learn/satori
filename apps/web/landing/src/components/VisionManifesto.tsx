'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function VisionManifesto() {
  return (
    <section id="vision" className="relative bg-[#05070B] py-32 sm:py-48 px-6 sm:px-12 flex flex-col items-center justify-center overflow-hidden">
      
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-[#F7931A]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto w-full z-10 text-center flex flex-col items-center">
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-mono text-sm tracking-widest uppercase text-[#F7931A] mb-8"
        >
          Our Manifesto
        </motion.p>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl leading-tight text-white mb-12 max-w-4xl mx-auto"
        >
          We believe understanding Bitcoin <br className="hidden sm:block" />
          <span className="text-slate-400">
            should never depend on where you were born, what language you speak, or whether you&apos;ve written a line of code.
          </span>
        </motion.h2>

      </div>
    </section>
  );
}
