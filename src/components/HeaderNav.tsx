/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Sparkles } from 'lucide-react';
import { useOnboardingStore } from '../store';

export default function HeaderNav() {
  const resetStore = useOnboardingStore((state) => state.resetStore);
  const goToStep = useOnboardingStore((state) => state.goToStep);
  const [showManifest, setShowManifest] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const startOnboarding = () => {
    scrollToSection('interactive-demo');
    goToStep(1);
  };

  return (
    <>
      <header className="sticky top-0 w-full z-50 px-4 py-4 md:py-6 flex justify-center">
        {/* Rounded navigation capsule mimic from photo mock */}
        <div className="flex items-center justify-between w-full max-w-4xl bg-[#09090b]/80 backdrop-blur-xl border border-zinc-900 px-4 md:px-6 py-2.5 rounded-full shadow-[0_10px_35px_-5px_rgba(0,0,0,0.8)]">
          
          {/* Logo */}
          <div 
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              resetStore();
            }} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-6 h-6 border border-purple-500/30 rounded-full flex items-center justify-center rotate-45 group-hover:border-purple-400 group-hover:rotate-90 transition-all duration-750">
              <span className="text-[10px] text-purple-400 font-bold group-hover:scale-105">d</span>
            </div>
            <span className="text-sm font-bold tracking-[0.25em] uppercase text-white">
              Dropt
            </span>
          </div>

          {/* Center Links (Capsule Menu from Mockup image) */}
          <nav className="hidden sm:flex items-center space-x-6 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
            <button 
              onClick={() => scrollToSection('interactive-demo')} 
              className="hover:text-white hover:font-bold transition-all"
            >
              How It Works
            </button>
            <button 
              onClick={() => scrollToSection('schools-grid')} 
              className="hover:text-white hover:font-bold transition-all"
            >
              SEC Campuses
            </button>
            <button 
              onClick={() => scrollToSection('results-nodes')} 
              className="hover:text-white hover:font-bold transition-all"
            >
              Match Drops
            </button>
            <button 
              onClick={() => scrollToSection('faq-section')} 
              className="hover:text-white hover:font-bold transition-all"
            >
              FAQ
            </button>
            <button
               onClick={() => setShowManifest(true)}
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              Match Flow
            </button>
          </nav>

          {/* Right Action Button: Join Waitlist */}
          <div>
            <button 
              onClick={() => {
                scrollToSection('interactive-demo');
                goToStep(4);
              }}
              className="bg-white text-black hover:bg-zinc-200 transition-all text-[11px] font-bold font-mono uppercase tracking-wider px-5 py-2 rounded-full cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </header>

      {/* Match Flow Overlay Dialog */}
      <AnimatePresence>
        {showManifest && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-zinc-950 border border-purple-500/10 max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl p-6 md:p-8 relative font-sans text-xs text-zinc-400 shadow-[0_0_50px_rgba(139,92,246,0.15)]"
            >
              <div className="absolute top-6 right-6">
                <button 
                  onClick={() => setShowManifest(false)}
                  className="text-zinc-500 hover:text-white border border-zinc-900 rounded-lg px-2.5 py-1 text-[10px] font-mono"
                >
                  Close [Esc]
                </button>
              </div>
              
              <div className="flex items-center space-x-2 text-purple-400 mb-6 pb-2 border-b border-zinc-900">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="font-bold tracking-widest uppercase font-mono text-sm">Dropt Matchmaking Flow</span>
              </div>

              <div className="space-y-6 pr-2">
                <p className="text-zinc-400 text-sm font-light">
                  No app download. Everything happens in your native iMessage chat. Here is exactly how our drop cycle works:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div className="p-4 bg-[#060608] border border-zinc-900 rounded-2xl space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 bg-purple-950 text-purple-300 font-mono font-bold flex items-center justify-center rounded-full text-[10px]">1</span>
                      <h4 className="text-white font-semibold text-xs">Initial Contact</h4>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-light">Receive an exclusive invite link from a friend via native iMessage.</p>
                  </div>

                  <div className="p-4 bg-[#060608] border border-zinc-900 rounded-2xl space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 bg-purple-950 text-purple-300 font-mono font-bold flex items-center justify-center rounded-full text-[10px]">2</span>
                      <h4 className="text-white font-semibold text-xs">Onboarding Entry</h4>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-light">Engage the link to trigger the fast, mobile-first web onboarding flow.</p>
                  </div>

                  <div className="p-4 bg-[#060608] border border-zinc-900 rounded-2xl space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 bg-purple-950 text-purple-300 font-mono font-bold flex items-center justify-center rounded-full text-[10px]">3</span>
                      <h4 className="text-white font-semibold text-xs">Identity Verification</h4>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-light">Verify via secure .edu status. Complete your quick profile & college details.</p>
                  </div>

                  <div className="p-4 bg-[#060608] border border-zinc-900 rounded-2xl space-y-1.5">
                    <div className="flex items-center space-x-2">
                       <span className="w-5 h-5 bg-purple-950 text-purple-300 font-mono font-bold flex items-center justify-center rounded-full text-[10px]">4</span>
                      <h4 className="text-white font-semibold text-xs">Context Switch</h4>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-light">Get immediately redirected back to your cozy iMessage chat.</p>
                  </div>

                  <div className="p-4 bg-[#060608] border border-zinc-900 rounded-2xl space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 bg-purple-950 text-purple-300 font-mono font-bold flex items-center justify-center rounded-full text-[10px]">5</span>
                      <h4 className="text-white font-semibold text-xs">Easy Conversation</h4>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-light">Dropt’s automated system texts you friendly prompts to locked-in parameters.</p>
                  </div>

                  <div className="p-4 bg-[#060608] border border-zinc-900 rounded-2xl space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 bg-purple-950 text-purple-300 font-mono font-bold flex items-center justify-center rounded-full text-[10px]">6</span>
                      <h4 className="text-white font-semibold text-xs">The Drop</h4>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-light">Our system matches students based on natural conversational chemistry.</p>
                  </div>

                  <div className="p-4 bg-[#060608] border border-zinc-900 rounded-2xl space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 bg-purple-950 text-purple-300 font-mono font-bold flex items-center justify-center rounded-full text-[10px]">7</span>
                      <h4 className="text-white font-semibold text-xs">Alert Dispatch</h4>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-light">Simultaneous iMessage notifications deploy to both verified students.</p>
                  </div>

                  <div className="p-4 bg-[#060608] border border-zinc-900 rounded-2xl space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 bg-purple-950 text-purple-300 font-mono font-bold flex items-center justify-center rounded-full text-[10px]">8</span>
                      <h4 className="text-white font-semibold text-xs">Post-Match Chat</h4>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-light">Manage rematching and introductions safely straight inside your texting app.</p>
                  </div>
                </div>

                <div className="p-4 bg-purple-950/20 border border-purple-900/30 rounded-2xl text-purple-300 text-xs leading-relaxed text-center">
                  <strong>Zero Spam. SEC Exclusivity.</strong> Dropt matches only verified college student emails within the Southeastern Conference networks.
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button 
                  onClick={() => setShowManifest(false)}
                  className="bg-white text-black px-5 py-2.5 rounded-full text-xs font-bold hover:bg-zinc-200 transition-all font-mono"
                >
                  Return to Site
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
