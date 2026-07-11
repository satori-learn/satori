'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Check, MessageCircle } from 'lucide-react';
import Link from 'next/link';

const GithubIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const TwitterIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const waitlistSchema = z.object({
  email: z.string().email("Please enter a valid email address.")
});

type WaitlistFormValues = z.infer<typeof waitlistSchema>;

export default function WaitlistSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting }
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistSchema),
    mode: 'onChange'
  });

  const onSubmit = async (data: WaitlistFormValues) => {
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Joined waitlist with:", data.email);
    setIsSubmitted(true);
  };

  return (
    <footer id="waitlist" className="relative bg-[#05070B] pt-32 pb-12 px-6 sm:px-12 flex flex-col items-center overflow-hidden border-t border-slate-900">
      
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#F7931A]/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2"></div>

      {/* Waitlist CTA Box */}
      <div className="max-w-4xl mx-auto w-full z-10 relative mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="rounded-[32px] bg-[#F7931A] p-8 sm:p-12 md:p-16 text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/5 pointer-events-none"></div>

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div 
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-black tracking-tight mb-4 whitespace-nowrap">
                  Be among the first learners.
                </h2>
                <p className="text-black/80 font-medium text-sm sm:text-lg max-w-md mx-auto mb-10 leading-relaxed">
                  Help shape the future of Bitcoin understanding.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-lg mx-auto relative group flex flex-col gap-2">
                  <div className={`relative flex items-center bg-white rounded-full p-2 shadow-xl border-2 transition-colors duration-300 ${errors.email ? 'border-red-600/50' : 'border-transparent focus-within:border-black/20'}`}>
                    <input 
                      {...register('email')}
                      type="email"
                      placeholder="Your email address"
                      disabled={isSubmitting}
                      className="flex-1 bg-transparent text-black placeholder-slate-400 font-medium focus:outline-none py-3 px-6 disabled:opacity-50 text-base w-full"
                    />
                    <button 
                      type="submit"
                      disabled={!isValid || isSubmitting}
                      className="py-3.5 px-8 bg-black text-white font-bold text-base rounded-full hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] flex items-center justify-center shadow-lg shadow-black/20 whitespace-nowrap"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        "Join Waitlist"
                      )}
                    </button>
                  </div>
                  {errors.email && (
                    <p className="text-red-700 text-sm text-center mt-1 font-bold">
                      {errors.email.message}
                    </p>
                  )}
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 flex flex-col items-center py-8"
              >
                <div className="w-20 h-20 rounded-full bg-black/10 border border-black/20 flex items-center justify-center mb-6 text-black">
                  <Check size={40} />
                </div>
                <h3 className="font-heading font-bold text-2xl md:text-3xl text-black mb-3">You&apos;re on the list.</h3>
                <p className="text-black/80 max-w-sm font-medium">We&apos;ve added your email to the waitlist. Keep an eye on your inbox.</p>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </div>

      {/* Footer Links */}
      <div className="w-full max-w-[1200px] mx-auto z-10 flex flex-col sm:flex-row justify-between items-center gap-8 border-t border-slate-800/50 pt-10">
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#F7931A] flex items-center justify-center overflow-hidden p-1">
            <img src="/assets/logo.png" alt="Satori Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-heading font-bold text-white text-lg tracking-tight">Satori.</span>
        </div>

        <div className="flex items-center gap-6 sm:gap-8 flex-wrap justify-center">
          <Link href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Vision</Link>
          <Link href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Documentation</Link>
          <Link href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Privacy</Link>
          <Link href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">License</Link>
        </div>

        <div className="flex items-center gap-4 text-slate-400">
          <a href="#" className="hover:text-white transition-colors"><TwitterIcon size={20} /></a>
          <a href="#" className="hover:text-[#0077b5] transition-colors"><LinkedinIcon size={20} /></a>
          <a href="#" className="hover:text-white transition-colors"><GithubIcon size={20} /></a>
          <a href="#" className="hover:text-white transition-colors"><MessageCircle size={20} /></a>
        </div>

      </div>

      <div className="w-full text-center mt-12 z-10">
        <p className="text-xs text-slate-600">&copy; {new Date().getFullYear()} Satori Foundation. All rights reserved.</p>
      </div>

    </footer>
  );
}
