/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

export type TapbackType = 'heart' | 'thumbsup' | 'thumbsdown' | 'haha' | 'exclamation' | 'question';

interface TapbackProps {
  type: TapbackType;
  className?: string;
  delay?: number;
  position?: 'left' | 'right';
}

export default function Tapback({ type, className = '', delay = 0, position = 'right' }: TapbackProps) {
  
  // Use high-resolution, transparent official Apple Emoji PNGs for hyper-realistic iOS fidelity
  const renderContent = () => {
    switch (type) {
      case 'heart':
        return (
          <img 
            src="https://raw.githubusercontent.com/iamcal/emoji-data/master/img-apple-64/2764-fe0f.png"
            alt="Heart"
            className="w-[18px] h-[18px] object-contain select-none filter drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.4)]"
            referrerPolicy="no-referrer"
          />
        );
      case 'thumbsup':
        return (
          <img 
            src="https://raw.githubusercontent.com/iamcal/emoji-data/master/img-apple-64/1f44d.png"
            alt="Thumbs Up"
            className="w-[18px] h-[18px] object-contain select-none filter drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.4)]"
            referrerPolicy="no-referrer"
          />
        );
      case 'thumbsdown':
        return (
          <img 
            src="https://raw.githubusercontent.com/iamcal/emoji-data/master/img-apple-64/1f44e.png"
            alt="Thumbs Down"
            className="w-[18px] h-[18px] object-contain select-none filter drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.4)]"
            referrerPolicy="no-referrer"
          />
        );
      case 'haha':
        return (
          <div className="relative select-none px-1 py-0.5 leading-none">
            <span className="text-[12px] font-black tracking-tight text-[#f1f1f7] filter drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.85)] select-none font-sans uppercase">
              haha
            </span>
          </div>
        );
      case 'exclamation':
        return (
          <div className="relative select-none px-1 leading-none flex items-center justify-center">
            <span className="text-[15px] font-black tracking-tighter text-[#30d158] select-none font-sans filter drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.9)] scale-110">
              !!
            </span>
          </div>
        );
      case 'question':
        return (
          <svg className="w-[18px] h-[18px] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.6)]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="quesMarkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e5c5ff" />
                <stop offset="35%" stopColor="#bf5af2" />
                <stop offset="100%" stopColor="#8e20d9" />
              </linearGradient>
            </defs>
            <path 
              d="M6.5 8.5C6.5 5.46 8.96 3 12 3C15.04 3 17.5 5.46 17.5 8.5C17.5 11.2 15.25 12.5 13.75 14C12.55 15.2 12.25 16.2 12.25 17.5" 
              stroke="url(#quesMarkGrad)" 
              strokeWidth="3.4" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <circle 
              cx="12.25" 
              cy="21.5" 
              r="1.9" 
              fill="url(#quesMarkGrad)" 
            />
          </svg>
        );
      default:
        return null;
    }
  };

  const animateEntrance = typeof window !== 'undefined' && sessionStorage.getItem('dropt_visited_animations') !== 'true';

  return (
    <motion.div
      initial={animateEntrance ? { scale: 0, opacity: 0, y: 12 } : { scale: 1, opacity: 1, y: 0 }}
      animate={animateEntrance ? { 
        scale: 1, 
        opacity: 1, 
        y: [0, -3, 0],
      } : { scale: 1, opacity: 1, y: 0 }}
      transition={animateEntrance ? {
        scale: { type: 'spring', stiffness: 280, damping: 18, delay },
        opacity: { duration: 0.15, delay },
        y: {
          repeat: Infinity,
          duration: 3.5,
          ease: "easeInOut",
          delay: delay + 0.4
        }
      } : { duration: 0 }}
      className={`absolute inline-flex items-center justify-center ${className} z-30 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.7)] hover:scale-110 active:scale-95 transition-transform duration-200 cursor-help select-none`}
    >
      {/* Hyper-realistic iMessage Dark Glass Bubble Capsule */}
      <div className="relative bg-gradient-to-b from-[#3a3a3c] to-[#2c2c2e] border border-white/20 rounded-full py-1.5 px-2 flex items-center justify-center min-w-[34px] min-h-[34px] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),_0_3px_8px_rgba(0,0,0,0.6)] backdrop-blur-md">
        
        {/* Soft internal gloss overlay for that realistic liquid-lens aspect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent h-1/2 pointer-events-none" />

        <div className="relative z-10 flex items-center justify-center">
          {renderContent()}
        </div>

        {/* Double Tail Bubble Dots matching the master bubble's shading and highlight */}
        
        {/* Medium Tail Dot */}
        <div 
          className={`absolute bottom-[-4px] w-[10px] h-[10px] bg-gradient-to-b from-[#323234] to-[#262628] border border-white/15 rounded-full shadow-md z-0 ${
            position === 'right' ? 'right-2.5' : 'left-2.5'
          }`} 
        />
        
        {/* Tiny Tail Dot */}
        <div 
          className={`absolute bottom-[-9px] w-[6px] h-[6px] bg-gradient-to-b from-[#2a2a2c] to-[#1e1e20] rounded-full shadow-sm z-0 ${
            position === 'right' ? 'right-4' : 'left-4'
          }`} 
        />
      </div>
    </motion.div>
  );
}
