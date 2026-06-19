/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MatchedProfile } from '../types';
import { motion } from 'motion/react';
import { Heart, CheckCircle, Sparkles, MessageCircle, MapPin, Activity } from 'lucide-react';

interface MatchedProfileCardProps {
  profile: MatchedProfile;
  index: number;
}

export default function MatchedProfileCard({ profile, index }: MatchedProfileCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2, type: 'spring', stiffness: 50 }}
      className="group relative bg-[#09090b] border border-zinc-900 rounded-2xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.8)] hover:border-purple-500/30 transition-all duration-500"
    >
      {/* Compatibility Badge Overlay */}
      <div className="absolute top-4 right-4 z-20">
        <div className="bg-black/80 backdrop-blur-md border border-purple-500/30 px-3 py-1.5 rounded-full flex items-center space-x-1.5 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
          <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="text-[11px] font-mono font-bold text-purple-300">
            {profile.compatibilityScore}% Compatibility
          </span>
        </div>
      </div>

      {/* Image container mimicking the beautiful cinematic white outline framing in the ad! */}
      <div className="p-3 bg-black">
        <div className="relative aspect-square md:aspect-[4/5] rounded-xl overflow-hidden border border-white/5">
          <img
            src={profile.image}
            alt={profile.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          
          {/* Quick Details Floating over the Image */}
          <div className="absolute bottom-4 left-4 right-4 space-y-1">
            <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              {profile.name}
              <span className="text-sm text-zinc-400 font-light font-sans">Age {profile.age}</span>
            </h3>
            
            <div className="flex items-center space-x-1.5 text-xs text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
              <span className="truncate">{profile.college}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="p-5 pt-2 space-y-4">
        {/* Vibe description */}
        <div className="space-y-1">
          <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-[0.1em]">Campus Vibe Accent</p>
          <div className="inline-block px-2.5 py-1 rounded-md bg-purple-950/20 border border-purple-900/30 text-purple-200 text-xs">
            "{profile.vibe}"
          </div>
        </div>

        {/* Dynamic Interests Tags */}
        <div className="space-y-1.5">
          <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-[0.1em]">Shared Interests</p>
          <div className="flex flex-wrap gap-1.5">
            {profile.interests.map((interest) => (
              <span 
                key={interest} 
                className="text-[10.5px] font-mono px-2 py-0.5 rounded-full bg-zinc-950 text-zinc-400 border border-zinc-900 group-hover:border-purple-950 transition-colors"
                id={`interest-${interest.replace(/\s+/g, '-').toLowerCase()}`}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Match Reason Text */}
        <div className="space-y-1 bg-zinc-950 p-3 rounded-lg border border-zinc-900/60">
          <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-[0.15em] flex items-center gap-1">
            <Activity className="w-2.5 h-2.5 text-emerald-500" />
            Why you both match
          </p>
          <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-light">
            {profile.matchReason}
          </p>
        </div>

        {/* Multi-step onboarding trigger simulation or communication prompt */}
        <div className="pt-2 flex items-center gap-2">
          <button 
            className="flex-1 bg-white text-black text-xs font-semibold py-2.5 px-4 rounded-xl hover:bg-purple-100 transition-all flex items-center justify-center space-x-1.5 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            onClick={() => {
              alert(`Awesome! Drop request sent to ${profile.name}. We will text you once they accept!`);
            }}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Request Drop Match</span>
          </button>
          
          <button 
            className="p-2.5 rounded-xl border border-zinc-800 text-zinc-400 hover:text-rose-400 hover:border-rose-500/20 transition-all"
            aria-label="Favorite profile"
          >
            <Heart className="w-3.5 h-3.5 fill-current text-zinc-600 group-hover:text-rose-500 transition-all" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
