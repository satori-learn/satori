'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, Book, PenTool, Lightbulb, CheckCircle2, ShieldCheck } from 'lucide-react';

const journeySteps = [
  {
    icon: Search,
    title: "Curious",
    desc: "You ask your first question."
  },
  {
    icon: Book,
    title: "Learn",
    desc: "Ora explains it simply."
  },
  {
    icon: PenTool,
    title: "Practice",
    desc: "You try a safe exercise."
  },
  {
    icon: Lightbulb,
    title: "Reflect",
    desc: "It finally clicks."
  },
  {
    icon: CheckCircle2,
    title: "Understand",
    desc: "The puzzle fits together."
  },
  {
    icon: ShieldCheck,
    title: "Confidence",
    desc: "You own your knowledge."
  }
];

export default function LearningJourney() {
  return (
    <section id="journey" className="bg-[#05070B] py-24 px-6 sm:px-12 flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-[1200px] mx-auto w-full flex flex-col items-center relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-6">
            The Learning Journey
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            We don&apos;t just throw information at you. We guide you through a natural progression from curiosity to complete confidence.
          </p>
        </motion.div>

        <div className="w-full relative">
          {/* Horizontal Line connecting steps (visible on md+) */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-slate-800"></div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 md:gap-4 relative z-10">
            {journeySteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center relative"
                >
                  <div className="w-16 h-16 rounded-2xl bg-slate-900 border-2 border-slate-700 flex items-center justify-center text-[#F7931A] mb-6 shadow-sm relative z-10 group-hover:border-[#F7931A] transition-colors">
                    <Icon size={28} />
                  </div>
                  
                  <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm max-w-[150px] mx-auto">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
