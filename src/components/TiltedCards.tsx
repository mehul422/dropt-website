/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Star, Compass } from 'lucide-react';

interface CardData {
  id: string;
  image: string;
  title: string;
  detail: string;
  tag: string;
  rotation: number;
}

const cards: CardData[] = [
  {
    id: 'card_1',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=640&auto=format&fit=crop',
    title: 'Gameday Afternoons',
    detail: 'Field tailgates & campus sunshine',
    tag: 'SEC Vibe',
    rotation: -4,
  },
  {
    id: 'card_2',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=640&auto=format&fit=crop',
    title: 'Lake Sunset Walks',
    detail: 'Late driving and golden hour breeze',
    tag: 'Down-to-Earth',
    rotation: -2,
  },
  {
    id: 'card_3',
    image: 'https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?q=80&w=640&auto=format&fit=crop',
    title: 'Ocean Coast Run',
    detail: 'Finding someone to laugh with',
    tag: 'Energetic Vibe',
    rotation: 3,
  },
  {
    id: 'card_4',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=640&auto=format&fit=crop',
    title: 'Golden Hour Sunset',
    detail: 'Instant chemistry, zero complications',
    tag: 'True Match',
    rotation: 5,
  }
];

export default function TiltedCards() {
  const animateEntrance = typeof window !== 'undefined' && sessionStorage.getItem('dropt_visited_animations') !== 'true';

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 relative">
      {/* Dynamic background ambient glow behind cards */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-64 bg-zinc-950/15 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-5 relative z-10 pt-4 pb-12">
        {cards.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={animateEntrance ? { opacity: 0, y: 50, scale: 0.9 } : { opacity: 1, y: 0, scale: 1 }}
            whileInView={animateEntrance ? { opacity: 1, y: 0, scale: 1 } : undefined}
            viewport={animateEntrance ? { once: true, margin: '-100px' } : undefined}
            transition={animateEntrance ? { duration: 0.8, delay: idx * 0.15, type: 'spring', stiffness: 60 } : { duration: 0 }}
            whileHover={{ 
              y: -15, 
              scale: 1.05, 
              rotate: 0,
              zIndex: 30,
              transition: { duration: 0.3 }
            }}
            className="group relative bg-white p-3 pb-8 rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.9),0_2px_4px_rgba(255,255,255,0.05)] cursor-pointer overflow-hidden transition-all duration-500 ease-out border border-zinc-200/50 hover:bg-zinc-50"
            style={{ 
              rotate: `${card.rotation}deg`
            }}
          >
            {/* Elegant physical photograph styling */}
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 shadow-inner">
              <img
                src={card.image}
                alt={card.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover saturate-125 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              {/* Soft overlay gradient near the bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Floating Top Tag */}
              <div className="absolute top-2.5 left-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[8.5px] font-mono tracking-widest uppercase bg-black/80 backdrop-blur-md text-white border border-white/20 px-2 py-0.5 rounded-md">
                  {card.tag}
                </span>
              </div>
            </div>

            {/* Polaroid bottom caption strip */}
            <div className="mt-4 px-1 text-center space-y-0.5">
              <h4 className="text-xs font-bold font-serif italic text-zinc-900 tracking-tight flex items-center justify-center gap-1">
                <span>{card.title}</span>
                <Heart className="w-2.5 h-2.5 fill-rose-500 text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h4>
              <p className="text-[9.5px] text-zinc-500 font-mono tracking-tighter uppercase font-light truncate">
                {card.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
