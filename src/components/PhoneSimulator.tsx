/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useOnboardingStore } from '../store';
import { Message } from '../types';
import { Wifi, Battery, ChevronLeft, Calendar, Shield, MessageCircle, Heart, Star, Check, Camera, Image, Smile, Mic } from 'lucide-react';

export default function PhoneSimulator() {
  const { currentStep, name, college, interests, vibe, height } = useOnboardingStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Re-generate real-time back-and-forth conversational feedback as user completes SEC onboarding
  useEffect(() => {
    const formattedName = name ? name : 'Alex';
    const formattedCollege = college ? college : 'Vanderbilt';
    const firstInterest = interests[0] ? interests[0] : 'Gameday Tailgates';
    const vibeLabel = vibe ? vibe : 'funny but not trying too hard';
    
    let generatedHistory: Message[] = [];

    // Custom realistic back-and-forth script matching the actual SEC app flow
    if (currentStep >= 0) {
      generatedHistory = [
        { 
          id: '1', 
          sender: 'dropt', 
          text: "Hey! You got a referral to join Dropt. No App Store downloads required. Tap here to set up your profile for this Friday's drop: dropt.me/invite ⚓", 
          timestamp: '11:15 AM' 
        },
        { 
          id: '2', 
          sender: 'user', 
          text: 'just clicked it! filling out my profile details now.', 
          timestamp: '11:16 AM' 
        }
      ];
    }
    
    if (currentStep >= 1) {
      generatedHistory.push({
        id: '3',
        sender: 'dropt',
        text: `Great to meet you, ${formattedName}! Setting up your secure spot at ${formattedCollege}. Let's find your vibe match.`,
        timestamp: '11:18 AM'
      });
      generatedHistory.push({
        id: '4',
        sender: 'user',
        text: `Awesome, I'm super into ${firstInterest.toLowerCase()}! Can't wait to find a partner to go with. 🙌`,
        timestamp: '11:19 AM'
      });
    }

    if (currentStep >= 2) {
      generatedHistory.push({
        id: '5',
        sender: 'dropt',
        text: `Your typical style: "${vibeLabel.toLowerCase()}." Got it. Matching you with someone on that exact same wavelength. Ready to see them?`,
        timestamp: '11:20 AM'
      });
      generatedHistory.push({
        id: '6',
        sender: 'user',
        text: 'yeah, show me!',
        timestamp: '11:21 AM'
      });
    }

    if (currentStep >= 3) {
      generatedHistory.push({
        id: '7',
        sender: 'dropt',
        text: `Here they are! We found matches in the verified Vanderbilt directory. Go check them out on your screen!`,
        timestamp: '11:22 AM'
      });
    }

    if (currentStep >= 4) {
      generatedHistory.push({
        id: '8',
        sender: 'dropt',
        text: `Spot officially saved under the ${formattedCollege} directory. We'll text your intro next Friday! ⚓`,
        timestamp: '11:24 AM'
      });
      generatedHistory.push({
        id: '9',
        sender: 'user',
        text: `perfect, thank you! super excited for next Friday.`,
        timestamp: '11:24 AM'
      });
    }

    setMessages(generatedHistory);
  }, [currentStep, name, college, interests, vibe, height]);

  return (
    <div className="relative w-full max-w-[420px] mx-auto aspect-[9/19] select-none" ref={containerRef}>
      
      {/* BACKGROUND DECORATIVE GLOW TO FOCUS HIGHLIGHT */}
      <div className="absolute inset-[-10%] rounded-full bg-purple-500/5 blur-[90px] pointer-events-none z-0"></div>

      {/* FLOATING SPATIAL ELEMENTS (Southeastern College Football and Country Vibe!) */}
      
      {/* Floating Action 1: SEC Football 🏈 */}
      <motion.div
        drag
        dragConstraints={{ left: -100, right: 50, top: -100, bottom: 200 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[-55px] top-[15%] z-20 cursor-grab active:cursor-grabbing hidden sm:block"
        id="drag-football"
      >
        <div className="w-14 h-14 bg-zinc-950 border border-zinc-800 rounded-2xl flex flex-col items-center justify-center p-3 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.8)] backdrop-blur-md">
          <span className="text-2xl filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.4)]">🏈</span>
          <span className="text-[7.5px] font-mono text-zinc-500 font-bold mt-1">SEC GAME</span>
        </div>
      </motion.div>

      {/* Floating Action 2: Gameday Badge ticket */}
      <motion.div
        drag
        dragConstraints={{ left: -150, right: 50, top: -50, bottom: 200 }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute left-[-110px] bottom-[28%] z-20 cursor-grab active:cursor-grabbing hidden lg:block max-w-[125px]"
        id="drag-student-msg"
      >
        <div className="bg-white text-black p-3.5 rounded-2xl shadow-[0_15px_30px_rgba(0,0,0,0.6)] flex flex-col items-center text-center space-y-2 hover:scale-105 transition-transform border border-zinc-200">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-zinc-200 bg-purple-100 flex items-center justify-center">
            <span className="text-sm font-bold text-purple-600">🎓</span>
          </div>
          <div className="leading-tight">
            <p className="text-[10px] font-bold">Campus Verification</p>
            <p className="text-[8px] text-zinc-500">Secure .edu Gateway</p>
          </div>
          <span className="text-[8px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">Active Student</span>
        </div>
      </motion.div>

      {/* Floating Action 3: Acoustic Guitar 🎸 */}
      <motion.div
        drag
        dragConstraints={{ left: -50, right: 150, top: -100, bottom: 200 }}
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute right-[-45px] top-[25%] z-20 cursor-grab active:cursor-grabbing hidden sm:block"
        id="drag-guitar"
      >
        <div className="w-12 h-12 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.7)] backdrop-blur-md">
          <span className="text-xl filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">🎸</span>
        </div>
      </motion.div>

      {/* Floating Action 4: SEC Match Card */}
      <motion.div
        drag
        dragConstraints={{ left: -50, right: 150, top: -50, bottom: 200 }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute right-[-110px] bottom-[33%] z-20 cursor-grab active:cursor-grabbing hidden lg:block"
        id="drag-campus-vibe"
      >
        <div className="bg-zinc-950/90 border border-zinc-800 p-3 rounded-2xl shadow-[0_15px_30px_rgba(0,0,0,0.8)] backdrop-blur-md space-y-2 max-w-[130px]">
          <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-800">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=400&auto=format&fit=crop" 
              alt="Campus Quad" 
              className="w-full h-full object-cover saturate-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-purple-500/10"></div>
          </div>
          <div className="space-y-1">
            <p className="text-[8px] font-mono text-zinc-500 tracking-wider font-bold">COGNITIVE MATCH</p>
            <div className="flex flex-wrap gap-1">
              <span className="text-[7.5px] bg-purple-950 text-purple-300 border border-purple-900/45 px-1.5 py-0.5 rounded font-mono">Greek Row</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* PHYSICAL SMARTPHONE CONTAINER (iPhone Pro Mock layout) */}
      <div className="w-full h-full bg-[#1e1e20] p-3 rounded-[54px] shadow-[0_25px_60px_rgba(0,0,0,0.9),_inset_0_4px_10px_rgba(255,255,255,0.08),_inset_0_-4px_10px_rgba(0,0,0,0.85)] border border-[#3e3e40] relative z-10 flex flex-col">
        
        {/* INNER SCREEN */}
        <div className="w-full h-full bg-black rounded-[42px] overflow-hidden flex flex-col relative border border-[#161617]">
          
          {/* APPLE STATUS BAR */}
          <div className="h-11 pt-4 px-7 flex items-center justify-between text-[11.5px] font-semibold text-white/95 z-20 relative bg-black/40 backdrop-blur-sm">
            <span>9:41</span>
            
            {/* Realistic Dynamic Island / Notch */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[115px] h-[25px] bg-black rounded-full flex items-center justify-end p-2 border border-white/5 shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 mr-2"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-950 flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-blue-900/50"></span>
              </span>
            </div>

            <div className="flex items-center space-x-1.5">
              <span className="text-[9px] font-medium tracking-tighter">5G</span>
              <div className="flex items-end space-x-0.5 h-2.5">
                <span className="w-0.5 h-1 bg-white rounded-full"></span>
                <span className="w-0.5 h-1.5 bg-white rounded-full"></span>
                <span className="w-0.5 h-2 bg-white rounded-full"></span>
                <span className="w-0.5 h-2.5 bg-white rounded-full"></span>
              </div>
              <Battery className="w-4.5 h-4 text-white" />
            </div>
          </div>

          {/* IMESSAGE HEADER BRAND */}
          <div className="px-4 py-2 border-b border-zinc-900 flex items-center justify-between bg-[#121213]/90 backdrop-blur-xl relative z-10">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 font-bold hover:text-white transition-colors cursor-pointer">
                <ChevronLeft className="w-5 h-5 text-zinc-300" />
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-[13px] text-white shadow-md border border-white/10">
                  D
                </div>
                <div className="leading-tight">
                  <h4 className="text-[13px] font-bold text-white tracking-wide">Dropt</h4>
                  <p className="text-[9px] text-zinc-500 font-medium">iMessage Contact</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <span className="text-[10px] font-mono text-purple-400 bg-purple-950/40 border border-purple-900/35 px-2 py-0.5 rounded-full font-bold">
                SEC Node
              </span>
            </div>
          </div>

          {/* MESSAGES INNER SCROLL */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col justify-end min-h-0 bg-black">
            
            {/* Date Indicator separator */}
            <div className="text-center my-2">
              <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider">iMessage</span>
            </div>

            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => {
                const isUser = msg.sender === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ type: 'spring', damping: 26, stiffness: 360 }}
                    className={`flex flex-col max-w-[85%] ${isUser ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                  >
                    {/* Timestamp separator for realistic breaks */}
                    {idx % 3 === 0 && (
                      <span className="text-[9px] text-zinc-600 mb-1.5 self-center font-mono">
                        {msg.timestamp || 'Today 11:20 AM'}
                      </span>
                    )}

                    <div 
                      className={`px-3.5 py-2.5 text-[13px] leading-relaxed relative ${
                        isUser 
                          ? 'bg-[#007AFF] text-white rounded-[18px] rounded-tr-[4px] shadow-sm font-sans font-normal' 
                          : 'bg-[#252528] text-zinc-100 rounded-[18px] rounded-tl-[4px] font-sans font-light'
                      }`}
                    >
                      {msg.text}
                    </div>
                    
                    {/* Delivery Notifications typical of iMessage */}
                    {isUser && idx === messages.length - 1 && (
                      <span className="text-[9px] text-[#8e8e93] mt-1 pr-1 font-sans font-normal">
                        Delivered
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* IMESSAGE APP SHORTCUTS BAR Tray */}
          <div className="px-4 py-1.5 bg-[#121213] border-t border-zinc-900/50 flex items-center justify-between text-zinc-500">
            <button className="hover:text-white transition-colors duration-200"><Camera className="w-5 h-5 text-zinc-400" /></button>
            <button className="hover:text-white transition-colors duration-200"><Image className="w-5 h-5 text-zinc-400" /></button>
            <button className="hover:text-white transition-colors duration-200"><Smile className="w-5 h-5 text-zinc-400" /></button>
            <button className="hover:text-white transition-colors duration-200"><Mic className="w-5 h-5 text-zinc-400" /></button>
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-ping"></span>
          </div>

          {/* IMESSAGE CHAT TYPE INPUT BAR */}
          <div className="p-3 pb-8 bg-[#121213] border-t border-zinc-900 flex items-center space-x-2 relative z-10">
            <div className="flex-1 bg-black border border-zinc-800 rounded-full py-2 px-4 text-zinc-400 text-[12px] font-light flex items-center justify-between shadow-inner">
              <span className="truncate">
                {currentStep === 0 && 'Waiting for registration...'}
                {currentStep === 1 && 'Filling your SEC Node...'}
                {currentStep === 2 && 'Vibe coordinates set...'}
                {currentStep === 3 && 'Awaiting profile connection...'}
                {currentStep === 4 && 'iMessage verification locked'}
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            
            <button className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white hover:bg-purple-500 transition-colors cursor-pointer shrink-0 shadow-md">
              <span className="text-xs">↑</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

