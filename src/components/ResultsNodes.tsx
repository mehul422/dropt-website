/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, MessageCircle, Heart, CheckCircle } from 'lucide-react';
import Tapback from './Tapback';

interface ResultMatch {
  scenery: string;
  avatar1: string;
  avatar2: string;
  p1: string;
  p2: string;
  interests: string[];
  quote: string;
  college: string;
}

const resolvedMatches: ResultMatch[] = [
  {
    scenery: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop",
    avatar1: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    avatar2: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    p1: "Elena, Florida",
    p2: "Tyler, Florida",
    interests: ["Gameday Tailgates", "Country Concerts", "Specialty Cafes"],
    quote: '"We connected over our shared hype for gameday tailgates. There was zero small talk pressure. We hit it off right away and texted for hours."',
    college: "UF Campus"
  },
  {
    scenery: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600&auto=format&fit=crop",
    avatar1: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    avatar2: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    p1: "Sophia, Georgia",
    p2: "Mark, Alabama",
    interests: ["Late Night Drives", "College Football", "Intramural Sports"],
    quote: '"Our gameday vibe mapped perfectly before we even swapped numbers. Truly phenomenal experience connecting through iMessage."',
    college: "UGA / UA Campus"
  }
];

export default function ResultsNodes() {
  const animateEntrance = typeof window !== 'undefined' && sessionStorage.getItem('dropt_visited_animations') !== 'true';

  return (
    <section id="results-nodes" className="py-20 border-t border-zinc-900/60 bg-transparent relative">
      {/* Visual background ambient glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-zinc-900/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16 select-none">
          <h2 className="text-4xl md:text-6xl font-extralight tracking-tight text-white leading-tight">
            Real Match<br />
            <span className="relative inline-block italic font-serif text-purple-200/90 font-light pr-1 pt-1">
              Drops
              <Tapback type="heart" className="-top-2 -right-8" delay={0.9} />
            </span>
          </h2>
          <p className="text-sm text-zinc-500 max-w-lg mx-auto font-light leading-relaxed">
            Real matches made across SEC campuses. See how easy it is to drop into a natural text conversation.
          </p>
        </div>

        {/* Matches resolved cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resolvedMatches.map((match, idx) => (
            <motion.div
              key={match.quote}
              initial={animateEntrance ? { opacity: 0, scale: 0.96, y: 20 } : { opacity: 1, scale: 1, y: 0 }}
              whileInView={animateEntrance ? { opacity: 1, scale: 1, y: 0 } : undefined}
              viewport={animateEntrance ? { once: true, margin: '-50px' } : undefined}
              transition={animateEntrance ? { duration: 0.7, delay: idx * 0.15 } : { duration: 0 }}
              className="bg-[#040405] border border-zinc-900/80 rounded-3xl p-5 md:p-6 flex flex-col space-y-6 relative overflow-hidden group hover:border-zinc-800 transition-colors"
            >
              {/* Outer Scenic banner */}
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/5 bg-zinc-950">
                <img 
                  src={match.scenery} 
                  alt="Scenery" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-100 group-hover:scale-102 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                
                {/* Overlapping matching avatars on top of the image */}
                <div className="absolute bottom-4 left-4 flex items-center -space-x-3">
                  <div className="w-11 h-11 rounded-full border-2 border-black overflow-hidden bg-zinc-900">
                    <img src={match.avatar1} alt={match.p1} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-11 h-11 rounded-full border-2 border-black overflow-hidden bg-zinc-900">
                    <img src={match.avatar2} alt={match.p2} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </div>
                </div>

                <div className="absolute top-4 right-4 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[10px] font-mono font-bold text-emerald-400">Verified Match</span>
                </div>
              </div>

              {/* Match description */}
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span>{match.college}</span>
                    <span className="text-zinc-400 font-bold tracking-tight">iMessage Connected</span>
                  </div>

                  <p className="text-zinc-300 italic text-xs md:text-sm leading-relaxed font-sans font-light">
                    {match.quote}
                  </p>
                </div>

                {/* Overlapped Tag chips */}
                <div className="space-y-2 pt-2 border-t border-zinc-900/50">
                  <span className="text-[10px] font-mono text-zinc-600 block uppercase tracking-wider">Shared Vibes</span>
                  <div className="flex flex-wrap gap-1.5">
                    {match.interests.map((interest) => (
                      <span 
                        key={interest}
                        className="text-[10px] font-mono bg-zinc-950 text-zinc-400 border border-zinc-900 px-2.5 py-0.5 rounded-full"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
