import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';

export default function TwinlyBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Parallax variables
  const { scrollY } = useScroll();
  
  // Parallax rates for different layers
  const topGridY = useTransform(scrollY, (value) => value * 0.1);
  const bottomGridY = useTransform(scrollY, (value) => value * 0.15);
  const floatingLayerY1 = useTransform(scrollY, (value) => -value * 0.05);
  const floatingLayerY2 = useTransform(scrollY, (value) => -value * 0.09);

  // Mouse interactivity targeting outer container coords
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const glowX = useSpring(mouseX, { stiffness: 100, damping: 22 });
  const glowY = useSpring(mouseY, { stiffness: 100, damping: 22 });
  const glowOpacity = useMotionValue(0);
  const glowOpacitySpring = useSpring(glowOpacity, { stiffness: 80, damping: 18 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Offset by half of glow dimension (700px / 2 = 350)
      mouseX.set(e.pageX - 350);
      mouseY.set(e.pageY - 350);
      glowOpacity.set(1);
    };

    const handleMouseLeave = () => {
      glowOpacity.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, glowOpacity]);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full min-h-full overflow-hidden pointer-events-none z-0 bg-black select-none"
    >
      {/* DEEP COSMIC ATMOSPHERIC LIGHTING */}
      {/* Primary cyan spatial light beacon */}
      <div className="absolute top-[8%] left-[5%] w-[650px] h-[650px] bg-[radial-gradient(circle,rgba(6,182,212,0.045)_0%,transparent_75%)] rounded-full blur-[90px]" />
      
      {/* Mid purple ambient warp sphere */}
      <div className="absolute top-[35%] right-[-5%] w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(168,85,247,0.04)_0%,transparent_75%)] rounded-full blur-[110px]" />
      
      {/* Lower indigo visual ground light */}
      <div className="absolute bottom-[20%] left-[-10%] w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(59,130,246,0.035)_0%,transparent_75%)] rounded-full blur-[100px]" />

      {/* Deep twilight center halo blur */}
      <div className="absolute top-[65%] left-[40%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(236,72,153,0.02)_0%,transparent_80%)] rounded-full blur-[100px]" />

      {/* INTERACTIVE MOUSE SPOTLIGHT GLOW */}
      <motion.div 
        className="absolute w-[700px] h-[700px] rounded-full bg-radial-gradient from-[rgba(99,102,241,0.07)] via-[rgba(6,182,212,0.035)] to-transparent blur-[80px] z-1"
        style={{
          x: glowX,
          y: glowY,
          opacity: glowOpacitySpring,
        }}
      />

      {/* CSS 3D PERSPECTIVE WIREFRAME MATRIX PLANES (Twinly Style Layout) */}
      <div 
        className="absolute inset-0 z-2"
        style={{ perspective: '1200px', perspectiveOrigin: '50% 45%' }}
      >
        {/* Infinite Top Sloping Grid Ceiling */}
        <motion.div 
          className="absolute top-[-30%] left-[-30%] right-[-30%] h-[75%] border-b border-indigo-500/10 pointer-events-none"
          style={{
            transformOrigin: '50% 0%',
            transform: 'rotateX(-76deg) scale(1.55)',
            backgroundImage: `
              linear-gradient(to right, rgba(168, 85, 247, 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(168, 85, 247, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            y: topGridY,
          }}
        />

        {/* Infinite Bottom Sloping Grid Floor */}
        <motion.div 
          className="absolute bottom-[-30%] left-[-30%] right-[-30%] h-[75%] border-t border-cyan-500/10 pointer-events-none"
          style={{
            transformOrigin: '50% 100%',
            transform: 'rotateX(76deg) scale(1.55)',
            backgroundImage: `
              linear-gradient(to right, rgba(6, 182, 212, 0.055) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(6, 182, 212, 0.055) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            y: bottomGridY,
          }}
        />
      </div>

      {/* MID-GROUND FLOATING ELEMENTS (Parallax Floating Digital Dust & Nodes) */}
      <motion.div 
        className="absolute inset-x-0 top-[15%] bottom-[15%] z-2 flex justify-between px-10 pointer-events-none"
        style={{ y: floatingLayerY1 }}
      >
        {/* Left Floating Node Ring System */}
        <div className="relative w-80 h-[80vh] opacity-60">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Soft tech lines matching twinly network architecture */}
            <line x1="15%" y1="18%" x2="45%" y2="35%" stroke="rgba(6, 182, 212, 0.15)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="45%" y1="35%" x2="25%" y2="60%" stroke="rgba(168, 85, 247, 0.15)" strokeWidth="1" />
            <line x1="25%" y1="60%" x2="60%" y2="78%" stroke="rgba(6, 182, 212, 0.1)" strokeWidth="1" strokeDasharray="5 5" />
            <line x1="45%" y1="35%" x2="70%" y2="12%" stroke="rgba(139, 92, 246, 0.1)" strokeWidth="1" />

            {/* Glowing intersection vertices */}
            <circle cx="15%" cy="18%" r="4" fill="#06b6d4" className="animate-pulse" style={{ animationDuration: '3s' }} />
            <circle cx="45%" cy="35%" r="6" fill="#a855f7" className="animate-pulse" style={{ animationDuration: '4s' }} />
            <circle cx="25%" cy="60%" r="5" fill="#3b82f6" className="animate-pulse" style={{ animationDuration: '2.5s' }} />
            <circle cx="60%" cy="78%" r="4" fill="#06b6d4" className="animate-pulse" style={{ animationDuration: '5s' }} />
            <circle cx="70%" cy="12%" r="3.5" fill="#fae8ff" className="animate-pulse" style={{ animationDuration: '3.5s' }} />
          </svg>
        </div>

        {/* Right Floating Node Ring System */}
        <div className="relative w-80 h-[80vh] opacity-60">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <line x1="85%" y1="12%" x2="55%" y2="28%" stroke="rgba(168, 85, 247, 0.15)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="55%" y1="28%" x2="75%" y2="52%" stroke="rgba(6, 182, 212, 0.12)" strokeWidth="1" />
            <line x1="75%" y1="52%" x2="40%" y2="75%" stroke="rgba(139, 92, 246, 0.1)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="75%" y1="52%" x2="90%" y2="85%" stroke="rgba(59, 130, 246, 0.15)" strokeWidth="1" />

            <circle cx="85%" cy="12%" r="5" fill="#a855f7" className="animate-pulse" style={{ animationDuration: '4.5s' }} />
            <circle cx="55%" cy="28%" r="3.5" fill="#06b6d4" className="animate-pulse" style={{ animationDuration: '3.2s' }} />
            <circle cx="75%" cy="52%" r="6" fill="#6366f1" className="animate-pulse" style={{ animationDuration: '5.2s' }} />
            <circle cx="40%" cy="75%" r="4.5" fill="#a855f7" className="animate-pulse" style={{ animationDuration: '2.8s' }} />
            <circle cx="90%" cy="85%" r="4" fill="#3b82f6" className="animate-pulse" style={{ animationDuration: '4s' }} />
          </svg>
        </div>
      </motion.div>

      {/* DEEPER PARALLAX SLOW DRIFTING COGNITIVE ORBS & WIREFRAME RINGS */}
      <motion.div 
        className="absolute inset-0 z-1 pointer-events-none"
        style={{ y: floatingLayerY2 }}
      >
        {/* Soft cyan holographic wireframe torus ring floating near top left */}
        <div className="absolute top-[28%] left-[8%] w-36 h-36 border border-cyan-500/10 rounded-full animate-spin-slow flex items-center justify-center">
          <div className="w-28 h-28 border border-dashed border-purple-500/10 rounded-full animate-reverse-spin" />
        </div>

        {/* Soft violet wireframe hexagon structure near middle/lower right */}
        <div className="absolute top-[62%] right-[8%] w-40 h-40 border border-purple-500/15 rounded-full animate-pulse-slow flex items-center justify-center">
          <div className="w-32 h-32 border border-dotted border-cyan-500/10 rounded-full" />
        </div>
      </motion.div>
    </div>
  );
}
