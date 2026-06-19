/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

interface SchoolData {
  name: string;
  location: string;
  logo: string;
  logoKey: string;
  description?: string;
}

function SchoolLogo({ logoKey, fallbackEmoji, className = "w-10 h-10" }: { logoKey: string; fallbackEmoji: string; className?: string }) {
  const [hasError, setHasError] = React.useState(false);

  if (hasError) {
    return <span className="select-none text-2xl">{fallbackEmoji}</span>;
  }

  return (
    <img 
      src={`/logo_${logoKey}.png`} 
      alt="" 
      onError={() => setHasError(true)} 
      className={`${className} object-contain select-none`}
      referrerPolicy="no-referrer"
    />
  );
}

const flagshipSchool: SchoolData = {
  name: "Vanderbilt University",
  location: "Nashville, TN",
  logo: "⚓",
  logoKey: "vandy",
  description: "Vanderbilt is currently our exclusive, flagship launchpad. All student email directories ending in vanderbilt.edu are fully verified, and match drops occur natively in Nashville every week."
};

const secExpansionSchools: SchoolData[] = [
  {
    name: "University of Florida",
    location: "Gainesville, FL",
    logo: "🐊",
    logoKey: "uf"
  },
  {
    name: "University of Georgia",
    location: "Athens, GA",
    logo: "🐶",
    logoKey: "uga"
  },
  {
    name: "University of Alabama",
    location: "Tuscaloosa, AL",
    logo: "🐘",
    logoKey: "alabama"
  },
  {
    name: "Auburn University",
    location: "Auburn, AL",
    logo: "🐅",
    logoKey: "auburn"
  },
  {
    name: "LSU",
    location: "Baton Rouge, LA",
    logo: "🐯",
    logoKey: "lsu"
  },
  {
    name: "Texas A&M University",
    location: "College Station, TX",
    logo: "👍",
    logoKey: "tamu"
  }
];

export default function SchoolsGrid() {
  const animateEntrance = typeof window !== 'undefined' && sessionStorage.getItem('dropt_visited_animations') !== 'true';

  return (
    <section id="schools-grid" className="py-24 border-t border-zinc-900 bg-transparent relative overflow-hidden">
      {/* Visual glowing blobs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-950/10 blur-[140px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-zinc-900/30 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16 select-none">
          <h2 className="text-4xl md:text-5xl font-extralight tracking-tight text-white leading-tight">
            Flagship Campus &<br />
            <span className="relative inline-block italic font-serif text-purple-200/90 font-light pr-1 pt-1">
              SEC Expansion
            </span>
          </h2>
          <p className="text-xs text-zinc-500 max-w-md mx-auto font-light leading-relaxed">
            Dropt operates exclusively within validated university domains. Joining from Vanderbilt puts you in live matchmaking loops instantly.
          </p>
        </div>

        {/* Flagship Highlight (Vanderbilt Centric Blockbuster Card) */}
        <div className="mb-14">
          <motion.div
            initial={animateEntrance ? { opacity: 0, y: 30 } : { opacity: 1, y: 0 }}
            whileInView={animateEntrance ? { opacity: 1, y: 0 } : undefined}
            viewport={animateEntrance ? { once: true, margin: '-50px' } : undefined}
            transition={{ duration: 0.8 }}
            className="group relative bg-[#040405] border border-zinc-900 hover:border-zinc-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-[0_12px_45px_rgba(0,0,0,0.95)] transition-all duration-500"
          >
            {/* Background design accents */}
            <div className="absolute right-6 top-6 text-[100px] font-bold text-zinc-900/10 pointer-events-none select-none font-sans font-extrabold group-hover:scale-105 transition-transform duration-500">
              VANDY
            </div>

            <div className="space-y-3 max-w-2xl text-left">
              <div className="space-y-1">
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
                  {flagshipSchool.name}
                  <span className="text-xs font-mono font-light text-zinc-500">({flagshipSchool.location})</span>
                </h3>
                <p className="text-xs text-zinc-400 font-sans leading-relaxed pt-1.5 font-light">
                  {flagshipSchool.description}
                </p>
              </div>
            </div>

            {/* Flagship Logo */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-zinc-950/80 border border-zinc-850 flex items-center justify-center shadow-inner shrink-0 overflow-hidden group-hover:scale-105 transition-all duration-300">
              <SchoolLogo logoKey={flagshipSchool.logoKey} fallbackEmoji={flagshipSchool.logo} className="w-16 h-16 md:w-20 md:h-20" />
            </div>
          </motion.div>
        </div>

        {/* SEC Expansion Grid Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="space-y-1 text-left">
            <h4 className="text-xs font-mono uppercase tracking-widest text-indigo-400">SEC Campus Expansion</h4>
            <p className="text-xs text-zinc-500">Request priority expansion for your campus directory below.</p>
          </div>
          <div className="h-[1px] flex-1 bg-zinc-900 hidden sm:block mx-4"></div>
          <span className="text-[10px] font-mono text-zinc-500 uppercase shrink-0">Priority Waitlists Active</span>
        </div>

        {/* Schools Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {secExpansionSchools.map((school, idx) => (
            <motion.div
              key={school.name}
              initial={animateEntrance ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
              whileInView={animateEntrance ? { opacity: 1, y: 0 } : undefined}
              viewport={animateEntrance ? { once: true, margin: '-50px' } : undefined}
              transition={animateEntrance ? { duration: 0.5, delay: idx * 0.08 } : { duration: 0 }}
              whileHover={{ 
                y: -5, 
                borderColor: 'rgba(255, 255, 255, 0.12)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
                transition: { duration: 0.2 } 
              }}
              className="bg-[#050506] border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between space-y-5 transition-all duration-300 text-left"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h4 className="text-base font-bold tracking-tight text-zinc-100">{school.name}</h4>
                  <div className="flex items-center space-x-1 text-xs text-zinc-500">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{school.location}</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-zinc-950/80 border border-zinc-850 flex items-center justify-center shadow-inner shrink-0 overflow-hidden">
                  <SchoolLogo logoKey={school.logoKey} fallbackEmoji={school.logo} className="w-8 h-8" />
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-900/40 flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider text-zinc-500 uppercase">Coming Soon</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom banner for other universities requests */}
        <div className="mt-12 p-6 bg-zinc-950/40 border border-zinc-900 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h5 className="text-sm font-semibold text-white">Have student peers ready at another SEC school?</h5>
            <p className="text-xs text-zinc-500">Request priority expansion for your campus and we will notify you immediately.</p>
          </div>
          <button 
            type="button"
            onClick={() => {
              const name = prompt('What is your college university name?');
              if (name) {
                alert(`Perfect! Priority request logged for "${name}". Thank you for expanding the Dropt network.`);
              }
            }}
            className="whitespace-nowrap px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-xs font-mono font-semibold tracking-wider text-zinc-200 rounded-xl transition-all cursor-pointer"
          >
            [+] Request Campus Launch
          </button>
        </div>

      </div>
    </section>
  );
}
