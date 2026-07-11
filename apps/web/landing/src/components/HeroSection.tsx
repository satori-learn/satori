'use client';

import React from 'react';
import Link from 'next/link';
import { PlayCircle, Send, Home, Compass, BarChart2, User, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section id="hero" className="hero-dojo-bg min-h-[calc(100vh-80px)] pt-12 pb-32 px-6 sm:px-12 flex flex-col items-center justify-center relative overflow-hidden select-none">
      {/* Ambient Spotlight Glows (Bitcoin Dojo backdrop) */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#F7931A]/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Rusted Rust Gear Cog Watermark */}
      <div className="absolute top-1/2 right-[15%] -translate-y-1/2 pointer-events-none select-none opacity-[0.08] flex items-center justify-center z-0">
        <svg className="w-[400px] h-[400px] text-[#F7931A]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-13h4v2h-4zm0 8h4v2h-4zm-3-4h10v2H7z"/>
          <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto w-full z-10 relative flex flex-col lg:flex-row items-center gap-16 lg:gap-12 pt-8">
        
        {/* Left Column: Typography & CTAs */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:w-1/2 flex flex-col items-start text-left"
        >
          <h3 className="font-heading font-semibold text-[#F7931A] text-lg sm:text-xl tracking-tight mb-4">
            Do you understand Bitcoin?
          </h3>
          
          <h2 className="font-heading font-bold text-4xl sm:text-5xl lg:text-5xl text-slate-300 tracking-tight leading-[1.1] mb-8">
            Most people don&apos;t.<br />
            <span className="text-white relative inline-block">
              That&apos;s okay.
              <motion.svg 
                initial={{ pathLength: 0 }} 
                animate={{ pathLength: 1 }} 
                transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
                className="absolute w-full h-3 -bottom-1 left-0 text-[#F7931A]" viewBox="0 0 100 10" preserveAspectRatio="none"
              >
                <path d="M0 5 Q 50 10 100 5" fill="transparent" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </motion.svg>
            </span>
          </h2>

          <h1 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.05] mb-6">
            Understand <br />
            Bitcoin. <span className="text-[#F7931A]">Naturally.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 font-light leading-relaxed max-w-md mb-10">
            Finally, a patient AI teacher that explains Bitcoin in your language, at your pace, through real conversations.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto mb-12">
            <Link
              href="#waitlist"
              className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#F7931A] hover:bg-[#e08415] text-black font-bold text-sm sm:text-base transition-all shadow-[0_0_20px_rgba(247,147,26,0.3)] hover:shadow-[0_0_30px_rgba(247,147,26,0.5)] w-full sm:w-auto hover:scale-[1.02]"
            >
              <UserPlus size={18} />
              <span>Join the Waitlist</span>
            </Link>

            <Link
              href="#vision"
              className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-transparent border border-slate-600 hover:border-white hover:bg-white/5 text-white font-medium text-sm sm:text-base transition-all w-full sm:w-auto hover:scale-[1.02]"
            >
              <PlayCircle size={18} />
              <span>Read our Vision</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#05070B] bg-slate-800 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User avatar" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-white">1,248+ early learners</span>
              <span className="text-xs text-slate-500">from 80+ countries</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Phone Mockup */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end relative mt-16 lg:mt-0">
          
          <motion.div 
            animate={{ y: [0, -15, 0] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-[320px] sm:w-[350px] h-[680px] rounded-[50px] bg-[#111] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_80px_rgba(247,147,26,0.15)] relative border border-slate-800"
          >
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-30"></div>
            
            <div className="w-full h-full bg-[#FAFAFA] rounded-[38px] overflow-hidden flex flex-col relative">
              
              <div className="pt-12 pb-4 px-6 bg-white border-b border-slate-100 flex items-center gap-3 shadow-sm z-20">
                <div className="w-10 h-10 rounded-full bg-[#F7931A] flex items-center justify-center shadow-inner overflow-hidden border border-[#F7931A]/20 p-1.5">
                  <img src="/assets/logo.png" alt="Ora" className="w-full h-full object-contain drop-shadow-sm" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 leading-tight">Ora</h3>
                  <p className="text-[10px] text-slate-500 font-medium">Your AI Bitcoin Teacher</p>
                </div>
              </div>

              <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-5 relative z-10 bg-[#FAFAFA]">
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, originX: 1, originY: 1 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="self-end max-w-[85%]"
                >
                  <div className="bg-slate-100 text-slate-700 px-4 py-3 rounded-2xl rounded-tr-sm text-[13px] leading-relaxed shadow-sm">
                    I don&apos;t understand Bitcoin.
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, originX: 0, originY: 1 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  transition={{ duration: 0.4, delay: 1.5 }}
                  className="self-start max-w-[90%] flex gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-[#F7931A] flex-shrink-0 flex items-center justify-center mt-1 overflow-hidden p-1.5">
                    <img src="/assets/logo.png" alt="Ora" className="w-full h-full object-contain" />
                  </div>
                  <div className="bg-[#F4F0FF] text-slate-800 px-4 py-3 rounded-2xl rounded-tl-sm text-[13px] leading-relaxed shadow-sm">
                    <p className="mb-2">That&apos;s okay.</p>
                    <p className="mb-2">Let&apos;s start with one question.</p>
                    <p>Have you ever used mobile money or sent money through your bank?</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ duration: 0.3, delay: 2.5 }}
                  className="self-start ml-10 px-4 py-2 bg-slate-100 rounded-full flex gap-1 items-center"
                >
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </motion.div>
              </div>

              <div className="p-4 bg-white border-t border-slate-100 z-20">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Type a message..." 
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-full py-3.5 pl-4 pr-12 focus:outline-none focus:border-[#F7931A]"
                  />
                  <button className="absolute right-1.5 top-1.5 w-8 h-8 bg-[#F7931A] text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform">
                    <Send size={14} />
                  </button>
                </div>
              </div>

              <div className="bg-white border-t border-slate-100 pb-5 pt-3 px-6 flex justify-between items-center z-20">
                <NavIcon icon={Home} label="Learn" active />
                <NavIcon icon={Compass} label="Explore" />
                <NavIcon icon={BarChart2} label="Progress" />
                <NavIcon icon={User} label="Profile" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function NavIcon({ icon: Icon, label, active }: { icon: React.ElementType, label: string, active?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${active ? 'text-[#F7931A]' : 'text-slate-400 hover:text-slate-600'}`}>
      <Icon size={20} className={active ? 'fill-current' : ''} />
      <span className="text-[9px] font-medium">{label}</span>
    </div>
  );
}


function MessageSquareIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      <line x1="9" y1="9" x2="15" y2="9"></line>
      <line x1="9" y1="13" x2="15" y2="13"></line>
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18"></path>
      <path d="M3 12h18"></path>
      <path d="M7.4 7.4l9.2 9.2"></path>
      <path d="M7.4 16.6l9.2-9.2"></path>
    </svg>
  );
}

