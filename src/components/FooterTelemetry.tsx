/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useOnboardingStore } from '../store';
import { Shield, Sparkles, MessageCircle } from 'lucide-react';

export default function FooterTelemetry() {
  const { currentStep } = useOnboardingStore();
  const [pulseState, setPulseState] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseState((prev) => !prev);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-12 pt-8 border-t border-zinc-900/60 flex flex-col md:flex-row items-start md:items-center justify-between relative z-20 gap-6 text-zinc-500 text-xs">
      <div className="flex flex-col md:flex-row gap-6 md:gap-12">
        <div className="space-y-1">
          <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-mono">Region Network</p>
          <p className="text-sm text-zinc-300 font-light flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
            US Southeastern Conference (SEC)
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-mono">Verification Status</p>
          <p className="text-sm text-zinc-300 font-light flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${pulseState ? 'bg-emerald-500' : 'bg-emerald-700/60'}`}></span>
            Secure Collegiate SSO (.edu verified)
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-mono">Match Schedule</p>
          <p className="text-sm text-zinc-300 font-light flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
            Monthly drops on selected Fridays
          </p>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[9px] text-zinc-600 self-stretch md:self-auto border-t border-zinc-900/40 md:border-t-0 pt-4 md:pt-0">
        <div>
          <p className="text-[10px] text-zinc-400 font-bold font-sans">Dropt iMessage Network</p>
          <p className="text-[9px] text-zinc-500 font-mono mt-0.5">© 2026 Dropt Matchmaking. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
