'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Home, Compass, BarChart2, User, Globe2 } from 'lucide-react';

const conversations = [
  {
    language: "English",
    chat: [
      { question: "What is Bitcoin?", answer: "Think of it like digital cash that works across the internet. But unlike normal money, no single bank controls it." },
      { question: "What's a wallet?", answer: "A Bitcoin wallet is like a secure email app. You don't store coins inside; you use it to view your balance on the network." }
    ]
  },
  {
    language: "Swahili",
    chat: [
      { question: "Bitcoin ni nini?", answer: "Fikiria kama pesa ya kidijitali inayofanya kazi kwenye intaneti. Lakini tofauti na pesa ya kawaida, hakuna benki inayoimiliki." },
      { question: "Je, naweza kupoteza?", answer: "Ndiyo, lakini tu ikiwa utapoteza neno siri lako maalum la mkoba wako, au ukiwapa mtu mwingine." }
    ]
  },
  {
    language: "Hausa",
    chat: [
      { question: "Menene Bitcoin?", answer: "Yi tunanin ta a matsayin kudin intanet. Amma ba kamar kudi na yau da kullum ba, babu wani banki da ke sarrafa ta." },
      { question: "Zan iya rasa shi?", answer: "Eh, amma kawai idan ka rasa kalmar sirri ta musamman ta walet dinka, ko kuma ka ba wani daban." }
    ]
  },
  {
    language: "Zulu",
    chat: [
      { question: "Iyini i-Bitcoin?", answer: "Cabanga ngayo njengemali yedijithali esebenza ku-inthanethi. Kodwa ngokungafani nemali ejwayelekile, alikho ibhange eliyilawulayo." },
      { question: "Siyini isikhwama semali?", answer: "Isikhwama se-Bitcoin sinjengohlelo lokusebenza lwe-imeyili oluphephile. Awugcini izinhlamvu zemali phakathi; uyisebenzisa ukubona ibhalansi yakho kunethiwekhi." }
    ]
  },
  {
    language: "Hindi",
    chat: [
      { question: "बिटकॉइन क्या है?", answer: "इसे इंटरनेट पर काम करने वाले डिजिटल कैश की तरह सोचें। लेकिन सामान्य पैसे के विपरीत, कोई भी बैंक इसे नियंत्रित नहीं करता है।" },
      { question: "वॉलेट क्या है?", answer: "बिटकॉइन वॉलेट एक सुरक्षित ईमेल ऐप की तरह है। आप इसके अंदर सिक्के जमा नहीं करते हैं; आप इसका उपयोग नेटवर्क पर अपना बैलेंस देखने के लिए करते हैं।" }
    ]
  },
  {
    language: "Spanish",
    chat: [
      { question: "¿Qué es Bitcoin?", answer: "Piénsalo como dinero digital que funciona a través de internet. Pero a diferencia del dinero normal, ningún banco lo controla." },
      { question: "¿Qué es una billetera?", answer: "Una billetera de Bitcoin es como una aplicación de correo seguro. No almacenas monedas dentro; la usas para ver tu saldo en la red." }
    ]
  }
];

function NavIcon({ icon: Icon, label, active }: { icon: React.ElementType, label: string, active?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${active ? 'text-[#F7931A]' : 'text-slate-400 hover:text-slate-600'}`}>
      <Icon size={18} className={active ? 'fill-current' : ''} />
      <span className="text-[9px] font-medium">{label}</span>
    </div>
  );
}

export default function MeetOra() {
  const [activeLanguage, setActiveLanguage] = useState(0);

  return (
    <section id="meet-ora" className="bg-[#05070B] py-24 px-6 sm:px-12 flex flex-col items-center border-t border-slate-900/50 overflow-hidden">
      <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        
        {/* Left Column: Text and Language Selector */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#F7931A] shadow-[0_0_30px_rgba(247,147,26,0.3)] mb-8 flex items-center justify-center p-2 border border-[#F7931A]/20">
            <img src="/assets/logo.png" alt="Ora Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight mb-6">
            Meet Ora.<br />
            <span className="text-[#F7931A]">Your AI Bitcoin teacher.</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 leading-relaxed mb-10 max-w-lg">
            Ora doesn&apos;t use complex jargon or technical buzzwords. Ora explains Bitcoin using concepts you already understand, in the language you speak.
          </p>

          <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
            <div className="flex items-center gap-3 mb-4 text-slate-300">
              <Globe2 size={20} className="text-[#F7931A]" />
              <h3 className="font-semibold text-lg">Select a Language</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {conversations.map((conv, index) => (
                <button
                  key={index}
                  onClick={() => setActiveLanguage(index)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                    activeLanguage === index 
                      ? 'bg-[#F7931A] text-black shadow-[0_0_15px_rgba(247,147,26,0.4)]' 
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {conv.language}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Dynamic Phone Mockup */}
        <div className="flex justify-center lg:justify-end w-full relative">
          {/* Subtle background glow behind the phone */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[400px] bg-[#F7931A]/10 rounded-full blur-[100px] pointer-events-none"></div>

          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-[300px] h-[600px] rounded-[50px] bg-[#111] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_80px_rgba(247,147,26,0.15)] relative border border-slate-800 flex-shrink-0 group hover:shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_100px_rgba(247,147,26,0.25)] transition-shadow duration-500"
          >
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-30"></div>
            
            <div className="w-full h-full bg-[#FAFAFA] rounded-[38px] overflow-hidden flex flex-col relative">
              
              {/* Header */}
              <div className="pt-12 pb-4 px-6 bg-white border-b border-slate-100 flex items-center gap-3 shadow-sm z-20">
                <div className="w-10 h-10 rounded-full bg-[#F7931A] flex items-center justify-center shadow-inner overflow-hidden border border-[#F7931A]/20 p-1.5">
                  <img src="/assets/logo.png" alt="Ora" className="w-full h-full object-contain drop-shadow-sm" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 leading-tight">Ora</h3>
                  <p className="text-[10px] text-slate-500 font-medium">Your AI Bitcoin Teacher</p>
                </div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-4 relative z-10 bg-[#FAFAFA] scrollbar-hide">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLanguage} // Changing key forces re-mount and re-animation
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-4"
                  >
                    {conversations[activeLanguage].chat.map((msg, mIdx) => (
                      <React.Fragment key={mIdx}>
                        {/* User Question */}
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9, originX: 1, originY: 1 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 0.2 + (mIdx * 0.8) }}
                          className="self-end max-w-[85%] mt-2"
                        >
                          <div className="bg-slate-100 text-slate-700 px-5 py-3.5 rounded-2xl rounded-tr-sm text-[13px] leading-relaxed shadow-sm font-medium">
                            {msg.question}
                          </div>
                        </motion.div>

                        {/* Ora Answer */}
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9, originX: 0, originY: 1 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 0.6 + (mIdx * 0.8) }}
                          className="self-start max-w-[90%] flex gap-2.5"
                        >
                          <div className="w-8 h-8 rounded-full bg-[#F7931A] flex-shrink-0 flex items-center justify-center mt-1 overflow-hidden p-1 shadow-sm">
                            <img src="/assets/logo.png" alt="Ora" className="w-full h-full object-contain" />
                          </div>
                          <div className="bg-[#F4F0FF] text-slate-800 px-5 py-3.5 rounded-2xl rounded-tl-sm text-[13px] leading-relaxed shadow-sm">
                            {msg.answer}
                          </div>
                        </motion.div>
                      </React.Fragment>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom input bar */}
              <div className="p-4 bg-white border-t border-slate-100 z-20">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Type a message..." 
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-full py-3 pl-4 pr-12 focus:outline-none focus:border-[#F7931A]"
                  />
                  <button className="absolute right-1.5 top-1.5 w-8 h-8 bg-[#F7931A] text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-md">
                    <Send size={14} />
                  </button>
                </div>
              </div>

              {/* Bottom Navigation */}
              <div className="bg-white border-t border-slate-100 pb-6 pt-4 px-8 flex justify-between items-center z-20">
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
