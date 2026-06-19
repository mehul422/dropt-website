/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import DroptLogo from './components/DroptLogo';
import TiltedCards from './components/TiltedCards';
import OnboardingFlow from './components/OnboardingFlow';
import AdVideoPlayer from './components/AdVideoPlayer';
import SchoolsGrid from './components/SchoolsGrid';
import ResultsNodes from './components/ResultsNodes';
import FaqSection from './components/FaqSection';
import Tapback from './components/Tapback';
import TwinlyBackground from './components/TwinlyBackground';
import { Sparkles, ArrowDown, Shield, Users, Radio, Film } from 'lucide-react';
import { useOnboardingStore } from './store';

export default function App() {
  const goToStep = useOnboardingStore((state) => state.goToStep);

  const containerRef = React.useRef<HTMLDivElement>(null);

  // Logo 3D tilt Framer Motion values and springs for liquid-smooth GPU renders
  const logoX = useMotionValue(0);
  const logoY = useMotionValue(0);
  const logoRx = useMotionValue(0);
  const logoRy = useMotionValue(0);
  const logoScale = useMotionValue(1);

  const logoSpringX = useSpring(logoX, { stiffness: 220, damping: 25 });
  const logoSpringY = useSpring(logoY, { stiffness: 220, damping: 25 });
  const logoSpringRx = useSpring(logoRx, { stiffness: 220, damping: 25 });
  const logoSpringRy = useSpring(logoRy, { stiffness: 220, damping: 25 });
  const logoSpringScale = useSpring(logoScale, { stiffness: 220, damping: 25 });

  const handleLogoMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseXVal = e.clientX - rect.left - width / 2;
    const mouseYVal = e.clientY - rect.top - height / 2;

    const rX = -(mouseYVal / (height / 2)) * 12;
    const rY = (mouseXVal / (width / 2)) * 12;
    const tX = (mouseXVal / (width / 2)) * 8;
    const tY = (mouseYVal / (height / 2)) * 8;

    logoX.set(tX);
    logoY.set(tY);
    logoRx.set(rX);
    logoRy.set(rY);
    logoScale.set(1.05);
  };

  const handleLogoMouseLeave = () => {
    logoX.set(0);
    logoY.set(0);
    logoRx.set(0);
    logoRy.set(0);
    logoScale.set(1);
  };

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('dropt_visited_animations', 'true');
      }
    }, 2000);

    const handleScroll = () => {
      if (window.scrollY > 80) {
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('dropt_visited_animations', 'true');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToDemo = (step?: number) => {
    const demo = document.getElementById('interactive-demo');
    if (demo) {
      demo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (typeof step === 'number') {
        goToStep(step);
      }
    }
  };

  return (
    <div 
      className="min-h-screen bg-black text-white flex flex-col relative overflow-x-hidden font-sans select-none scroll-smooth"
    >
      
      {/* Immersive Twinly-inspired 3D virtual environment background with multi-layered parallax wireframes */}
      <TwinlyBackground />

      <section className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-10 md:pt-16 pb-12 text-center space-y-10">
        
        <div className="flex justify-center pb-8 relative group select-none">
          {/* Animated background soft light synced with hover focus */}
          <motion.div 
            className="absolute top-1/2 left-1/2 w-56 h-56 bg-gradient-to-r from-[#1E2554]/25 to-[#452059]/25 blur-3xl rounded-full pointer-events-none group-hover:from-[#1E2554]/35 group-hover:to-[#452059]/35"
            style={{
              x: logoSpringX,
              y: logoSpringY,
              translateX: "-50%",
              translateY: "-50%",
            }}
          />
          
          <div 
            ref={containerRef}
            onMouseMove={handleLogoMouseMove}
            onMouseLeave={handleLogoMouseLeave}
            className="relative cursor-pointer"
            style={{ perspective: "1000px" }}
          >
            <motion.div
              className="relative p-6 bg-gradient-to-b from-zinc-950/60 to-black/30 border border-zinc-900/80 rounded-[2.5rem] flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.9)] max-w-xs hover:border-indigo-500/40 hover:shadow-[0_25px_60px_rgba(42,48,111,0.25)]"
              style={{
                transformStyle: "preserve-3d",
                x: logoSpringX,
                y: logoSpringY,
                rotateX: logoSpringRx,
                rotateY: logoSpringRy,
                scale: logoSpringScale,
                transition: 'border-color 0.3s, box-shadow 0.3s'
              }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.05] rounded-[2.5rem] pointer-events-none"
                style={{
                  x: useTransform(logoSpringX, (v) => -v * 1.2),
                  y: useTransform(logoSpringY, (v) => -v * 1.2),
                }}
              />

              <div style={{ transform: "translateZ(30px)" }}>
                <DroptLogo className="w-32 h-32 md:w-36 md:h-36" textClassName="text-5xl md:text-5.5xl" interactive={false} />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Big high-contrast heading matching consistent header typography! */}
        <h1 className="relative inline-block text-5xl sm:text-7xl lg:text-[84.5px] font-extralight tracking-tight text-white leading-[1.0] font-sans select-none">
          Tell us your <span className="relative inline-block italic font-serif text-purple-200/90 font-light">
            type
            <Tapback type="heart" className="-top-4 -right-6" delay={0.6} />
          </span>.<br />
          <span className="relative inline-block italic font-serif text-purple-200/90 font-light mt-1">
            For real.
          </span>
        </h1>

        {/* Subtitle description matching the mock text */}
        <p className="text-zinc-500 text-sm sm:text-base md:text-md max-w-xl mx-auto font-light leading-relaxed font-sans">
          Privately describe your vibe and who you're hoping to meet. No public profiles, no endless swiping. Set up your profile, lock in Friday, and start texting. Completely offline.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto pt-2">
          <button
            onClick={() => scrollToDemo(1)}
            className="w-full sm:w-auto bg-white text-black font-semibold font-mono uppercase tracking-wider text-xs px-8 py-3.5 rounded-full hover:bg-zinc-200 transition-all cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            Join Waitlist
          </button>
          
          <button
            onClick={() => scrollToDemo(0)}
            className="w-full sm:w-auto border border-zinc-800 hover:border-zinc-700 hover:text-white text-zinc-400 text-xs font-mono uppercase tracking-wider px-8 py-3.5 rounded-full transition-all cursor-pointer"
          >
            See How It Works
          </button>
        </div>

        {/* Photo Tilted Cards - corresponding to those seen in reference layout! */}
        <div className="pt-8">
          <TiltedCards />
        </div>

        {/* Elegant down scroll suggestion trigger anchor */}
        <div className="pt-4 flex flex-col items-center justify-center space-y-1.5 cursor-pointer" onClick={() => scrollToDemo()}>
          <span className="text-[10px] font-mono uppercase text-zinc-650 tracking-[0.15em]">Sensing the Vibe</span>
          <ArrowDown className="w-4 h-4 text-zinc-700 animate-bounce" />
        </div>

      </section>

      {/* SECTION 2: THE INTERACTIVE DEMO (SPLIT SCREEN MATRIX ON DESKTOP) */}
      <section id="interactive-demo" className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 border-t border-zinc-900/40 bg-transparent">
        
        {/* Dynamic decorative backdrop circles to isolate focus */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-purple-950/5 blur-[150px] pointer-events-none rounded-full"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
          
          {/* LEFT: The Onboarding wizard question form */}
          <div className="lg:col-span-7 space-y-8">
            <OnboardingFlow />
          </div>

          {/* RIGHT: Live viewport interactive ad video player */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="sticky top-28 w-full max-w-[460px] space-y-4">
              <AdVideoPlayer />
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: CAMPUS ACTIVE SCHOOLS NETWORKS */}
      <SchoolsGrid />

      {/* SECTION 4: REAL PROVEN MATCHES RESULTS */}
      <ResultsNodes />

      {/* SECTION 5: FAQS ACCORDION */}
      <FaqSection />

    </div>
  );
}
