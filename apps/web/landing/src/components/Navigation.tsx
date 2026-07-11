'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';

export default function Navigation() {
  return (
    <header className="sticky top-0 z-[100] w-full border-b border-white/10 bg-[#05070B]/90 backdrop-blur-xl select-none transition-all">
      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3.5 group focus:outline-none">
          <img 
            src="/assets/logo.png" 
            alt="Satori Logo" 
            className="w-9 h-9 object-contain group-hover:scale-105 transition-transform drop-shadow-[0_0_12px_rgba(247,147,26,0.35)]"
          />
          <span className="font-heading font-bold text-xl sm:text-2xl tracking-tight text-white group-hover:text-[#F7931A] transition-colors">
            Satori
          </span>
        </Link>

        {/* Navigation Links (Center) */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-slate-300">
          <Link href="#vision" className="hover:text-[#F7931A] transition-colors py-2">
            Vision
          </Link>
          <Link href="#how-it-works" className="hover:text-[#F7931A] transition-colors py-2">
            How it works
          </Link>
          <Link href="#roadmap" className="hover:text-[#F7931A] transition-colors py-2">
            Roadmap
          </Link>
          <a 
            href="https://github.com/satori-learn/satori" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-white transition-colors flex items-center gap-1.5 font-mono text-xs text-slate-400 border border-white/15 px-3.5 py-1.5 rounded-lg hover:border-white/40 bg-white/[0.02]"
          >
            <span>GitHub</span>
            <ExternalLink size={12} className="opacity-70" />
          </a>
        </nav>

        {/* Action Button: Join the waitlist */}
        <div className="flex items-center">
          <Link
            href="#waitlist"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F7931A] hover:bg-[#e08415] text-black font-bold text-xs sm:text-sm transition-all shadow-[0_0_25px_rgba(247,147,26,0.4)] hover:shadow-[0_0_35px_rgba(247,147,26,0.6)] hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Join the waitlist</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
