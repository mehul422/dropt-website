/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, Info, Phone, Video, Mic, Image, Heart, 
  Send, Smile, Play, RotateCcw, Sparkles 
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'dropt';
  text: string;
  timestamp: string;
  isDelivered?: boolean;
}

const CONVERSATION_STEPS: Array<{
  id: string;
  sender: 'user' | 'dropt';
  text: string;
  typingDelay: number; // MS to show typing bubble
  readDelay: number;   // MS before starting next message
}> = [
  {
    id: 'm1',
    sender: 'user',
    text: "hey dropt how r u",
    typingDelay: 0,
    readDelay: 1200
  },
  {
    id: 'm2',
    sender: 'dropt',
    text: "doing great! what about u?",
    typingDelay: 1500,
    readDelay: 1500
  },
  {
    id: 'm3',
    sender: 'user',
    text: "im asian, 6'2, love playing basketball",
    typingDelay: 0,
    readDelay: 1000
  },
  {
    id: 'm4',
    sender: 'user',
    text: "looking for a college match",
    typingDelay: 0,
    readDelay: 1200
  },
  {
    id: 'm5',
    sender: 'dropt',
    text: "cool, anything else?",
    typingDelay: 1800,
    readDelay: 1600
  },
  {
    id: 'm6',
    sender: 'user',
    text: "funny but not trying too hard",
    typingDelay: 0,
    readDelay: 1400
  },
  {
    id: 'm7',
    sender: 'dropt',
    text: "noted, finding matches...",
    typingDelay: 2200,
    readDelay: 1500
  }
];

export default function IMessagePreview() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isSearchingMatch, setIsSearchingMatch] = useState(false);
  const [matchFound, setMatchFound] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll safely inside the iMessage simulated device ONLY
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping, isSearchingMatch, matchFound]);

  // Restart the conversation logic
  const restartConversation = () => {
    setMessages([]);
    setIsTyping(false);
    setCurrentStepIdx(0);
    setIsSearchingMatch(false);
    setMatchFound(false);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying) return;

    if (currentStepIdx < CONVERSATION_STEPS.length) {
      const step = CONVERSATION_STEPS[currentStepIdx];
      
      const sendNext = () => {
        if (step.sender === 'user') {
          // Immediately append user message
          const newMessage: Message = {
            id: step.id,
            sender: 'user',
            text: step.text,
            timestamp: 'Today 3:12 PM',
            isDelivered: true
          };
          setMessages(prev => [...prev, newMessage]);
          setCurrentStepIdx(prev => prev + 1);
        } else {
          // Show typing indicator for dropt
          setIsTyping(true);
          const timer = setTimeout(() => {
            setIsTyping(false);
            const newMessage: Message = {
              id: step.id,
              sender: 'dropt',
              text: step.text,
              timestamp: 'Today 3:12 PM'
            };
            setMessages(prev => [...prev, newMessage]);
            setCurrentStepIdx(prev => prev + 1);
          }, step.typingDelay);

          return () => clearTimeout(timer);
        }
      };

      // Delay before starting the typing/sending of this turn
      const delayTimer = setTimeout(sendNext, currentStepIdx === 0 ? 500 : CONVERSATION_STEPS[currentStepIdx - 1].readDelay);
      return () => clearTimeout(delayTimer);

    } else {
      // Finished conversation, spin up searching animation!
      const timerSearching = setTimeout(() => {
        setIsSearchingMatch(true);
        
        const timerFound = setTimeout(() => {
          setIsSearchingMatch(false);
          setMatchFound(true);
        }, 3200);

        return () => clearTimeout(timerFound);
      }, 1500);

      return () => clearTimeout(timerSearching);
    }
  }, [currentStepIdx, isPlaying]);

  return (
    <div className="w-full relative bg-[#09090b] border border-zinc-900 rounded-[32px] p-4 shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden">
      
      {/* Top action header for controller */}
      <div className="flex items-center justify-between mb-3 px-1 text-xs font-mono text-zinc-500">
        <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-zinc-400 animate-pulse" />
          <span>iMessage Match simulator</span>
        </span>
        <button 
          onClick={restartConversation}
          className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay Match</span>
        </button>
      </div>

      {/* High fidelity iPhone style frame */}
      <div className="w-full aspect-[9/16] max-h-[580px] bg-[#000000] border border-zinc-900 rounded-2xl flex flex-col overflow-hidden relative shadow-inner">
        
        {/* iOS Dynamic Island/Bezel spacing */}
        <div className="bg-[#121214] h-10 w-full flex items-center justify-between px-6 z-20 shrink-0 border-b border-zinc-950">
          <span className="text-[11px] font-sans font-semibold text-zinc-300">9:41</span>
          {/* Dynamic Island Pill */}
          <div className="w-20 h-4 bg-black rounded-full border border-zinc-900"></div>
          <div className="flex items-center space-x-1.5 text-zinc-300">
            {/* Battery, Wifi icons */}
            <span className="text-[9px] font-mono tracking-tight text-zinc-400">5G</span>
            <div className="w-4.5 h-2.5 border border-zinc-400 rounded-sm p-[1px] flex">
              <div className="w-full h-full bg-zinc-300 rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* iMessage Navigation Bar */}
        <div className="bg-[#121214]/95 backdrop-blur-md border-b border-zinc-900/40 p-3 flex flex-col items-center shrink-0 z-10 relative">
          
          {/* Main message header row */}
          <div className="w-full flex items-center justify-between">
            <button className="text-blue-500 flex items-center text-xs hover:opacity-85">
              <ChevronLeft className="w-5 h-5 -ml-1 text-blue-500" />
              <span className="bg-blue-500/10 text-blue-400 text-[10px] py-0.5 px-1.5 rounded-full font-mono">1</span>
            </button>

            {/* Target Contact Display */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-800 to-indigo-700 border border-purple-500/30 flex items-center justify-center font-bold text-xs text-white shadow-md relative">
                D
                <span className="absolute bottom-0 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-black rounded-full" />
              </div>
              <span className="text-[11px] font-sans font-semibold text-zinc-200 mt-1 flex items-center gap-1">
                Dropt
              </span>
              <span className="text-[8px] text-zinc-500 font-mono tracking-wider uppercase">iMessage</span>
            </div>

            <button className="text-zinc-500 p-1 hover:text-zinc-300">
              <Info className="w-4 h-4 text-zinc-400" />
            </button>
          </div>

          {/* Call / Facetime utilities */}
          <div className="flex space-x-6 mt-1.5 text-zinc-500 text-[9px] font-mono">
            <button className="hover:text-zinc-300 flex flex-col items-center gap-0.5 opacity-55">
              <Phone className="w-3.5 h-3.5" />
              <span>Call</span>
            </button>
            <button className="hover:text-zinc-300 flex flex-col items-center gap-0.5 opacity-55">
              <Video className="w-3.5 h-3.5" />
              <span>FaceTime</span>
            </button>
          </div>
        </div>

        {/* Conversation Body Viewport */}
        <div ref={chatContainerRef} className="flex-1 bg-black p-4 overflow-y-auto space-y-4 relative scrollbar-none flex flex-col">
          
          {/* Chat start timeline indicator */}
          <div className="text-center my-2 select-none">
            <span className="text-[9px] text-zinc-650 font-mono tracking-widest uppercase">Today 3:12 PM</span>
          </div>

          {/* List of active rendered bubbles */}
          <div className="flex-1 space-y-3">
            <AnimatePresence initial={false}>
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, type: 'spring', stiffness: 200, damping: 20 }}
                    className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className="max-w-[75%] space-y-0.5 relative">
                      
                      {/* Message body container */}
                      <div 
                        className={`px-3.5 py-2.5 rounded-[18px] text-xs leading-normal font-sans tracking-wide ${
                          isUser 
                            ? 'bg-[#007aff] text-white rounded-br-[4px] shadow-[0_2px_4px_rgba(0,122,255,0.15)] font-normal' 
                            : 'bg-[#26262a] text-zinc-100 rounded-bl-[4px] shadow-[0_2px_4px_rgba(0,0,0,0.15)] font-light'
                        }`}
                      >
                        {msg.text}
                      </div>

                      {/* Micro statuses */}
                      {isUser && msg.isDelivered && (
                        <div className="text-[8px] text-right text-zinc-500 font-mono tracking-tight mt-0.5 shrink-0 select-none">
                          Delivered
                        </div>
                      )}

                    </div>
                  </motion.div>
                );
              })}

              {/* Realtime Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="flex w-full justify-start"
                >
                  <div className="bg-[#26262a] px-4 py-3 rounded-[18px] rounded-bl-[4px] flex items-center space-x-1.5 shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </motion.div>
              )}

              {/* Dynamic Searching Match State */}
              {isSearchingMatch && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-4 rounded-2xl bg-[#09090b] border border-zinc-900 space-y-4 my-2 text-center relative overflow-hidden"
                >
                  {/* Radar pulse effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 via-transparent to-transparent animate-pulse" />
                  
                  <div className="relative w-12 h-12 mx-auto rounded-full border border-purple-500/25 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 border border-purple-400/40 border-dashed rounded-full animate-spin-slow"></div>
                    <span className="text-[10px] font-mono font-bold text-purple-400">UF</span>
                  </div>

                  <div className="space-y-1 relative z-10">
                    <h5 className="text-[11px] font-semibold tracking-wide text-white uppercase text-purple-300">Searching SEC rosters...</h5>
                    <p className="text-[9px] text-zinc-500 font-mono font-light uppercase">Synthesizing compatibility metrics</p>
                  </div>
                </motion.div>
              )}

              {/* Match Found State (Hyper polished Polaroid style matched card inside message space) */}
              {matchFound && (
                <motion.div
                  initial={{ opacity: 0, y: 25, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 140, damping: 15 }}
                  className="rounded-3xl p-4 bg-zinc-950 border border-purple-500/30 overflow-hidden relative shadow-[0_0_25px_rgba(139,92,246,0.2)]"
                >
                  <div className="absolute top-0 right-0 bg-purple-600/10 border-b border-l border-purple-500/30 px-3 py-1 rounded-bl-2xl text-[8px] font-mono uppercase tracking-wider text-purple-300 font-bold">
                    96% Compatibility
                  </div>

                  <div className="space-y-3.5">
                    <div className="flex items-center space-x-3.5">
                      {/* Avatar preview */}
                      <div className="relative shrink-0">
                        <img 
                          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" 
                          alt="Chloe Match" 
                          className="w-11 h-11 rounded-full object-cover border border-purple-500/40 saturate-125"
                        />
                        <div className="absolute -bottom-1 -right-0.5 bg-purple-800 text-[8px] font-bold px-1.5 py-0.5 rounded-full text-white scale-90 border border-black">
                          UF
                        </div>
                      </div>

                      <div className="space-y-0.5">
                        <h4 className="text-xs font-semibold text-white font-sans flex items-center gap-1">
                          Chloe, 20
                          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" />
                        </h4>
                        <p className="text-[10px] text-zinc-400 font-mono">University of Florida</p>
                      </div>
                    </div>

                    <div className="p-3 bg-black/60 rounded-xl border border-zinc-900 space-y-1">
                      <p className="text-[8px] text-zinc-500 font-mono uppercase tracking-[0.1em]">Shared Vibe Signature</p>
                      <p className="text-[10.5px] text-zinc-300 font-sans font-light italic">"Loves Florida tailgates, country concert roadtrips, and specialty iced lattes."</p>
                    </div>

                    <div className="pt-2 flex gap-2">
                      <button 
                        onClick={() => alert("Perfect! Message match loop verified inside testing environment.")}
                        className="flex-1 bg-white hover:bg-zinc-100 text-black font-semibold text-[10px] py-2 px-3 rounded-xl transition-colors cursor-pointer text-center font-mono uppercase"
                      >
                        Request Drop Match
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* iMessage Input Bar controls mock */}
        <div className="bg-[#121214] border-t border-zinc-900 p-2.5 flex items-center space-x-2.5 shrink-0 select-none">
          
          <div className="flex items-center space-x-2 text-zinc-400">
            <button className="hover:text-zinc-200 opacity-60"><Image className="w-4.5 h-4.5" /></button>
            <button className="hover:text-zinc-200 opacity-60"><Mic className="w-4.5 h-4.5" /></button>
          </div>

          {/* Text Input mock styled like high-end iOS textfield */}
          <div className="flex-1 bg-[#1c1c1e] border border-zinc-800 rounded-full px-3.5 py-2 flex items-center justify-between">
            <span className="text-[11px] text-zinc-500 font-sans tracking-wide">iMessage</span>
            <button className="hover:text-zinc-200 opacity-40"><Smile className="w-4 h-4" /></button>
          </div>

          {/* Send Trigger Mock */}
          <button 
            disabled 
            className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white disabled:opacity-40"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Controller status bar at bottom */}
      <div className="mt-3 text-center">
        <p className="text-[10px] text-zinc-600 font-mono">
          {isPlaying ? "SIMULATING ACTIVE CHAT QUEUE" : "SIMULATION PAUSED"}
        </p>
      </div>

    </div>
  );
}
