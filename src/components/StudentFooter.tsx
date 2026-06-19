/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import DroptLogo from './DroptLogo';
import { Mail, Shield, MessageCircle } from 'lucide-react';

export default function StudentFooter() {
  return (
    <footer className="w-full max-w-6xl mx-auto px-6 pb-16 pt-12 border-t border-zinc-900 bg-transparent relative z-20">
      
      {/* Decorative Warm Accent Ambient Glow */}
      <div className="absolute bottom-0 left-1/3 -translate-x-1/2 w-64 h-64 bg-purple-950/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start md:items-center">
        
        {/* Left column: Brand & Identity */}
        <div className="md:col-span-4 space-y-4 text-left">
          <div className="flex items-center space-x-3.5">
            <DroptLogo className="w-9 h-9" textClassName="text-sm" interactive={true} />
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-zinc-100 font-sans">dropt</h4>
              <p className="text-[10px] text-purple-300 font-sans tracking-wider">introduced on fridays</p>
            </div>
          </div>
          <p className="text-xs text-zinc-500 font-light max-w-xs leading-relaxed">
            Pioneering clean, private, and offline campus match-ups. Built with care by students, for students.
          </p>
        </div>

        {/* Center column: Guarantees & Values */}
        <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
          <div className="space-y-1.5">
            <h5 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider font-mono">Absolute Privacy</h5>
            <p className="text-xs text-zinc-500 font-light leading-relaxed">
              We never host a public card catalogue of your photos. Your identity matches privately or not at all.
            </p>
          </div>
          <div className="space-y-1.5">
            <h5 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider font-mono">Pure iMessage</h5>
            <p className="text-xs text-zinc-500 font-light leading-relaxed">
              No App Store downloads, constant push notifications, or endless visual swiping loops.
            </p>
          </div>
        </div>

        {/* Right column: Actions & Contact */}
        <div className="md:col-span-3 space-y-3.5 text-left md:text-right flex flex-col md:items-end">
          <div className="flex items-center gap-2 text-xs text-zinc-400 font-light font-mono">
            <span>Currently anchored in:</span>
            <span className="text-zinc-200 border border-zinc-850 px-2 py-0.5 rounded-md bg-zinc-950 text-[10px]">⚓ Nashville, TN</span>
          </div>
          
          <div className="text-[11px] text-zinc-600 font-sans space-y-1">
            <p className="font-mono text-[10px] text-zinc-500">Contact: vermamehul2005@gmail.com</p>
            <p>© 2026 dropt. All university trademarks remain property of their respective owners.</p>
          </div>
        </div>

      </div>

    </footer>
  );
}
