/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface DroptLogoProps {
  className?: string;
  textClassName?: string;
  interactive?: boolean;
}

export default function DroptLogo({ 
  className = "w-16 h-16", 
  textClassName = "text-2.5xl", 
  interactive = true 
}: DroptLogoProps) {
  const content = (
    <div className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E2554] via-[#12133A] to-[#452059] shadow-[0_8px_30px_rgba(0,0,0,0.6)] ${className} border border-white/5 overflow-hidden select-none`}>
      {/* Dynamic diagonal shine overlay to elevate realism */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
      
      {/* Perfect human geometric wordmark replicating the exact layout of the uploaded image */}
      <div className="relative flex items-baseline font-black tracking-tighter text-white font-sans pr-1 select-none">
        <span className={`${textClassName} tracking-tighter text-white font-black`}>drop</span>
        <span className={`${textClassName} text-[0.62em] font-black text-white/95 scale-100 translate-y-[0.32em] select-none ml-[-0.05em]`}>t</span>
      </div>
    </div>
  );

  if (interactive) {
    return (
      <motion.div
        whileHover={{ 
          scale: 1.05, 
          rotate: -1, 
          boxShadow: "0 12px 35px rgba(0,0,0,0.7)", filter: "brightness(1.08)" 
        }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="cursor-pointer inline-block"
      >
        {content}
      </motion.div>
    );
  }

  return <div className="inline-block">{content}</div>;
}
